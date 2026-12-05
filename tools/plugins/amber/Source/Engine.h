// Amber's sound. The plugin (Amber.cpp) and the render test (tests/render.cpp) both use it.
//
// Signal flow, per channel:
//   noise + drones + hiss + crackle  ->  tape (wow and flutter, soft saturation)  ->  tape echo  ->  reverb  ->  output
// The echo's read head moves with the same wow as the tape, and its feedback loop is filtered and saturated,
// so repeats get darker and softer, like a tape echo.
//
// It allocates only in prepare(). process() is safe on the audio thread.
#pragma once

#include <juce_audio_basics/juce_audio_basics.h>

#include <algorithm>
#include <array>
#include <atomic>
#include <bitset>
#include <cmath>
#include <cstdint>
#include <vector>

namespace amber
{
// The values the plugin's parameters hold, in their own units.
struct Params
{
    float noiseLevel = 0.4f;    // 0 to 1
    float noiseColor = 0.5f;    // 0 white, 0.5 pink, 1 brown
    float noiseTone = 6000.0f;  // low-pass cutoff, Hz
    float droneLevel = 0.5f;    // 0 to 1
    int droneRoot = 45;         // MIDI note that plays when no notes are held
    float harmonics = 0.35f;    // 0 is pure sines; 1 adds the upper partials at full level
    float detune = 7.0f;        // cents between the left and right oscillators
    float droneTone = 1400.0f;  // low-pass cutoff, Hz
    float swell = 4.0f;         // seconds for the drones to rise and fall
    float rest = 0.5f;          // drone level with no notes held, as a part of droneLevel
    bool hold = true;           // the drones stay on the last notes played after they are let go
    float hiss = 0.15f;         // 0 to 1
    float crackle = 0.2f;       // 0 to 1
    float wow = 0.25f;          // 0 to 1
    float echoTime = 420.0f;    // ms
    float echoFeedback = 0.55f; // 0 to 0.95
    float echoMix = 0.3f;       // 0 to 1
    float reverbMix = 0.35f;    // 0 to 1
    float outputDb = 0.0f;
};

class Engine
{
public:
    static constexpr int numSlots = 4;
    static constexpr int numPartials = 6;

    void prepare (double newSampleRate)
    {
        sampleRate = (float) newSampleRate;
        echoLines[0].assign ((size_t) (sampleRate * 2.2f) + 4, 0.0f);
        echoLines[1].assign (echoLines[0].size(), 0.0f);
        tapeLines[0].assign ((size_t) (sampleRate * 0.04f) + 4, 0.0f);
        tapeLines[1].assign (tapeLines[0].size(), 0.0f);
        reverb.setSampleRate (newSampleRate);
        reset();
    }

    void reset()
    {
        for (auto& line : echoLines)
            std::fill (line.begin(), line.end(), 0.0f);
        for (auto& line : tapeLines)
            std::fill (line.begin(), line.end(), 0.0f);

        writeIndex = 0;
        tapeIndex = 0;
        noises = {};
        echoFilters = {};
        droneFilters = {};
        noiseFilters = {};
        slots = {};
        presence = 0.0f;
        echoTime = -1.0f;
        first = true;
        reverb.reset();
    }

    // MIDI, applied at the start of the next block. Slow swells don't need sample-accurate timing.
    // For Hold, a note played with no other keys down starts a new chord; notes played over it join it.
    void noteOn (int note)
    {
        if ((held | sustained).none())
            latched.reset();

        latched.set ((size_t) note);
        held.set ((size_t) note);
        sustained.reset ((size_t) note);
    }

    void noteOff (int note)
    {
        held.reset ((size_t) note);

        if (sustainDown)
            sustained.set ((size_t) note);
    }

    void setSustain (bool down)
    {
        sustainDown = down;

        if (! down)
            sustained.reset();
    }

    // Hosts can send this when their transport stops, so it keeps a held chord. Turning Hold off lets go of it.
    void allNotesOff()
    {
        held.reset();
        sustained.reset();
    }

    // The note each drone slot plays, or -1 when the slot is off, and whether notes are held. The editor reads
    // them for the UI.
    std::array<std::atomic<int>, numSlots> shownNotes { -1, -1, -1, -1 };
    std::atomic<bool> shownHeld { false };

    void process (float* left, float* right, int numSamples, const Params& p)
    {
        updateTargets (p, numSamples);

        if (first)
        {
            // Start at the current settings, not at zero, so a fresh instance doesn't fade in its levels.
            for (auto* s : { &noiseGain, &droneGain, &hissGain, &crackleGain, &echoGain, &outGain })
                s->value = -1.0f;
            first = false;
        }

        setTarget (noiseGain, p.noiseLevel * p.noiseLevel);
        setTarget (droneGain, p.droneLevel * p.droneLevel);
        setTarget (hissGain, p.hiss * p.hiss * 0.06f);
        setTarget (crackleGain, p.crackle);
        setTarget (echoGain, p.echoMix);
        setTarget (outGain, juce::Decibels::decibelsToGain (p.outputDb));

        juce::Reverb::Parameters rp;
        rp.roomSize = 0.88f;
        rp.damping = 0.45f;
        rp.wetLevel = p.reverbMix * 0.3f;
        rp.dryLevel = 0.5f; // juce::Reverb doubles the dry level, so 0.5 is unity
        rp.width = 1.0f;
        reverb.setParameters (rp);

        // One-pole coefficients. The levels follow their parameters in about 30 ms.
        const auto levelCoef = std::exp (-1.0f / (0.03f * sampleRate));
        // The swell reaches about 95% of its target in p.swell seconds.
        const auto swellCoef = std::exp (-3.0f / (p.swell * sampleRate));
        // Echo time changes slide, like moving a tape echo's speed control.
        const auto timeCoef = std::exp (-1.0f / (0.25f * sampleRate));
        const auto presenceTarget = targetsHeld ? 1.0f : p.rest;

        const auto echoTarget = p.echoTime * 0.001f * sampleRate;
        if (echoTime < 0.0f)
            echoTime = echoTarget;

        const auto noiseFilter = Svf::lowPass (p.noiseTone, sampleRate);
        const auto droneFilter = Svf::lowPass (p.droneTone, sampleRate);
        const auto feedbackFilter = Svf::lowPass (3200.0f, sampleRate);
        const auto hissCoef = onePoleCoef (3500.0f);
        const auto rumbleCoef = onePoleCoef (120.0f);
        const auto crackleCoef = onePoleCoef (1800.0f);

        for (int i = 0; i < numSamples; i += controlInterval)
        {
            const auto n = std::min (controlInterval, numSamples - i);
            updateControl (p, n);

            for (int j = i; j < i + n; ++j)
            {
                const auto ng = noiseGain.next (levelCoef);
                const auto dg = droneGain.next (levelCoef);
                const auto hg = hissGain.next (levelCoef);
                const auto cg = crackleGain.next (levelCoef);
                const auto eg = echoGain.next (levelCoef);
                const auto og = outGain.next (levelCoef);
                presence = presenceTarget + swellCoef * (presence - presenceTarget);

                std::array<float, 2> drone { 0.0f, 0.0f };
                renderDrones (drone, swellCoef);

                const auto wowSamples = wowMs * 0.001f * sampleRate;
                std::array<float, 2> out {};

                for (size_t c = 0; c < 2; ++c)
                {
                    auto& nz = noises[c];
                    const auto noise = noiseFilters[c].process (nz.colored (p.noiseColor, random), noiseFilter);
                    const auto hiss = nz.highPassed (random.bipolar(), hissCoef);
                    const auto crackle = renderCrackle (c, p.crackle, crackleCoef);
                    const auto shapedDrone = droneFilters[c].process (drone[c], droneFilter);

                    const auto source = noise * ng + shapedDrone * dg * presence + hiss * hg + crackle * cg;

                    // Tape: a short delay whose length moves with the wow, then soft saturation.
                    auto& tape = tapeLines[c];
                    tape[tapeIndex] = source;
                    const auto tapeOut = std::tanh (readDelay (tape, tapeIndex, 0.012f * sampleRate + wowSamples));

                    // Tape echo. The right head reads at three quarters of the time, so the repeats spread.
                    auto& line = echoLines[c];
                    const auto delay = echoTime * (c == 0 ? 1.0f : 0.75f) + wowSamples;
                    const auto echo = readDelay (line, writeIndex, delay);
                    auto& f = echoFilters[c];
                    // The feedback loses lows and highs and saturates on each pass, so it stays bounded.
                    f.rumble += rumbleCoef * (echo - f.rumble);
                    const auto fed = f.svf.process (echo - f.rumble, feedbackFilter);
                    line[writeIndex] = tapeOut + std::tanh (fed * p.echoFeedback * 1.1f);

                    out[c] = tapeOut + echo * eg;
                }

                // The output gain goes before the reverb, which is linear, so the tail follows it too.
                left[j] = out[0] * og;
                right[j] = out[1] * og;

                if (++writeIndex == echoLines[0].size())
                    writeIndex = 0;
                if (++tapeIndex == tapeLines[0].size())
                    tapeIndex = 0;

                echoTime = echoTarget + timeCoef * (echoTime - echoTarget);
            }
        }

        reverb.processStereo (left, right, numSamples);

        // A soft clip, so no setting can send more than full scale.
        for (int j = 0; j < numSamples; ++j)
        {
            left[j] = std::tanh (left[j]);
            right[j] = std::tanh (right[j]);
        }
    }

private:
    // Slow things (pitch glides, drift, partial and wow LFOs) update once per this many samples.
    static constexpr int controlInterval = 32;

    // xorshift32: fast, allocation-free noise for the audio thread.
    struct Random
    {
        uint32_t state = 0x9e3779b9u;

        float unipolar()
        {
            state ^= state << 13;
            state ^= state >> 17;
            state ^= state << 5;
            return (float) (state >> 8) * (1.0f / 16777216.0f);
        }

        float bipolar() { return unipolar() * 2.0f - 1.0f; }
    };

    struct Smoothed
    {
        float value = 0.0f;
        float target = 0.0f;

        float next (float coef)
        {
            value = target + coef * (value - target);
            return value;
        }
    };

    static void setTarget (Smoothed& s, float target)
    {
        s.target = target;
        if (s.value < 0.0f)
            s.value = target;
    }

    // A two-pole state-variable low-pass (Zavalishin's TPT form). It stays stable while the cutoff moves.
    struct Svf
    {
        struct Coefs { float a1, a2, a3; };
        float ic1 = 0.0f, ic2 = 0.0f;

        static Coefs lowPass (float cutoff, float rate)
        {
            const auto g = std::tan (juce::MathConstants<float>::pi * std::min (cutoff, rate * 0.45f) / rate);
            constexpr auto k = 1.2f; // a little under Butterworth damping (1.414): a soft resonance
            const auto a1 = 1.0f / (1.0f + g * (g + k));
            return { a1, g * a1, g * g * a1 };
        }

        float process (float x, const Coefs& c)
        {
            const auto v3 = x - ic2;
            const auto v1 = c.a1 * ic1 + c.a2 * v3;
            const auto v2 = ic2 + c.a2 * ic1 + c.a3 * v3;
            ic1 = 2.0f * v1 - ic1;
            ic2 = 2.0f * v2 - ic2;
            return v2;
        }
    };

    struct Noise
    {
        // Paul Kellet's pink filter, and a leaky integrator for brown. Gains bring all three to about the same
        // loudness (checked by tests/render.cpp).
        std::array<float, 7> b {};
        float brown = 0.0f;
        float hissLow = 0.0f;
        float crackleLow = 0.0f;
        float crackleEnv = 0.0f;
        float crackleSign = 1.0f;
        float crackleDecay = 0.0f;

        float colored (float color, Random& rng)
        {
            const auto w = rng.bipolar();
            b[0] = 0.99886f * b[0] + w * 0.0555179f;
            b[1] = 0.99332f * b[1] + w * 0.0750759f;
            b[2] = 0.96900f * b[2] + w * 0.1538520f;
            b[3] = 0.86650f * b[3] + w * 0.3104856f;
            b[4] = 0.55000f * b[4] + w * 0.5329522f;
            b[5] = -0.7616f * b[5] - w * 0.0168980f;
            const auto pink = (b[0] + b[1] + b[2] + b[3] + b[4] + b[5] + b[6] + w * 0.5362f) * 0.16f;
            b[6] = w * 0.115926f;
            brown = (brown + 0.02f * w) / 1.02f;
            const auto brownOut = brown * 5.0f;
            const auto white = w * 0.55f;

            // Equal-power crossfades: white to pink in the first half, pink to brown in the second.
            const auto halfPi = juce::MathConstants<float>::halfPi;
            if (color < 0.5f)
            {
                const auto t = color * 2.0f;
                return white * std::cos (t * halfPi) + pink * std::sin (t * halfPi);
            }
            const auto t = (color - 0.5f) * 2.0f;
            return pink * std::cos (t * halfPi) + brownOut * std::sin (t * halfPi);
        }

        float highPassed (float x, float coef)
        {
            hissLow += coef * (x - hissLow);
            return x - hissLow;
        }
    };

    struct EchoFilter
    {
        float rumble = 0.0f;
        Svf svf;
    };

    struct Slot
    {
        float pitch = 0.0f;          // MIDI note, fractional while it glides
        float targetPitch = 0.0f;
        float amp = 0.0f;
        float targetAmp = 0.0f;
        std::array<double, 2> phase {};     // left and right oscillators, in cycles
        std::array<double, 2> increment {}; // cycles per sample
        std::array<float, 2> drift {};      // cents
        std::array<float, 2> driftTarget {};
        std::array<float, numPartials> partialPhase {};
        std::array<float, numPartials> weights {};
    };

    float onePoleCoef (float cutoff) const
    {
        return 1.0f - std::exp (-juce::MathConstants<float>::twoPi * cutoff / sampleRate);
    }

    // Held or sustained notes set the slots' pitches, or with Hold on, the last chord played. With none, the
    // slots play the root, its fifth and its octave, at the rest level.
    void updateTargets (const Params& p, int numSamples)
    {
        // With Hold on, keys let go while others stay down for this long leave the chord. Keys let go together,
        // within it, keep the whole chord.
        constexpr auto settleSeconds = 1.0f;
        const auto down = held | sustained;

        if (down != lastDown)
        {
            lastDown = down;
            downSamples = 0;
        }
        else if (downSamples < sampleRate * settleSeconds)
        {
            downSamples += (float) numSamples;
        }

        if (! p.hold)
            latched.reset();
        else if (down.any() && downSamples >= sampleRate * settleSeconds)
            latched = down;

        const auto notes = p.hold ? latched : down;
        std::array<int, numSlots> targets { -1, -1, -1, -1 };
        int count = 0;

        for (int note = 0; note < 128 && count < numSlots; ++note)
            if (notes.test ((size_t) note))
                targets[(size_t) count++] = note;

        targetsHeld = count > 0;

        if (! targetsHeld)
            targets = { p.droneRoot, p.droneRoot + 7, p.droneRoot + 12, -1 };

        for (size_t i = 0; i < numSlots; ++i)
        {
            auto& slot = slots[i];
            const auto on = targets[i] >= 0;
            slot.targetAmp = on ? 1.0f : 0.0f;

            if (on)
            {
                // A silent slot starts at its new pitch. A sounding slot glides to it.
                if (slot.amp < 0.001f)
                    slot.pitch = (float) targets[i];

                slot.targetPitch = (float) targets[i];
            }

            shownNotes[i].store (on ? targets[i] : -1, std::memory_order_relaxed);
        }

        shownHeld.store (targetsHeld, std::memory_order_relaxed);
    }

    void updateControl (const Params& p, int numSamples)
    {
        const auto dt = (float) numSamples / sampleRate;
        const auto glideCoef = std::exp (-3.0f * dt / std::clamp (p.swell * 0.3f, 0.05f, 3.0f));
        const auto driftCoef = std::exp (-dt / 2.0f);
        const auto twoPi = juce::MathConstants<float>::twoPi;
        const auto nyquist = sampleRate * 0.45f;

        for (size_t s = 0; s < numSlots; ++s)
        {
            auto& slot = slots[s];
            slot.pitch = slot.targetPitch + glideCoef * (slot.pitch - slot.targetPitch);

            for (size_t c = 0; c < 2; ++c)
            {
                // Each oscillator drifts slowly around its detuned pitch, by up to 4 cents.
                if (random.unipolar() < dt * 0.5f)
                    slot.driftTarget[c] = random.bipolar() * 4.0f;
                slot.drift[c] = slot.driftTarget[c] + driftCoef * (slot.drift[c] - slot.driftTarget[c]);

                const auto cents = (c == 0 ? 0.5f : -0.5f) * p.detune + slot.drift[c];
                const auto hz = 440.0f * std::exp2 ((slot.pitch + cents * 0.01f - 69.0f) / 12.0f);
                slot.increment[c] = hz / sampleRate;
            }

            // Each upper partial breathes at its own slow rate, so the harmonics shimmer.
            const auto hz = 440.0f * std::exp2 ((slot.pitch - 69.0f) / 12.0f);
            for (size_t k = 0; k < numPartials; ++k)
            {
                slot.partialPhase[k] += dt * (0.03f + 0.025f * (float) k + 0.01f * (float) s);
                if (slot.partialPhase[k] > 1.0f)
                    slot.partialPhase[k] -= 1.0f;

                const auto breath = k == 0 ? 1.0f : 0.55f + 0.45f * std::sin (twoPi * slot.partialPhase[k]);
                const auto level = k == 0 ? 1.0f : p.harmonics * 0.7f / (float) k;
                // Partials above the Nyquist limit would alias, so they are left out.
                slot.weights[k] = hz * (float) (k + 1) < nyquist ? level * breath : 0.0f;
            }
        }

        // Wow: a slow, wandering speed change. Flutter: a faster, smaller one.
        wowPhase += dt * (0.45f + 0.15f * wowWander);
        flutterPhase += dt * 5.7f;
        wowPhase -= std::floor (wowPhase);
        flutterPhase -= std::floor (flutterPhase);
        if (random.unipolar() < dt * 0.3f)
            wowWanderTarget = random.bipolar();
        wowWander = wowWanderTarget + driftCoef * (wowWander - wowWanderTarget);
        wowMs = p.wow * (1.8f * std::sin (twoPi * wowPhase) + 0.8f * wowWander + 0.15f * std::sin (twoPi * flutterPhase));
    }

    void renderDrones (std::array<float, 2>& out, float swellCoef)
    {
        const auto twoPi = juce::MathConstants<double>::twoPi;

        for (auto& slot : slots)
        {
            slot.amp = slot.targetAmp + swellCoef * (slot.amp - slot.targetAmp);
            if (slot.amp < 1.0e-5f && slot.targetAmp == 0.0f)
                continue;

            for (size_t c = 0; c < 2; ++c)
            {
                slot.phase[c] += slot.increment[c];
                slot.phase[c] -= std::floor (slot.phase[c]);

                // sin(k x) for k = 1..6 from one sin and one cos, with the Chebyshev recurrence.
                const auto x = twoPi * slot.phase[c];
                const auto s1 = (float) std::sin (x);
                const auto twoCos = 2.0f * (float) std::cos (x);
                float prev = 0.0f, current = s1, sum = 0.0f, norm = 0.0f;

                for (size_t k = 0; k < numPartials; ++k)
                {
                    sum += slot.weights[k] * current;
                    norm += slot.weights[k];
                    const auto next = twoCos * current - prev;
                    prev = current;
                    current = next;
                }

                // Normalised so more harmonics change the tone, not the level. Four full slots peak at 2, which
                // only the loudest settings reach; the output's soft clip rounds that off.
                out[c] += sum / std::max (norm, 1.0f) * slot.amp * 0.5f;
            }
        }
    }

    // Vinyl crackle: short noise bursts at random times, mostly small, with a rare louder pop.
    float renderCrackle (size_t c, float amount, float coef)
    {
        auto& nz = noises[c];
        const auto rate = amount * amount * 50.0f; // bursts per second

        if (random.unipolar() < rate / sampleRate)
        {
            const auto r = random.unipolar();
            const auto pop = random.unipolar() < 0.05f;
            nz.crackleEnv = pop ? 0.6f + 0.4f * r : 0.5f * r * r * r;
            nz.crackleSign = random.unipolar() < 0.5f ? -1.0f : 1.0f;
            // Pops ring for about 2 ms, ticks for about 0.3 ms.
            nz.crackleDecay = std::exp (-1.0f / ((pop ? 0.002f : 0.0003f) * sampleRate));
        }

        if (nz.crackleEnv < 1.0e-5f)
            return 0.0f;

        const auto burst = nz.crackleEnv * nz.crackleSign * (0.5f + 0.5f * random.unipolar());
        nz.crackleEnv *= nz.crackleDecay;
        // High-passed, so crackle stays out of the drones' range.
        nz.crackleLow += coef * (burst - nz.crackleLow);
        return burst - nz.crackleLow;
    }

    // Cubic Hermite interpolation, delay in samples behind the write position.
    static float readDelay (const std::vector<float>& line, size_t write, float delay)
    {
        const auto size = (int) line.size();
        delay = std::clamp (delay, 2.0f, (float) size - 3.0f);
        auto pos = (float) write - delay;
        if (pos < 0.0f)
            pos += (float) size;

        const auto i = (int) pos;
        const auto f = pos - (float) i;
        const auto at = [&] (int k) { return line[(size_t) ((i + k + size) % size)]; };
        const auto xm1 = at (-1), x0 = at (0), x1 = at (1), x2 = at (2);
        const auto c1 = 0.5f * (x1 - xm1);
        const auto c2 = xm1 - 2.5f * x0 + 2.0f * x1 - 0.5f * x2;
        const auto c3 = 0.5f * (x2 - xm1) + 1.5f * (x0 - x1);
        return ((c3 * f + c2) * f + c1) * f + x0;
    }

    float sampleRate = 48000.0f;
    Random random;
    std::array<Noise, 2> noises {};
    std::array<Svf, 2> noiseFilters {};
    std::array<Svf, 2> droneFilters {};
    std::array<EchoFilter, 2> echoFilters {};
    std::array<Slot, numSlots> slots {};
    std::array<std::vector<float>, 2> echoLines;
    std::array<std::vector<float>, 2> tapeLines;
    size_t writeIndex = 0;
    size_t tapeIndex = 0;
    float echoTime = -1.0f;
    float presence = 0.0f;
    float wowMs = 0.0f, wowPhase = 0.0f, flutterPhase = 0.0f, wowWander = 0.0f, wowWanderTarget = 0.0f;
    bool targetsHeld = false;
    bool first = true;
    std::bitset<128> held, sustained, latched, lastDown;
    float downSamples = 0.0f; // how long the keys down have stayed the same
    bool sustainDown = false;
    Smoothed noiseGain, droneGain, hissGain, crackleGain, echoGain, outGain;
    juce::Reverb reverb;
};
} // namespace amber
