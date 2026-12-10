// Amber's found sounds: things that happen now and then in the room, made with synthesis, not samples, so they
// never repeat and can follow the chord.
//
// - Scrape: a stick drawn across a cymbal. Rough friction (noise, chopped by the stick catching and slipping)
//   excites ten inharmonic metal modes, tuned near a chord note, as the stick moves across the field.
// - Steps: someone walking through an echo chamber. Each step is a heel and a toe: a soft low thud, a puff of
//   filtered noise and sometimes grit. The walker crosses the field, getting nearer, then farther.
// - Melody: a music box in the next room, improvising short phrases from the chord's notes in a lilting swing,
//   at the host's tempo.
// - Glass: chimes or struck glass, a few at a time like a gust through wind chimes, tuned to the chord.
//
// Each has a level, which also sets how often it happens. Distance moves them all from close by (dry and bright)
// to the next room (muffled through the wall, and mostly reverb). Steps and the melody start farther off.
// It allocates nothing; process() is safe on the audio thread.
#pragma once

#include <juce_audio_basics/juce_audio_basics.h>

#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>

namespace amber
{
class Found
{
public:
    struct Levels
    {
        float scrape = 0.0f, steps = 0.0f, melody = 0.0f, glass = 0.0f; // 0 to 1
        float distance = 0.5f;                                          // 0 close by, 1 the next room
        double bpm = 100.0;
    };

    // The output: the dry sound, for the tape and echo, and the reverb send.
    struct Out
    {
        float dryL = 0.0f, dryR = 0.0f, sendL = 0.0f, sendR = 0.0f;
    };

    void prepare (float newSampleRate)
    {
        sampleRate = newSampleRate;
        reset();
    }

    void reset()
    {
        scrape = {};
        walk = {};
        gust = {};
        steps = {};
        tune = {};
        bells = {};
        chimes = {};
        walls = {};
    }

    void seed (uint32_t value) { random.state = value == 0 ? 0x9e3779b9u : value; }

    // The chord's notes (MIDI), lowest first, or none. The tuned sounds use the last chord they were given.
    void setChord (const std::array<int, 4>& notes)
    {
        int count = 0;
        std::array<int, 4> next {};
        for (const auto n : notes)
            if (n >= 0)
                next[(size_t) count++] = n;

        if (count > 0)
        {
            chord = next;
            chordSize = count;
        }
    }

    // Once per block of up to `numSamples`: starts events, at random, as often as each level asks.
    void update (const Levels& levels, int numSamples)
    {
        const auto dt = (float) numSamples / sampleRate;
        current = levels;

        // Mean seconds between events at full level, and the chance of one in this block. Lower levels are rarer
        // as well as quieter: at 25%, four times as rare.
        const auto chance = [&] (float level, float meanSeconds) { return level > 0.001f && random.unipolar() < dt * level / meanSeconds; };

        // A new scrape waits for the last one's ring to die, and chimes take a voice that isn't ringing, so no
        // sound is cut off.
        if (! scrape.ringing && chance (levels.scrape, 4.0f))
            startScrape();
        if (walk.remaining == 0 && chance (levels.steps, 9.0f))
            startWalk (levels.bpm);
        if (tune.remaining == 0 && chordSize > 0 && chance (levels.melody, 5.0f))
            startPhrase (levels.bpm);
        if (gust.remaining == 0 && chance (levels.glass, 4.0f))
            startGust();

        walk.timer -= dt;
        while (walk.remaining > 0 && walk.timer <= 0.0f)
            stepOnce();

        tune.timer -= dt;
        while (tune.remaining > 0 && tune.timer <= 0.0f)
            playNote();

        gust.timer -= dt;
        while (gust.remaining > 0 && gust.timer <= 0.0f)
            strikeChime();
    }

    Out process()
    {
        std::array<std::array<float, 2>, numVoices> voices {};
        renderScrape (voices[0]);
        renderSteps (voices[1]);
        renderMelody (voices[2]);
        renderGlass (voices[3]);

        const std::array<float, numVoices> levels { current.scrape, current.steps, current.melody, current.glass };
        // How far each starts: steps and the music box are in other rooms.
        constexpr std::array<float, numVoices> bias { 0.0f, 0.35f, 0.55f, 0.05f };
        Out out;

        for (size_t v = 0; v < numVoices; ++v)
        {
            if (levels[v] <= 0.0f && walls[v].quiet())
                continue;

            const auto d = bias[v] + (1.0f - bias[v]) * current.distance;
            // The wall: a low-pass from 16 kHz close by down to 700 Hz in the next room.
            const auto coef = onePole (16000.0f * std::pow (700.0f / 16000.0f, d));
            const auto dry = std::pow (1.0f - d, 1.5f) + 0.06f;
            const auto send = 0.15f + 0.85f * d;
            auto& wall = walls[v];
            wall.l += coef * (voices[v][0] * levels[v] - wall.l);
            wall.r += coef * (voices[v][1] * levels[v] - wall.r);
            out.dryL += wall.l * dry;
            out.dryR += wall.r * dry;
            out.sendL += wall.l * send;
            out.sendR += wall.r * send;
        }

        return out;
    }

private:
    static constexpr size_t numVoices = 4;
    static constexpr size_t numModes = 10;
    static constexpr size_t numBells = 8;
    static constexpr size_t numChimes = 6;

    struct Random
    {
        uint32_t state = 0x2545f491u;

        float unipolar()
        {
            state ^= state << 13;
            state ^= state >> 17;
            state ^= state << 5;
            return (float) (state >> 8) * (1.0f / 16777216.0f);
        }

        float bipolar() { return unipolar() * 2.0f - 1.0f; }
        float between (float low, float high) { return low + (high - low) * unipolar(); }
        int below (int n) { return std::min (n - 1, (int) (unipolar() * (float) n)); }
    };

    // A two-pole resonator: one mode of something struck or rubbed, ringing at `hz` for about `seconds`.
    struct Mode
    {
        float b1 = 0.0f, b2 = 0.0f, gain = 0.0f, y1 = 0.0f, y2 = 0.0f;

        void set (float hz, float seconds, float level, float rate)
        {
            const auto r = std::exp (-6.9f / (seconds * rate));
            const auto w = juce::MathConstants<float>::twoPi * std::min (hz, rate * 0.45f) / rate;
            b1 = 2.0f * r * std::cos (w);
            b2 = -r * r;
            gain = level * (1.0f - r);
            y1 = y2 = 0.0f;
        }

        float process (float x)
        {
            const auto y = b1 * y1 + b2 * y2 + gain * x;
            y2 = y1;
            y1 = y;
            return y;
        }

        bool quiet() const { return std::abs (y1) + std::abs (y2) < 1.0e-6f; }
    };

    struct Wall
    {
        float l = 0.0f, r = 0.0f;
        bool quiet() const { return std::abs (l) + std::abs (r) < 1.0e-7f; }
    };

    struct Scrape
    {
        std::array<Mode, numModes> modes;
        float left = 0.0f, length = 1.0f; // seconds
        float pan = 0.0f, panMove = 0.0f;
        float slip = 0.0f, slipRate = 40.0f, slipPhase = 0.0f, sizzle = 0.0f;
        bool ringing = false;
    };

    struct Walk
    {
        int remaining = 0, total = 0;
        float timer = 0.0f, interval = 0.55f, panFrom = 0.0f, panTo = 0.0f, toe = -1.0f;
    };

    struct Step
    {
        float thud = 0.0f, thudPhase = 0.0f, thudHz = 70.0f, puff = 0.0f, puffLow = 0.0f, puffCoef = 0.1f;
        float grit = 0.0f, gain = 0.0f, pan = 0.0f;
    };

    struct Tune
    {
        int remaining = 0, index = 0, beat = 0;
        float timer = 0.0f, eighth = 0.3f, pan = 0.0f;
    };

    struct Bell
    {
        double phase = 0.0, modPhase = 0.0, tinePhase = 0.0;
        float hz = 0.0f, amp = 0.0f, decay = 0.0f, index = 0.0f, indexDecay = 0.0f, tine = 0.0f, tineDecay = 0.0f, attack = 0.0f;
        float pan = 0.0f;
    };

    struct Chime
    {
        std::array<Mode, 4> modes;
        float strike = 0.0f, strikeLeft = 0.0f, strikeLength = 1.0f, pan = 0.0f;
        bool ringing = false;
    };

    struct Gust
    {
        int remaining = 0;
        float timer = 0.0f;
    };

    float onePole (float cutoff) const
    {
        return 1.0f - std::exp (-juce::MathConstants<float>::twoPi * std::min (cutoff, sampleRate * 0.45f) / sampleRate);
    }

    static float hzOf (float midi) { return 440.0f * std::exp2 ((midi - 69.0f) / 12.0f); }

    // A chord note moved into [low, high), or a random note there without a chord.
    float chordNoteIn (float low, float high)
    {
        if (chordSize == 0)
            return random.between (low, high);
        auto note = (float) chord[(size_t) random.below (chordSize)];
        while (note < low)
            note += 12.0f;
        while (note >= high)
            note -= 12.0f;
        return note;
    }

    // Scrape -------------------------------------------------------------------------------------------------

    void startScrape()
    {
        // Ratios between a cymbal's modes: inharmonic, nudged a little each time, so no two scrapes are alike.
        constexpr std::array<float, numModes> ratios { 1.0f, 1.47f, 1.98f, 2.44f, 2.93f, 3.39f, 3.87f, 4.41f, 5.02f, 5.63f };
        const auto base = hzOf (chordNoteIn (64.0f, 78.0f));

        for (size_t k = 0; k < numModes; ++k)
        {
            const auto hz = base * ratios[k] * (1.0f + 0.03f * random.bipolar());
            const auto seconds = 3.5f / (1.0f + 0.35f * (float) k);
            scrape.modes[k].set (hz, seconds, 1.0f / std::sqrt (1.0f + (float) k), sampleRate);
        }

        scrape.length = scrape.left = random.between (1.5f, 5.0f);
        scrape.pan = random.between (-0.6f, 0.6f);
        scrape.panMove = random.bipolar() * 0.3f / scrape.length;
        scrape.slipRate = random.between (18.0f, 70.0f);
        scrape.ringing = true;
    }

    void renderScrape (std::array<float, 2>& out)
    {
        if (! scrape.ringing)
            return;

        const auto dt = 1.0f / sampleRate;
        float excite = 0.0f;

        if (scrape.left > 0.0f)
        {
            // A slow swell and fade over the stroke, with the stick catching and slipping as it goes.
            const auto t = 1.0f - scrape.left / scrape.length;
            const auto env = std::pow (std::sin (juce::MathConstants<float>::pi * t), 1.5f);
            scrape.slipPhase += scrape.slipRate * dt * (0.7f + 0.6f * random.unipolar());
            if (scrape.slipPhase >= 1.0f)
            {
                scrape.slipPhase -= 1.0f;
                scrape.slip = 0.6f + 0.4f * random.unipolar();
            }
            scrape.slip *= 0.996f;
            excite = random.bipolar() * env * (0.35f + scrape.slip);
            scrape.left -= dt;
            scrape.pan += scrape.panMove * dt;
        }

        float ring = 0.0f;
        auto quiet = true;
        for (auto& m : scrape.modes)
        {
            ring += m.process (excite);
            quiet = quiet && m.quiet();
        }

        // A little of the friction itself, high-passed: the stick's hiss on the metal.
        scrape.sizzle += 0.25f * (excite - scrape.sizzle);
        const auto s = ring * 6.0f + (excite - scrape.sizzle) * 0.12f;
        out[0] += s * (1.0f - scrape.pan) * 0.5f;
        out[1] += s * (1.0f + scrape.pan) * 0.5f;

        if (scrape.left <= 0.0f && quiet)
            scrape.ringing = false;
    }

    // Steps --------------------------------------------------------------------------------------------------

    void startWalk (double bpm)
    {
        walk.total = walk.remaining = 4 + random.below (9);
        // An easy walking pace, near the tempo's quarter note when it's a walkable one.
        const auto beat = 60.0f / (float) std::clamp (bpm, 40.0, 240.0);
        walk.interval = beat >= 0.42f && beat <= 0.75f ? beat : random.between (0.5f, 0.62f);
        walk.panFrom = random.bipolar() * 0.8f;
        walk.panTo = -walk.panFrom * random.between (0.3f, 1.0f);
        walk.timer = 0.0f;
    }

    void stepOnce()
    {
        const auto i = walk.total - walk.remaining;
        const auto along = walk.total > 1 ? (float) i / (float) (walk.total - 1) : 0.5f;
        // Nearer in the middle of the walk, farther at either end.
        const auto near = 0.35f + 0.65f * std::sin (juce::MathConstants<float>::pi * along);
        auto& s = steps[(size_t) (i % (int) steps.size())];
        s.gain = near * random.between (0.75f, 1.0f);
        s.pan = walk.panFrom + (walk.panTo - walk.panFrom) * along;
        s.thud = 1.0f;
        s.thudPhase = 0.0f;
        s.thudHz = random.between (55.0f, 85.0f);
        s.puff = 1.0f;
        s.puffCoef = onePole (random.between (500.0f, 1100.0f));
        s.grit = random.unipolar() < 0.4f ? random.between (0.2f, 0.6f) : 0.0f;
        // The toe lands 50 to 90 ms after the heel, more softly: the second step slot plays it.
        auto& toe = steps[(size_t) ((i + 1) % (int) steps.size())];
        toe = s;
        toe.gain *= 0.45f;
        toe.thud = 0.0f;
        toe.puff = -random.between (0.05f, 0.09f); // negative: seconds until it lands
        toe.grit *= 0.5f;

        --walk.remaining;
        walk.timer += walk.interval * random.between (0.94f, 1.06f);
    }

    void renderSteps (std::array<float, 2>& out)
    {
        const auto dt = 1.0f / sampleRate;
        const auto twoPi = juce::MathConstants<float>::twoPi;

        for (auto& s : steps)
        {
            if (s.puff < 0.0f)
            {
                s.puff += dt;
                if (s.puff >= 0.0f)
                    s.puff = 1.0f;
                continue;
            }

            if (s.thud < 1.0e-4f && s.puff < 1.0e-4f && s.grit < 1.0e-4f)
                continue;

            // The thud: a low sine that falls in pitch, gone in about 80 ms.
            s.thudPhase += s.thudHz * (1.0f + 0.6f * s.thud) * dt;
            const auto thud = std::sin (twoPi * s.thudPhase) * s.thud;
            s.thud *= std::exp (-dt / 0.03f);

            // The puff: filtered noise, gone in about 40 ms.
            s.puffLow += s.puffCoef * (random.bipolar() * s.puff - s.puffLow);
            s.puff *= std::exp (-dt / 0.015f);

            // Grit underfoot: sparse ticks.
            auto grit = 0.0f;
            if (s.grit > 1.0e-4f)
            {
                if (random.unipolar() < 0.02f)
                    grit = random.bipolar() * s.grit;
                s.grit *= std::exp (-dt / 0.05f);
            }

            const auto x = (thud * 1.8f + s.puffLow * 4.4f + grit * 0.8f) * s.gain;
            out[0] += x * (1.0f - s.pan) * 0.5f;
            out[1] += x * (1.0f + s.pan) * 0.5f;
        }
    }

    // Melody -------------------------------------------------------------------------------------------------

    void startPhrase (double bpm)
    {
        tune.remaining = 4 + random.below (6);
        tune.eighth = 30.0f / (float) std::clamp (bpm, 50.0, 200.0);
        tune.timer = 0.0f;
        tune.beat = 0;
        tune.pan = random.bipolar() * 0.35f;
        tune.index = -1;
    }

    // The chord's notes across two octaves from C5, lowest first: what the music box can play.
    int pool (std::array<float, 12>& notes) const
    {
        int count = 0;
        for (int octave = 0; octave < 3 && count < 12; ++octave)
            for (int i = 0; i < chordSize && count < 12; ++i)
            {
                const auto pc = ((chord[(size_t) i] % 12) + 12) % 12;
                const auto note = (float) (72 + 12 * octave + pc);
                if (note <= 96.0f)
                    notes[(size_t) count++] = note;
            }
        std::sort (notes.begin(), notes.begin() + count);
        return count;
    }

    void playNote()
    {
        std::array<float, 12> notes {};
        const auto count = pool (notes);
        if (count == 0)
        {
            tune.remaining = 0;
            return;
        }

        // A random walk over the chord's notes: mostly a step, sometimes a leap, now and then a repeat.
        if (tune.index < 0)
            tune.index = random.below (count);
        else
        {
            const auto r = random.unipolar();
            const auto move = r < 0.65f ? 1 : r < 0.92f ? 2 : 0;
            tune.index += random.unipolar() < 0.5f ? move : -move;
        }
        tune.index = std::clamp (tune.index, 0, count - 1);

        // The quietest bell plays the note, so a ringing one is rarely cut short.
        auto* quietest = &bells[0];
        for (auto& b : bells)
            if (b.amp < quietest->amp)
                quietest = &b;
        auto& bell = *quietest;
        const auto accent = tune.beat % 2 == 0 ? 1.0f : 0.7f;
        bell.hz = hzOf (notes[(size_t) tune.index]);
        bell.phase = bell.modPhase = bell.tinePhase = 0.0;
        bell.amp = accent * random.between (0.6f, 1.0f);
        bell.attack = 0.0f;
        bell.decay = std::exp (-6.9f / (random.between (1.2f, 2.2f) * sampleRate));
        bell.index = 2.0f;
        bell.indexDecay = std::exp (-1.0f / (0.06f * sampleRate));
        bell.tine = 0.35f;
        bell.tineDecay = std::exp (-1.0f / (0.04f * sampleRate));
        bell.pan = tune.pan;

        // A lilt: long-short swung eighths, with a held note now and then.
        const auto swing = tune.beat % 2 == 0 ? 1.16f : 0.84f;
        const auto hold = random.unipolar() < 0.2f ? 2.0f : 1.0f;
        tune.timer += tune.eighth * swing * hold;
        ++tune.beat;
        --tune.remaining;
    }

    void renderMelody (std::array<float, 2>& out)
    {
        const auto twoPi = juce::MathConstants<double>::twoPi;

        for (auto& b : bells)
        {
            if (b.amp < 1.0e-5f)
                continue;

            // A soft FM bell: the modulator, at 3.5 times the note, fades fast, so each note starts bright and
            // settles to a near sine. The tine, at 5.4 times, is the music box's ping.
            b.modPhase += b.hz * 3.5 / sampleRate;
            b.phase += b.hz / sampleRate;
            b.tinePhase += b.hz * 5.4 / sampleRate;
            const auto mod = b.index * (float) std::sin (twoPi * b.modPhase);
            const auto tone = (float) std::sin (twoPi * b.phase + mod) + b.tine * (float) std::sin (twoPi * b.tinePhase);
            b.attack = std::min (1.0f, b.attack + 1.0f / (0.003f * sampleRate));
            const auto x = tone * b.amp * b.attack * 0.5f;
            b.amp *= b.decay;
            b.index *= b.indexDecay;
            b.tine *= b.tineDecay;
            out[0] += x * (1.0f - b.pan) * 0.5f;
            out[1] += x * (1.0f + b.pan) * 0.5f;
        }
    }

    // Glass --------------------------------------------------------------------------------------------------

    void startGust()
    {
        gust.remaining = 1 + random.below (6);
        gust.timer = 0.0f;
    }

    void strikeChime()
    {
        // A free bar's modes: the ratios of chimes and tubular bells.
        constexpr std::array<float, 4> ratios { 1.0f, 2.756f, 5.404f, 8.933f };
        constexpr std::array<float, 4> seconds { 3.2f, 1.8f, 0.9f, 0.45f };
        constexpr std::array<float, 4> levels { 1.0f, 0.5f, 0.3f, 0.15f };
        auto* voice = &chimes[0];
        for (auto& chime : chimes)
            if (! chime.ringing)
            {
                voice = &chime;
                break;
            }
        auto& c = *voice;

        if (c.ringing)
        {
            // All six ring: let the gust go.
            gust.remaining = 0;
            return;
        }

        const auto hz = hzOf (chordNoteIn (84.0f, 99.0f));

        for (size_t k = 0; k < c.modes.size(); ++k)
            c.modes[k].set (hz * ratios[k] * (1.0f + 0.004f * random.bipolar()), seconds[k], levels[k], sampleRate);

        // A soft mallet: a short raised-cosine push, harder hits shorter and brighter.
        const auto hard = random.unipolar();
        c.strike = 0.4f + 0.6f * hard;
        c.strikeLength = c.strikeLeft = (1.6f - hard) * 0.001f * sampleRate;
        c.pan = random.bipolar() * 0.7f;
        c.ringing = true;

        --gust.remaining;
        gust.timer += random.between (0.06f, 0.45f);
    }

    void renderGlass (std::array<float, 2>& out)
    {
        for (auto& c : chimes)
        {
            if (! c.ringing)
                continue;

            auto push = 0.0f;
            if (c.strikeLeft > 0.0f)
            {
                const auto t = 1.0f - c.strikeLeft / c.strikeLength;
                push = c.strike * 0.5f * (1.0f - std::cos (juce::MathConstants<float>::twoPi * t));
                c.strikeLeft -= 1.0f;
            }

            float x = 0.0f;
            auto quiet = true;
            for (auto& m : c.modes)
            {
                x += m.process (push);
                quiet = quiet && m.quiet();
            }

            x *= 70.0f;
            out[0] += x * (1.0f - c.pan) * 0.5f;
            out[1] += x * (1.0f + c.pan) * 0.5f;

            if (quiet && c.strikeLeft <= 0.0f)
                c.ringing = false;
        }
    }

    float sampleRate = 48000.0f;
    Random random;
    Levels current;
    std::array<int, 4> chord {};
    int chordSize = 0;
    Scrape scrape;
    Walk walk;
    std::array<Step, 4> steps {};
    Tune tune;
    std::array<Bell, numBells> bells {};
    Gust gust;
    std::array<Chime, numChimes> chimes {};
    std::array<Wall, numVoices> walls {};
};
} // namespace amber
