// Renders Amber's engine offline and checks how it behaves. Build and run with `pnpm test`.
// With a folder argument, it also writes each render there as a WAV, to listen to.
#include <juce_audio_formats/juce_audio_formats.h>

#include "../Source/Engine.h"

#include <cstdio>
#include <functional>

namespace
{
constexpr double rate = 48000.0;
constexpr int block = 256;
int failures = 0;

struct Render
{
    std::vector<float> left, right;

    // RMS in dBFS of both channels from `from` seconds to the end.
    float rmsDb (double from = 0.0) const
    {
        double sum = 0.0;
        const auto start = (size_t) (from * rate);
        for (auto i = start; i < left.size(); ++i)
            sum += left[i] * left[i] + right[i] * right[i];
        const auto mean = sum / (double) (2 * (left.size() - start));
        return juce::Decibels::gainToDecibels ((float) std::sqrt (mean), -200.0f);
    }

    float peak() const
    {
        float p = 0.0f;
        for (size_t i = 0; i < left.size(); ++i)
            p = std::max ({ p, std::abs (left[i]), std::abs (right[i]) });
        return p;
    }

    bool finite() const
    {
        for (size_t i = 0; i < left.size(); ++i)
            if (! std::isfinite (left[i]) || ! std::isfinite (right[i]))
                return false;
        return true;
    }
};

// Renders `seconds` of audio. `atBlock` runs before each block, with the time in seconds, to play notes.
Render render (const amber::Params& p, double seconds, const std::function<void (amber::Engine&, double)>& atBlock = {})
{
    auto engine = std::make_unique<amber::Engine>();
    engine->prepare (rate);
    engine->seed (1);
    Render r;
    const auto total = (size_t) (seconds * rate);
    r.left.resize (total);
    r.right.resize (total);

    for (size_t i = 0; i < total; i += block)
    {
        if (atBlock)
            atBlock (*engine, (double) i / rate);
        const auto n = (int) std::min ((size_t) block, total - i);
        engine->process (r.left.data() + i, r.right.data() + i, n, p);
    }

    return r;
}

// Holds A3 from the start. The noise, hiss, crackle and found sounds play only while notes are held (with
// Hold on, once a chord has been played), like the drones.
void holdA (amber::Engine& e, double t)
{
    if (t < 0.001)
        e.noteOn (57);
}

// Only the noise layer, dry, rising in 0.1 s once a note is held.
amber::Params noiseOnly (float color)
{
    amber::Params p;
    p.swell = 0.1f;
    p.droneLevel = p.hiss = p.crackle = p.wow = p.echoMix = p.reverbMix = p.found = p.drift = 0.0f;
    p.noiseLevel = 1.0f;
    p.noiseColor = color;
    p.noiseTone = 18000.0f;
    p.outputDb = 0.0f;
    return p;
}

// Only the drones, dry.
amber::Params dronesOnly()
{
    amber::Params p;
    p.noiseLevel = p.hiss = p.crackle = p.wow = p.echoMix = p.reverbMix = p.found = 0.0f;
    p.swell = 1.0f;
    p.outputDb = 0.0f;
    return p;
}

void check (bool ok, const char* what, float value)
{
    std::printf ("%s  %-58s %8.2f\n", ok ? "ok  " : "FAIL", what, value);
    if (! ok)
        ++failures;
}

void write (const juce::File& folder, const char* name, const Render& r)
{
    if (folder == juce::File())
        return;

    juce::AudioBuffer<float> buffer (2, (int) r.left.size());
    buffer.copyFrom (0, 0, r.left.data(), buffer.getNumSamples());
    buffer.copyFrom (1, 0, r.right.data(), buffer.getNumSamples());
    const auto file = folder.getChildFile (juce::String (name) + ".wav");
    file.deleteFile();
    std::unique_ptr<juce::OutputStream> stream = file.createOutputStream();
    juce::WavAudioFormat wav;
    auto writer = wav.createWriterFor (stream, juce::AudioFormatWriterOptions {}.withSampleRate (rate).withNumChannels (2).withBitsPerSample (24));
    if (writer != nullptr)
        writer->writeFromAudioSampleBuffer (buffer, 0, buffer.getNumSamples());
}
} // namespace

int main (int argc, char* argv[])
{
    const auto folder = argc > 1 ? juce::File::getCurrentWorkingDirectory().getChildFile (argv[1]) : juce::File();
    if (folder != juce::File())
        folder.createDirectory();

    // The defaults (the Default preset) with a chord held: Am7, as in a first session.
    const auto defaults = render ({}, 20.0, [] (amber::Engine& e, double t) {
        if (t < 0.001) for (const auto n : { 57, 60, 64, 67 }) e.noteOn (n);
    });
    write (folder, "defaults", defaults);
    check (defaults.finite(), "defaults: every sample is finite", 0.0f);
    check (defaults.peak() < 1.0f, "defaults: peak under full scale", defaults.peak());
    check (defaults.rmsDb (5.0) > -30.0f && defaults.rmsDb (5.0) < -10.0f, "defaults: level between -30 and -10 dBFS", defaults.rmsDb (5.0));

    // The three noise colors are about equally loud, so the Color control changes tone, not level.
    const auto white = render (noiseOnly (0.0f), 5.0, holdA).rmsDb (1.0);
    const auto pink = render (noiseOnly (0.5f), 5.0, holdA).rmsDb (1.0);
    const auto brown = render (noiseOnly (1.0f), 5.0, holdA).rmsDb (1.0);
    check (std::abs (pink - white) < 3.0f, "noise: pink within 3 dB of white (pink dB)", pink);
    check (std::abs (brown - white) < 3.0f, "noise: brown within 3 dB of white (brown dB)", brown);
    std::printf ("      white noise level %.2f dBFS\n", white);

    // The drones are silent until a note. With Hold off, a held note swells them up, and they fade out after it ends.
    auto rest = dronesOnly();
    rest.hold = false;
    const auto played = render (rest, 12.0, [] (amber::Engine& e, double t) {
        if (t >= 3.0 && t < 3.01)
            e.noteOn (57);
        if (t >= 7.0 && t < 7.01)
            e.noteOff (57);
    });
    write (folder, "swell", played);
    const auto slice = [&] (double from, double to) {
        Render part;
        part.left.assign (played.left.begin() + (long) (from * rate), played.left.begin() + (long) (to * rate));
        part.right.assign (played.right.begin() + (long) (from * rate), played.right.begin() + (long) (to * rate));
        return part.rmsDb();
    };
    const auto resting = slice (2.0, 3.0), holding = slice (6.0, 7.0), after = slice (11.0, 12.0);
    check (resting < -100.0f, "drones: silent before a note (dB)", resting);
    check (holding > -40.0f, "drones: a held note swells up (held dB)", holding);
    check (after < -80.0f, "drones: silent again after the note (after dB)", after);

    // The sustain pedal holds a note after its key is lifted.
    const auto pedal = render (rest, 8.0, [] (amber::Engine& e, double t) {
        if (t < 0.01) { e.setSustain (true); e.noteOn (57); }
        if (t >= 1.0 && t < 1.01) e.noteOff (57);
    });
    check (pedal.rmsDb (6.0) > -40.0f, "drones: the sustain pedal holds a lifted note (dB)", pedal.rmsDb (6.0));

    // With Hold on, the drones stay on the last chord after it is let go, and a new note after that starts a new chord.
    auto latching = rest;
    latching.hold = true;
    std::array<int, amber::Engine::numSlots> shown {}, final {};
    auto finalHeld = false;
    const auto kept = render (latching, 10.0, [&] (amber::Engine& e, double t) {
        // The notes the drones play are set at the start of each block, so this reads the block before.
        if (t >= 9.9)
        {
            for (size_t i = 0; i < final.size(); ++i)
                final[i] = e.shownNotes[i].load();
            finalHeld = e.shownHeld.load();
        }
        if (t >= 1.0 && t < 1.01) { e.noteOn (57); e.noteOn (64); }
        if (t >= 3.0 && t < 3.01) { e.noteOff (57); e.noteOff (64); }
        if (t >= 6.0 && t < 6.01) { e.noteOn (60); e.noteOff (60); }
        // All Notes Off, as hosts send when their transport stops, keeps the chord.
        if (t >= 7.0 && t < 7.01) e.allNotesOff();
        if (t >= 5.0 && t < 5.01)
            for (size_t i = 0; i < shown.size(); ++i)
                shown[i] = e.shownNotes[i].load();
    });
    write (folder, "hold", kept);
    Render afterRelease;
    afterRelease.left.assign (kept.left.begin() + (long) (4.5 * rate), kept.left.begin() + (long) (5.5 * rate));
    afterRelease.right.assign (kept.right.begin() + (long) (4.5 * rate), kept.right.begin() + (long) (5.5 * rate));
    check (afterRelease.rmsDb() > -40.0f, "hold: the drones stay up after the notes end (dB)", afterRelease.rmsDb());
    check (shown[0] == 57 && shown[1] == 64 && shown[2] == -1, "hold: the drones stay on the released chord (first note)", (float) shown[0]);
    check (final[0] == 60 && final[1] == -1 && finalHeld, "hold: a new note starts a new chord, and stays (first note)", (float) final[0]);

    // With Hold on, keys let go while others stay down for a second leave the chord. Keys let go together keep it.
    const auto chordAfter = [&] (double partialRelease, double fullRelease) {
        std::array<int, amber::Engine::numSlots> notes {};
        render (latching, 6.0, [&] (amber::Engine& e, double t) {
            if (t < 0.01) for (const auto n : { 57, 64, 67 }) e.noteOn (n);
            if (t >= partialRelease && t < partialRelease + 0.01) e.noteOff (67);
            if (t >= fullRelease && t < fullRelease + 0.01) { e.noteOff (57); e.noteOff (64); }
            if (t >= 5.9)
                for (size_t i = 0; i < notes.size(); ++i)
                    notes[i] = e.shownNotes[i].load();
        });
        return notes;
    };
    const auto settled = chordAfter (1.0, 3.0);
    check (settled[0] == 57 && settled[1] == 64 && settled[2] == -1, "hold: a key let go for a second leaves the chord (notes)", (float) (settled[2] == -1 ? 2 : 3));
    const auto together = chordAfter (1.0, 1.5);
    check (together[0] == 57 && together[1] == 64 && together[2] == 67, "hold: keys let go together keep the whole chord (notes)", (float) (together[2] == 67 ? 3 : 2));

    // Every control at its loudest: echo feedback at the top, and +6 dB out. It must stay finite and bounded.
    amber::Params loud;
    loud.noiseLevel = loud.droneLevel = loud.harmonics = loud.hiss = loud.crackle = loud.wow = 1.0f;
    loud.found = loud.scrape = loud.steps = loud.melody = loud.glass = loud.size = loud.drift = 1.0f;
    loud.distance = 0.0f;
    loud.width = 2.0f;
    loud.echoFeedback = 0.95f;
    loud.echoMix = loud.reverbMix = 1.0f;
    loud.echoTime = 60.0f;
    loud.outputDb = 6.0f;
    loud.noiseTone = loud.droneTone = 18000.0f;
    const auto extreme = render (loud, 30.0, [] (amber::Engine& e, double t) {
        if (t < 0.01) for (const auto n : { 24, 31, 36, 108 }) e.noteOn (n);
    });
    write (folder, "extreme", extreme);
    check (extreme.finite(), "extreme: every sample is finite", 0.0f);
    check (extreme.peak() <= 1.0f, "extreme: peak at or under full scale", extreme.peak());

    // With every level at zero, Amber is silent.
    amber::Params silent;
    silent.noiseLevel = silent.droneLevel = silent.hiss = silent.crackle = silent.found = 0.0f;
    const auto quiet = render (silent, 3.0);
    check (quiet.rmsDb() < -120.0f, "silent: all levels at zero is silent (dB)", quiet.rmsDb());

    // Low and high cut: brown noise through a 1 kHz low cut, and white noise through a 500 Hz high cut, each lose
    // most of their level (against the white and brown renders above).
    auto lowCut = noiseOnly (1.0f);
    lowCut.lowCut = 1000.0f;
    auto highCut = noiseOnly (0.0f);
    highCut.highCut = 500.0f;
    const auto lowCutLoss = brown - render (lowCut, 5.0, holdA).rmsDb (1.0);
    const auto highCutLoss = white - render (highCut, 5.0, holdA).rmsDb (1.0);
    check (lowCutLoss > 6.0f, "cuts: a 1 kHz low cut thins brown noise (dB lost)", lowCutLoss);
    check (highCutLoss > 6.0f, "cuts: a 500 Hz high cut darkens white noise (dB lost)", highCutLoss);

    // With Hold off, everything fades once the notes end: silent before the first note, and again after it.
    auto bedOnly = noiseOnly (0.5f);
    bedOnly.hold = false;
    bedOnly.hiss = bedOnly.crackle = 0.5f;
    bedOnly.found = 1.0f;
    const auto bed = render (bedOnly, 6.0, [] (amber::Engine& e, double t) {
        if (t >= 1.0 && t < 1.0 + block / rate) e.noteOn (57);
        if (t >= 3.0 && t < 3.0 + block / rate) e.noteOff (57);
    });
    auto before = bed;
    before.left.resize ((size_t) rate);
    before.right.resize ((size_t) rate);
    check (before.rmsDb() < -120.0f, "bed: silent before a note (dB)", before.rmsDb());
    check (bed.rmsDb (4.0) < -100.0f, "bed: silent again after the note, with Hold off (dB)", bed.rmsDb (4.0));

    // Each found sound on its own, over a held Am7, is heard, and stays finite and under full scale.
    const auto am7 = [] (amber::Engine& e, double t) {
        if (t < 0.001) for (const auto n : { 57, 60, 64, 67 }) e.noteOn (n);
    };
    const auto foundOnly = [] (float amber::Params::*sound) {
        amber::Params p;
        p.noiseLevel = p.droneLevel = p.hiss = p.crackle = p.scrape = p.steps = p.melody = p.glass = 0.0f;
        p.found = 1.0f;
        p.distance = 0.3f;
        p.*sound = 1.0f;
        return p;
    };
    const std::pair<const char*, float amber::Params::*> sounds[] = {
        { "scrape", &amber::Params::scrape }, { "steps", &amber::Params::steps }, { "melody", &amber::Params::melody }, { "glass", &amber::Params::glass }
    };
    for (const auto& [name, sound] : sounds)
    {
        const auto r = render (foundOnly (sound), 40.0, am7);
        write (folder, (juce::String ("found-") + name).toRawUTF8(), r);
        const auto label = juce::String ("found: ") + name + " alone is heard, and bounded (dB)";
        check (r.finite() && r.peak() <= 1.0f && r.rmsDb() > -60.0f, label.toRawUTF8(), r.rmsDb());
    }

    // The melody plays only the chord's notes, so with no chord yet it waits.
    const auto noChord = render (foundOnly (&amber::Params::melody), 20.0);
    check (noChord.rmsDb() < -120.0f, "found: the melody waits for a chord (dB)", noChord.rmsDb());

    // Reverb: a bigger room rings longer. Hold off, a note for 2 s, then the level 4 s after it ends.
    const auto tail = [&] (float size) {
        auto p = dronesOnly();
        p.hold = false;
        p.reverbMix = 1.0f;
        p.size = size;
        return render (p, 8.0, [] (amber::Engine& e, double t) {
            if (t < 0.001) e.noteOn (57);
            if (t >= 2.0 && t < 2.0 + block / rate) e.noteOff (57);
        }).rmsDb (6.5);
    };
    const auto smallTail = tail (0.0f), bigTail = tail (1.0f);
    check (bigTail > smallTail + 10.0f, "reverb: a big room rings longer than a small one (dB more)", bigTail - smallTail);

    // Width at 0 is mono: both channels the same.
    auto mono = dronesOnly();
    mono.width = 0.0f;
    mono.reverbMix = mono.echoMix = 0.5f;
    mono.detune = 20.0f;
    const auto monoRender = render (mono, 6.0, am7);
    auto difference = 0.0f;
    for (size_t i = 0; i < monoRender.left.size(); ++i)
        difference = std::max (difference, std::abs (monoRender.left[i] - monoRender.right[i]));
    check (difference < 1.0e-5f, "width: 0 is mono (largest difference)", difference);

    // Lo-fi on its own, to listen to.
    amber::Params lofi;
    lofi.noiseLevel = lofi.droneLevel = 0.0f;
    lofi.hiss = 0.6f;
    lofi.crackle = 0.6f;
    write (folder, "lofi", render (lofi, 8.0, holdA));

    std::printf (failures == 0 ? "\nAll checks passed.\n" : "\n%d checks failed.\n", failures);
    return failures == 0 ? 0 : 1;
}
