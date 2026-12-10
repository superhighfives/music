// Amber's reverb: early reflections, then a feedback delay network (FDN) of eight modulated delay lines.
//
// The input passes through a pre-delay and four allpass diffusers per channel, which smear each click into a
// wash. The early reflections are taps on the pre-delay line, spread across the stereo field. The late tail is
// eight delay lines of lengths that share no common factor, mixed through a Householder matrix (each line feeds
// every other), each with a low-pass in its loop so the highs die first, as in a real room. Every line's read
// position wanders slowly, a few samples, so long tails shimmer instead of ringing at fixed pitches, which is
// the metallic sound of simpler reverbs on held tones.
//
// Size sets the room: the line lengths, the pre-delay and the decay time together, from a small room (about 1 s)
// to a vast hall (about 20 s). It allocates only in prepare().
#pragma once

#include <juce_audio_basics/juce_audio_basics.h>

#include <algorithm>
#include <array>
#include <cmath>
#include <utility>
#include <vector>

namespace amber
{
class Space
{
public:
    static constexpr int numLines = 8;

    void prepare (float newSampleRate)
    {
        sampleRate = newSampleRate;
        const auto maxScale = scaleFor (1.0f) * 1.05f;

        for (size_t i = 0; i < numLines; ++i)
            lines[i].assign ((size_t) (lineMs[i] * 0.001f * sampleRate * maxScale + modDepthMs * 0.002f * sampleRate) + 8, 0.0f);

        preDelay.assign ((size_t) (0.25f * sampleRate) + 8, 0.0f);

        for (size_t c = 0; c < 2; ++c)
            for (size_t k = 0; k < diffuserMs.size(); ++k)
                diffusers[c][k].buffer.assign ((size_t) (diffuserMs[k] * (c == 0 ? 1.0f : 1.13f) * 0.001f * sampleRate) + 1, 0.0f);

        reset();
    }

    void reset()
    {
        for (auto& line : lines)
            std::fill (line.begin(), line.end(), 0.0f);
        std::fill (preDelay.begin(), preDelay.end(), 0.0f);

        for (auto& channel : diffusers)
            for (auto& d : channel)
            {
                std::fill (d.buffer.begin(), d.buffer.end(), 0.0f);
                d.index = 0;
            }

        lineIndex = 0;
        preIndex = 0;
        damp = {};
        rumble = {};
        lengths.fill (-1.0f);
    }

    // Once per block: the room's size, 0 (small) to 1 (vast).
    void setSize (float size)
    {
        size = std::clamp (size, 0.0f, 1.0f);
        scale = scaleFor (size);
        const auto rt60 = 0.9f + 19.0f * size * size * size + 2.5f * size;
        preDelaySamples = (3.0f + 45.0f * size) * 0.001f * sampleRate;

        for (size_t i = 0; i < numLines; ++i)
        {
            targetLengths[i] = lineMs[i] * 0.001f * sampleRate * scale;
            // Each pass through a line of d samples must lose 60 dB over rt60 seconds: 10^(-3 d / (rt60 rate)).
            gains[i] = std::pow (10.0f, -3.0f * targetLengths[i] / (rt60 * sampleRate));
        }

        // Bigger rooms are darker: air and soft walls take more of the highs.
        dampCoef = onePole (9000.0f - 4500.0f * size);
        if (lengths[0] < 0.0f)
            lengths = targetLengths;
    }

    // One stereo sample in, the reverb's wet output.
    std::pair<float, float> process (float inL, float inR)
    {
        // Rumble below about 60 Hz would only muddy the tail.
        const auto rumbleCoef = onePole (60.0f);
        rumble[0] += rumbleCoef * (inL - rumble[0]);
        rumble[1] += rumbleCoef * (inR - rumble[1]);
        inL -= rumble[0];
        inR -= rumble[1];

        // Pre-delay, with the early reflections as taps along it.
        preDelay[preIndex] = 0.5f * (inL + inR);
        const auto side = 0.5f * (inL - inR);
        float erL = 0.0f, erR = 0.0f;

        for (size_t t = 0; t < earlyMs.size(); ++t)
        {
            const auto tap = read (preDelay, preIndex, preDelaySamples + earlyMs[t] * 0.001f * sampleRate * scale);
            const auto g = earlyGains[t];
            // Alternate sides, so the reflections spread across the field.
            (t % 2 == 0 ? erL : erR) += tap * g;
            (t % 2 == 0 ? erR : erL) += tap * g * 0.35f;
        }

        const auto delayed = read (preDelay, preIndex, preDelaySamples);
        if (++preIndex == preDelay.size())
            preIndex = 0;

        // The late tail's input: the pre-delayed sound, with the stereo difference kept, through the diffusers.
        auto l = delayed + side;
        auto r = delayed - side;
        for (size_t k = 0; k < diffuserMs.size(); ++k)
        {
            l = diffusers[0][k].process (l, 0.62f);
            r = diffusers[1][k].process (r, 0.62f);
        }

        // Read each line, with its slow wander.
        std::array<float, numLines> out {};
        const auto twoPi = juce::MathConstants<float>::twoPi;
        const auto depth = modDepthMs * 0.001f * sampleRate;

        for (size_t i = 0; i < numLines; ++i)
        {
            lengths[i] += 0.0002f * (targetLengths[i] - lengths[i]);
            modPhase[i] += modRate[i] / sampleRate;
            if (modPhase[i] > 1.0f)
                modPhase[i] -= 1.0f;

            const auto wander = depth * (1.0f + std::sin (twoPi * modPhase[i]));
            const auto x = read (lines[i], lineIndex, lengths[i] + wander);
            damp[i] += dampCoef * (x - damp[i]);
            out[i] = damp[i] * gains[i];
        }

        // Householder feedback: each line gets itself less a quarter of the sum, so energy spreads to all.
        float sum = 0.0f;
        for (const auto x : out)
            sum += x;
        const auto spread = sum * (2.0f / numLines);

        for (size_t i = 0; i < numLines; ++i)
        {
            const auto input = (i % 2 == 0 ? l : r) * (i < 4 ? 1.0f : -1.0f);
            lines[i][lineIndex] = out[i] - spread + input * 0.35f;
        }

        if (++lineIndex == lines[0].size())
            lineIndex = 0;

        // Two orthogonal sign patterns over the lines, so left and right are decorrelated.
        float lateL = 0.0f, lateR = 0.0f;
        for (size_t i = 0; i < numLines; ++i)
        {
            lateL += out[i] * outLeft[i];
            lateR += out[i] * outRight[i];
        }

        return { 0.6f * erL + lateL * 0.5f, 0.6f * erR + lateR * 0.5f };
    }

private:
    struct Allpass
    {
        std::vector<float> buffer;
        size_t index = 0;

        float process (float x, float g)
        {
            const auto delayed = buffer[index];
            const auto y = delayed - g * x;
            buffer[index] = x + g * y;
            if (++index == buffer.size())
                index = 0;
            return y;
        }
    };

    // Line lengths scale from 0.45 to 1.9 times lineMs.
    static float scaleFor (float size) { return 0.45f + 1.45f * size; }

    float onePole (float cutoff) const
    {
        return 1.0f - std::exp (-juce::MathConstants<float>::twoPi * std::min (cutoff, sampleRate * 0.45f) / sampleRate);
    }

    // Linear interpolation: the lines only move a few samples, slowly, and the loop's low-pass hides the rest.
    static float read (const std::vector<float>& line, size_t write, float delay)
    {
        const auto size = (float) line.size();
        delay = std::clamp (delay, 1.0f, size - 2.0f);
        auto pos = (float) write - delay;
        if (pos < 0.0f)
            pos += size;
        const auto i = (size_t) pos;
        const auto f = pos - (float) i;
        const auto j = i + 1 == line.size() ? 0 : i + 1;
        return line[i] + f * (line[j] - line[i]);
    }

    // Milliseconds at a size of about 0.4: lengths that share no common factor, so the echoes don't line up.
    static constexpr std::array<float, numLines> lineMs { 29.7f, 37.1f, 41.1f, 43.7f, 53.9f, 59.3f, 67.1f, 73.3f };
    static constexpr std::array<float, numLines> modRate { 0.11f, 0.17f, 0.13f, 0.23f, 0.19f, 0.29f, 0.07f, 0.31f };
    static constexpr std::array<float, numLines> outLeft { 1, -1, 1, -1, 1, -1, 1, -1 };
    static constexpr std::array<float, numLines> outRight { 1, 1, -1, -1, 1, 1, -1, -1 };
    static constexpr std::array<float, 4> diffuserMs { 4.77f, 3.59f, 12.73f, 9.31f };
    static constexpr std::array<float, 6> earlyMs { 7.0f, 11.3f, 17.9f, 23.1f, 31.7f, 41.3f };
    static constexpr std::array<float, 6> earlyGains { 0.8f, 0.7f, 0.55f, 0.45f, 0.35f, 0.25f };
    static constexpr float modDepthMs = 0.35f;

    float sampleRate = 48000.0f;
    float scale = 1.0f;
    float preDelaySamples = 0.0f;
    float dampCoef = 0.5f;
    std::array<std::vector<float>, numLines> lines;
    std::array<float, numLines> lengths {}, targetLengths {}, gains {}, damp {}, modPhase { 0.0f, 0.13f, 0.29f, 0.41f, 0.57f, 0.63f, 0.79f, 0.91f };
    std::array<std::array<Allpass, 4>, 2> diffusers;
    std::vector<float> preDelay;
    std::array<float, 2> rumble {};
    size_t lineIndex = 0, preIndex = 0;
};
} // namespace amber
