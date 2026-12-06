// Amber: the plugin around Engine.h. It owns the parameters, turns MIDI into held notes, and serves the web UI.
// The UI and the plugin talk with events: the editor sends each parameter's value and text, and the UI sends
// gestures back. Host automation and the UI both go through the parameters, so they stay in step.
// The settings panel (MIDI inputs, Bluetooth MIDI and the audio output) and Keys work like Chord Name's.
#include <juce_audio_utils/juce_audio_utils.h>
#include <juce_gui_extra/juce_gui_extra.h>
#include <juce_audio_plugin_client/Standalone/juce_StandaloneFilterWindow.h>
#include <BinaryData.h>

#include "Engine.h"

#if JUCE_MAC
 #include <CoreMIDI/CoreMIDI.h>

// Defined in WebViewMac.mm.
void makeWebViewTransparent (juce::Component& browser);
#endif

#include <functional>
#include <optional>
#include <memory>
#include <vector>

// Opens the UI's settings panel. The editor sets it while it is open. The macOS app (StandaloneApp.cpp) calls it
// from Settings… in the app menu.
std::function<void()> openSettingsPanel;

namespace
{
using Layout = juce::AudioProcessorValueTreeState::ParameterLayout;

// The number in typed text, such as "-6", "1.2k" or "250 ms", and the text after it in lower case, or nothing
// without a number. A k after the number multiplies it by 1000.
struct Typed
{
    float number;
    juce::String unit;
};

std::optional<Typed> readTyped (const juce::String& text)
{
    // A typographic minus, as the UI might paste, reads as a hyphen.
    const auto trimmed = text.trim().toLowerCase().replace (juce::CharPointer_UTF8 ("\xe2\x88\x92"), "-");
    const auto digits = trimmed.initialSectionContainingOnly ("+-.0123456789");

    if (! digits.containsAnyOf ("0123456789"))
        return std::nullopt;

    auto unit = trimmed.substring (digits.length()).trim();
    auto number = digits.getFloatValue();

    if (unit.startsWith ("k"))
    {
        number *= 1000.0f;
        unit = unit.substring (1).trim();
    }

    return Typed { number, unit };
}

// The notes played with Keys, as bits in two words. The editor writes them and the audio thread reads them,
// without locks.
class HeldNotes
{
public:
    void set (const juce::var& notes)
    {
        std::array<uint64_t, 2> bits {};

        if (const auto* array = notes.getArray())
            for (const auto& note : *array)
                if (const auto n = (int) note; n >= 0 && n < 128)
                    bits[(size_t) (n / 64)] |= uint64_t { 1 } << (n % 64);

        words[0].store (bits[0], std::memory_order_relaxed);
        words[1].store (bits[1], std::memory_order_relaxed);
    }

    std::array<uint64_t, 2> read() const
    {
        return { words[0].load (std::memory_order_relaxed), words[1].load (std::memory_order_relaxed) };
    }

private:
    std::array<std::atomic<uint64_t>, 2> words {};
};

// The UI's own settings (Keys and its octave), as JSON. The UI writes them and the plugin saves them with its
// state. Hosts can save state from any thread, so they are behind a lock.
class Settings
{
public:
    juce::String get() const
    {
        const juce::ScopedLock lock (mutex);
        return json;
    }

    void set (const juce::String& value)
    {
        const juce::ScopedLock lock (mutex);
        json = value;
    }

private:
    juce::CriticalSection mutex;
    juce::String json;
};

Layout createLayout()
{
    using Float = juce::AudioParameterFloat;
    using Attributes = juce::AudioParameterFloatAttributes;
    // Typed text becomes a value through `parse`, in the parameter's own units. The editor drops text without a
    // number before it gets here (see "text" in AmberEditor). A host could still send some, which reads as 0, so
    // the value stays a number.
    const auto typed = [] (std::function<float (Typed)> parse) {
        return [parse] (const juce::String& text) {
            const auto read = readTyped (text);
            return read ? parse (*read) : 0.0f;
        };
    };
    const auto percent = Attributes()
                             .withStringFromValueFunction ([] (float v, int) { return juce::String (juce::roundToInt (v * 100.0f)) + "%"; })
                             .withValueFromStringFunction (typed ([] (Typed t) { return t.number / 100.0f; }));
    const auto hz = Attributes()
                        .withStringFromValueFunction ([] (float v, int) {
                            return v >= 1000.0f ? juce::String (v / 1000.0f, 1) + " kHz" : juce::String (juce::roundToInt (v)) + " Hz";
                        })
                        // "6 kHz" reads as 6000 through the k; "6" stays 6 Hz, which the range raises to its lowest.
                        .withValueFromStringFunction (typed ([] (Typed t) { return t.number; }));
    const auto ms = Attributes()
                        .withStringFromValueFunction ([] (float v, int) { return juce::String (juce::roundToInt (v)) + " ms"; })
                        .withValueFromStringFunction (typed ([] (Typed t) { return t.unit.startsWith ("s") ? t.number * 1000.0f : t.number; }));
    const auto seconds = Attributes()
                             .withStringFromValueFunction ([] (float v, int) { return juce::String (v, v < 10.0f ? 1 : 0) + " s"; })
                             .withValueFromStringFunction (typed ([] (Typed t) { return t.unit.startsWith ("ms") ? t.number / 1000.0f : t.number; }));
    const auto plain = typed ([] (Typed t) { return t.number; });
    const auto cents = Attributes().withStringFromValueFunction ([] (float v, int) { return juce::String (v, 1) + " ct"; }).withValueFromStringFunction (plain);
    const auto db = Attributes().withStringFromValueFunction ([] (float v, int) { return juce::String (v, 1) + " dB"; }).withValueFromStringFunction (plain);
    const auto color = Attributes()
                           // A name, or a number from 0 (white) to 100 (brown).
                           .withValueFromStringFunction ([] (const juce::String& text) {
                               const auto lower = text.toLowerCase();
                               if (const auto read = readTyped (text))
                                   return read->number / 100.0f;
                               return lower.contains ("brown") ? 1.0f : lower.contains ("pink") ? 0.5f : lower.contains ("white") ? 0.0f : 0.5f;
                           })
                           .withStringFromValueFunction ([] (float v, int) {
        // juce::String reads a plain char* as ASCII, so text with an en dash must say it is UTF-8.
        return v < 0.17f ? juce::String ("White")
             : v < 0.34f ? juce::String (juce::CharPointer_UTF8 ("White\xe2\x80\x93" "pink"))
             : v < 0.67f ? juce::String ("Pink")
             : v < 0.84f ? juce::String (juce::CharPointer_UTF8 ("Pink\xe2\x80\x93" "brown"))
                         : juce::String ("Brown");
    });

    // A skewed range, so the middle of the slider sits at `centre`.
    const auto skewed = [] (float low, float high, float centre) {
        juce::NormalisableRange<float> range { low, high };
        range.setSkewForCentre (centre);
        return range;
    };

    // Live shows a plug-in's parameters in this order, and Push puts them on its encoders in banks of 8. So the
    // order is laid out as four banks, 30 parameters with Live's Program making 31: Live only sets up banks on
    // its own for plug-ins with fewer than 32. Bank 1, the mix: each layer's level, and the output.
    Layout layout;
    const auto level = [&] (const char* id, const char* name, float initial) {
        return std::make_unique<Float> (juce::ParameterID { id, 1 }, name, juce::NormalisableRange<float> { 0.0f, 1.0f }, initial, percent);
    };
    juce::StringArray syncChoices { "Off" };
    for (const auto* name : { "1/16", "1/16 D", "1/8 T", "1/8", "1/8 D", "1/4 T", "1/4", "1/4 D", "1/2" })
        syncChoices.add (name);
    layout.add (level ("droneLevel", "Drones", 0.6f),
                level ("noiseLevel", "Noise", 0.25f),
                level ("hiss", "Hiss", 0.35f),
                level ("crackle", "Crackle", 0.1f),
                level ("found", "Found", 0.5f),
                level ("echoMix", "Echo", 0.35f),
                level ("reverbMix", "Reverb", 0.3f),
                std::make_unique<Float> (juce::ParameterID { "output", 1 }, "Output", juce::NormalisableRange<float> { -36.0f, 6.0f }, 0.0f, db),
                // Bank 2, the sound: how the drones move and sound, then the noise's tone and color.
                std::make_unique<juce::AudioParameterBool> (juce::ParameterID { "hold", 1 }, "Hold", true),
                std::make_unique<Float> (juce::ParameterID { "swell", 1 }, "Swell", skewed (0.1f, 20.0f, 3.0f), 5.0f, seconds),
                std::make_unique<Float> (juce::ParameterID { "glide", 1 }, "Glide", skewed (0.0f, 10.0f, 1.0f), 1.5f, seconds),
                level ("harmonics", "Harmonics", 0.25f),
                std::make_unique<Float> (juce::ParameterID { "detune", 1 }, "Detune", juce::NormalisableRange<float> { 0.0f, 25.0f }, 9.0f, cents),
                std::make_unique<Float> (juce::ParameterID { "droneTone", 1 }, "Drone tone", skewed (150.0f, 8000.0f, 1200.0f), 900.0f, hz),
                std::make_unique<Float> (juce::ParameterID { "noiseTone", 1 }, "Noise tone", skewed (200.0f, 18000.0f, 2500.0f), 3000.0f, hz),
                std::make_unique<Float> (juce::ParameterID { "noiseColor", 1 }, "Color", juce::NormalisableRange<float> { 0.0f, 1.0f }, 0.75f, color),
                // Bank 3, the found sounds (Source/Found.h), and what moves: Distance, Drift, Wow and Width.
                level ("scrape", "Scrape", 0.15f),
                level ("steps", "Steps", 0.0f),
                level ("melody", "Melody", 0.25f),
                level ("glass", "Glass", 0.15f),
                level ("distance", "Distance", 0.5f),
                level ("drift", "Drift", 0.3f),
                level ("wow", "Wow", 0.55f),
                std::make_unique<Float> (juce::ParameterID { "width", 1 }, "Width", juce::NormalisableRange<float> { 0.0f, 2.0f }, 1.0f, percent),
                // Bank 4, the space: the echo, the reverb's room, and the low and high cut for fitting Amber into
                // a mix. Live adds Program after them.
                std::make_unique<Float> (juce::ParameterID { "echoTime", 1 }, "Echo time", skewed (60.0f, 1200.0f, 350.0f), 520.0f, ms),
                std::make_unique<juce::AudioParameterChoice> (juce::ParameterID { "echoSync", 1 }, "Sync", syncChoices, 0),
                std::make_unique<Float> (juce::ParameterID { "echoFeedback", 1 }, "Feedback", juce::NormalisableRange<float> { 0.0f, 0.95f }, 0.5f, percent),
                level ("size", "Size", 0.5f),
                std::make_unique<Float> (juce::ParameterID { "lowCut", 1 }, "Low cut", skewed (20.0f, 2000.0f, 150.0f), 20.0f, hz),
                std::make_unique<Float> (juce::ParameterID { "highCut", 1 }, "High cut", skewed (500.0f, 20000.0f, 5000.0f), 20000.0f, hz));
    return layout;
}

// The presets: every parameter but Hold, which is about playing, not the sound. Values are in each parameter's
// own units (Sync's is its choice's index), in the order of presetIds. The first is the parameters' defaults.
constexpr std::array<const char*, 29> presetIds { "droneLevel", "noiseLevel", "hiss", "crackle", "found", "echoMix", "reverbMix", "output",
                                                  "swell", "glide", "harmonics", "detune", "droneTone", "noiseTone", "noiseColor", "scrape",
                                                  "steps", "melody", "glass", "distance", "drift", "wow", "width", "echoTime",
                                                  "echoSync", "echoFeedback", "size", "lowCut", "highCut" };

struct Preset
{
    const char* name;
    std::array<float, presetIds.size()> values;
};

// clang-format off
constexpr std::array<Preset, 13> presets { {
    // In presetIds' order: the mix; the sound; found, distance, drift, wow, width; echo, sync, feedback, size, cuts.
    { "Amber",         { 0.6f, 0.25f, 0.35f, 0.1f, 0.5f, 0.35f, 0.3f, 0.0f, 5.0f, 1.5f, 0.25f, 9.0f, 900, 3000, 0.75f, 0.15f, 0.0f, 0.25f, 0.15f, 0.5f, 0.3f, 0.55f, 1.0f, 520, 0.0f, 0.5f, 0.5f, 20, 20000 } },
    { "Static",        { 0.3f, 0.7f, 0.1f, 0.45f, 0.3f, 0.15f, 0.45f, -1.0f, 6.0f, 2.0f, 0.2f, 5.0f, 700, 9000, 0.35f, 0.1f, 0.0f, 0.0f, 0.2f, 0.3f, 0.2f, 0.1f, 1.2f, 300, 0.0f, 0.35f, 0.4f, 40, 20000 } },
    { "Next Room",     { 0.45f, 0.2f, 0.25f, 0.15f, 0.85f, 0.25f, 0.35f, 0.0f, 5.0f, 1.5f, 0.25f, 9.0f, 900, 3000, 0.75f, 0.0f, 0.2f, 0.85f, 0.1f, 0.7f, 0.3f, 0.55f, 1.0f, 520, 0.0f, 0.5f, 0.55f, 20, 20000 } },
    { "Echo Chamber",  { 0.45f, 0.15f, 0.15f, 0.05f, 0.85f, 0.3f, 0.5f, 0.0f, 5.0f, 1.5f, 0.25f, 9.0f, 900, 3000, 0.75f, 0.1f, 0.9f, 0.1f, 0.1f, 0.55f, 0.3f, 0.55f, 1.0f, 520, 7.0f, 0.45f, 0.85f, 20, 20000 } },
    { "Bowed Metal",   { 0.5f, 0.1f, 0.1f, 0.0f, 0.8f, 0.35f, 0.45f, 0.0f, 5.0f, 1.5f, 0.6f, 9.0f, 2200, 3000, 0.75f, 0.9f, 0.0f, 0.0f, 0.35f, 0.35f, 0.3f, 0.2f, 1.0f, 520, 0.0f, 0.5f, 0.7f, 20, 20000 } },
    { "Brown Study",   { 0.55f, 0.6f, 0.0f, 0.05f, 0.4f, 0.2f, 0.5f, 0.0f, 8.0f, 3.0f, 0.15f, 6.0f, 450, 1200, 1.0f, 0.0f, 0.25f, 0.15f, 0.0f, 0.7f, 0.25f, 0.2f, 0.9f, 700, 0.0f, 0.45f, 0.6f, 20, 20000 } },
    { "Shimmer",       { 0.6f, 0.15f, 0.05f, 0.0f, 0.5f, 0.45f, 0.7f, -2.0f, 3.0f, 0.8f, 0.85f, 12.0f, 5000, 10000, 0.3f, 0.1f, 0.0f, 0.2f, 0.45f, 0.4f, 0.4f, 0.15f, 1.4f, 380, 0.0f, 0.7f, 0.75f, 120, 20000 } },
    { "Old Radio",     { 0.45f, 0.35f, 0.6f, 0.6f, 0.4f, 0.1f, 0.15f, 3.0f, 2.0f, 0.5f, 0.5f, 4.0f, 2500, 4000, 0.2f, 0.0f, 0.0f, 0.35f, 0.0f, 0.8f, 0.2f, 0.4f, 0.4f, 180, 0.0f, 0.25f, 0.3f, 300, 4000 } },
    { "Cathedral",     { 0.6f, 0.1f, 0.05f, 0.0f, 0.5f, 0.25f, 0.9f, -3.0f, 10.0f, 4.0f, 0.45f, 3.0f, 1800, 5000, 0.6f, 0.2f, 0.3f, 0.1f, 0.1f, 0.75f, 0.3f, 0.05f, 1.2f, 900, 0.0f, 0.6f, 0.95f, 20, 20000 } },
    { "Slow Tide",     { 0.6f, 0.3f, 0.2f, 0.15f, 0.4f, 0.4f, 0.4f, 0.0f, 15.0f, 6.0f, 0.3f, 8.0f, 1200, 5000, 0.55f, 0.2f, 0.0f, 0.1f, 0.2f, 0.6f, 0.5f, 0.3f, 1.3f, 640, 0.0f, 0.6f, 0.7f, 20, 20000 } },
    { "Seasick",       { 0.55f, 0.3f, 0.25f, 0.2f, 0.4f, 0.4f, 0.35f, 0.0f, 4.0f, 2.5f, 0.4f, 20, 1600, 6000, 0.5f, 0.25f, 0.0f, 0.3f, 0.1f, 0.5f, 0.8f, 0.9f, 1.1f, 450, 0.0f, 0.65f, 0.5f, 20, 20000 } },
    { "Pure Tones",    { 0.55f, 0.0f, 0.0f, 0.0f, 0.0f, 0.15f, 0.3f, 0.0f, 2.0f, 0.3f, 0.0f, 0.0f, 8000, 6000, 0.5f, 0.0f, 0.0f, 0.0f, 0.0f, 0.5f, 0.0f, 0.0f, 1.0f, 420, 0.0f, 0.3f, 0.4f, 20, 20000 } },
    { "Only Noise",    { 0.0f, 0.6f, 0.2f, 0.25f, 0.5f, 0.2f, 0.4f, 0.0f, 4.0f, 1.2f, 0.35f, 7.0f, 1400, 4500, 0.65f, 0.3f, 0.3f, 0.0f, 0.2f, 0.5f, 0.3f, 0.2f, 1.0f, 420, 0.0f, 0.45f, 0.5f, 20, 20000 } },
} };
// clang-format on

// Applies presets to the parameters, and tells whether they still match the last one applied.
class Presets
{
public:
    explicit Presets (juce::AudioProcessor& processor)
    {
        for (size_t i = 0; i < presetIds.size(); ++i)
            for (auto* p : processor.getParameters())
                if (auto* ranged = dynamic_cast<juce::RangedAudioParameter*> (p); ranged != nullptr && ranged->getParameterID() == presetIds[i])
                    params[i] = ranged;
    }

    // From the message thread: the UI's menu or the host's program list. One gesture per parameter.
    void apply (int index)
    {
        if (index < 0 || index >= (int) presets.size())
            return;

        current = index;

        for (size_t i = 0; i < params.size(); ++i)
        {
            auto* p = params[i];
            p->beginChangeGesture();
            p->setValueNotifyingHost (p->convertTo0to1 (presets[(size_t) index].values[i]));
            p->endChangeGesture();
        }
    }

    bool edited() const
    {
        for (size_t i = 0; i < params.size(); ++i)
            if (std::abs (params[i]->getValue() - params[i]->convertTo0to1 (presets[(size_t) current].values[i])) > 0.002f)
                return true;

        return false;
    }

    // The last preset applied, saved with the state. Restoring it doesn't apply it, so a host that restores its
    // program after the state doesn't undo edits made to the preset.
    std::atomic<int> current { 0 };

private:
    std::array<juce::RangedAudioParameter*, presetIds.size()> params {};
};

class AmberEditor final : public juce::AudioProcessorEditor, private juce::Timer
{
public:
    AmberEditor (juce::AudioProcessor& owner, const amber::Engine& sound, HeldNotes& keyNotes, Settings& uiSettings, Presets& soundPresets,
                 std::atomic<double>& appTempo)
        : AudioProcessorEditor (owner), engine (sound), keys (keyNotes), settings (uiSettings), presetState (soundPresets), standaloneTempo (appTempo)
    {
        for (auto* p : owner.getParameters())
            if (auto* ranged = dynamic_cast<juce::RangedAudioParameter*> (p))
                params.push_back ({ ranged, -1.0f });

        addAndMakeVisible (web);
       #if JUCE_MAC
        // WebKit draws white until the page loads. Transparent, it shows the editor's background instead.
        makeWebViewTransparent (web);
       #endif
        web.goToURL (juce::WebBrowserComponent::getResourceProviderRoot());
        setSize (640, 700);
        startTimerHz (30);
        openSettingsPanel = [this] { web.emitEventIfBrowserIsVisible ("openSettings", {}); };
    }

    ~AmberEditor() override
    {
        openSettingsPanel = nullptr;
        // Notes held on the computer keyboard stop when the window closes.
        keys.set ({});
    }

    void resized() override { web.setBounds (getLocalBounds()); }

    // The page's background (ui/index.html), shown until the page draws.
    void paint (juce::Graphics& g) override { g.fillAll (juce::Colour (0xff15171b)); }

private:
    struct Sent
    {
        juce::RangedAudioParameter* param;
        float value;
    };

    static std::optional<juce::WebBrowserComponent::Resource> getResource (const juce::String& url)
    {
        if (url != "/" && url != "/index.html")
            return std::nullopt;

        const auto* begin = reinterpret_cast<const std::byte*> (BinaryData::index_html);
        return juce::WebBrowserComponent::Resource { { begin, begin + BinaryData::index_htmlSize }, "text/html" };
    }

    juce::RangedAudioParameter* find (const juce::var& id) const
    {
        for (const auto& p : params)
            if (p.param->getParameterID() == id.toString())
                return p.param;

        return nullptr;
    }

    // { id, name, value, text, default, steps }. Values are 0 to 1, as hosts see them.
    static juce::var describe (juce::RangedAudioParameter& p)
    {
        auto item = std::make_unique<juce::DynamicObject>();
        item->setProperty ("id", p.getParameterID());
        item->setProperty ("name", p.getName (64));
        item->setProperty ("value", p.getValue());
        item->setProperty ("text", p.getCurrentValueAsText());
        item->setProperty ("default", p.getDefaultValue());
        item->setProperty ("steps", p.getNumSteps());
        return juce::var (item.release());
    }

    // Sends each parameter that changed, from the UI or from the host, and the drone notes when they change.
    // Everything is sent again after the page says it is ready, because it can load after the first sends.
    // In the standalone app it also sends the devices for the settings panel, once a second and after a change.
    void timerCallback() override
    {
        // Keys held down when the app goes to the background never send their key-up to the page.
        if (const auto front = juce::Process::isForegroundProcess(); front != wasFront)
        {
            wasFront = front;

            if (! front)
                web.emitEventIfBrowserIsVisible ("background", {});
        }

        juce::Array<juce::var> changed;

        for (auto& p : params)
        {
            const auto value = p.param->getValue();

            if (juce::exactlyEqual (value, p.value))
                continue;

            p.value = value;
            changed.add (describe (*p.param));
        }

        if (! changed.isEmpty())
            web.emitEventIfBrowserIsVisible ("params", changed);

        // { index, edited }: the preset the menu shows, and whether the sound has changed since.
        if (const auto preset = std::pair { presetState.current.load(), presetState.edited() }; preset != sentPreset)
        {
            sentPreset = preset;
            auto payload = std::make_unique<juce::DynamicObject>();
            payload->setProperty ("index", preset.first);
            payload->setProperty ("edited", preset.second);
            web.emitEventIfBrowserIsVisible ("preset", juce::var (payload.release()));
        }

        // The tempo in use, from the host or the standalone app's setting, for Sync's echo time.
        if (const auto bpm = engine.shownBpm.load (std::memory_order_relaxed); ! juce::exactlyEqual (bpm, sentBpm))
        {
            sentBpm = bpm;
            web.emitEventIfBrowserIsVisible ("tempo", bpm);
        }

        if (++ticksSinceDevices >= 30)
            sendDevices();

        std::array<int, amber::Engine::numSlots> notes {};
        for (size_t i = 0; i < notes.size(); ++i)
            notes[i] = engine.shownNotes[i].load (std::memory_order_relaxed);
        const auto held = engine.shownHeld.load (std::memory_order_relaxed);

        if (notes == sentNotes && held == sentHeld)
            return;

        sentNotes = notes;
        sentHeld = held;
        // MIDI note numbers. The UI names them, and the chord, with the same code as Chord Name.
        juce::Array<juce::var> playing;
        for (const auto note : notes)
            if (note >= 0)
                playing.add (note);

        auto payload = std::make_unique<juce::DynamicObject>();
        payload->setProperty ("notes", playing);
        payload->setProperty ("held", held);
        web.emitEventIfBrowserIsVisible ("drones", juce::var (payload.release()));
    }

    void resend()
    {
        for (auto& p : params)
            p.value = -1.0f;

        sentNotes.fill (-2);
        sentPreset = { -1, false };
        sentBpm = -1.0f;
        ticksSinceDevices = 30;
    }

    // A value typed into the UI, such as "1.2k" or "250 ms", read in the parameter's units. Text without a number
    // (or, for Color, without a color's name) changes nothing. Either way the UI gets the parameter back, so it
    // shows the value as the plugin writes it.
    void setFromText (const juce::var& id, const juce::String& text)
    {
        for (auto& p : params)
        {
            if (p.param->getParameterID() != id.toString())
                continue;

            p.value = -1.0f;
            const auto lower = text.toLowerCase();
            const auto named = p.param->getParameterID() == "noiseColor" && (lower.contains ("white") || lower.contains ("pink") || lower.contains ("brown"));

            if (! readTyped (text) && ! named)
                return;

            p.param->beginChangeGesture();
            p.param->setValueNotifyingHost (juce::jlimit (0.0f, 1.0f, p.param->getValueForText (text)));
            p.param->endChangeGesture();
            return;
        }
    }

    // The presets' names, for the UI's menu.
    static juce::var presetNames()
    {
        juce::Array<juce::var> names;
        for (const auto& preset : presets)
            names.add (juce::String (preset.name));
        return names;
    }

    // { inputs, bluetooth, output }, only in the standalone app. In a DAW, the DAW chooses the MIDI and audio.
    void sendDevices()
    {
        ticksSinceDevices = 0;
        auto* holder = juce::StandalonePluginHolder::getInstance();

        if (holder == nullptr)
            return;

        auto payload = std::make_unique<juce::DynamicObject>();
        payload->setProperty ("inputs", midiInputs (*holder));
        payload->setProperty ("bluetooth", bluetoothState());
        payload->setProperty ("output", audioOutputs (*holder));
        web.emitEventIfBrowserIsVisible ("devices", juce::var (payload.release()));
    }

    // The MIDI inputs: [{ id, name, on }].
    static juce::Array<juce::var> midiInputs (juce::StandalonePluginHolder& holder)
    {
        juce::Array<juce::var> inputs;

        for (const auto& input : juce::MidiInput::getAvailableDevices())
        {
            auto item = std::make_unique<juce::DynamicObject>();
            item->setProperty ("id", input.identifier);
            item->setProperty ("name", input.name);
            item->setProperty ("on", holder.deviceManager.isMidiInputDeviceEnabled (input.identifier));
            inputs.add (juce::var (item.release()));
        }

        return inputs;
    }

    // The audio outputs of the current device type (Core Audio on macOS): { devices, current }.
    static juce::var audioOutputs (juce::StandalonePluginHolder& holder)
    {
        auto result = std::make_unique<juce::DynamicObject>();
        juce::Array<juce::var> devices;

        if (auto* type = holder.deviceManager.getCurrentDeviceTypeObject())
            for (const auto& name : type->getDeviceNames (false))
                devices.add (name);

        result->setProperty ("devices", devices);
        result->setProperty ("current", holder.deviceManager.getAudioDeviceSetup().outputDeviceName);
        return juce::var (result.release());
    }

    static void setOutput (const juce::String& name)
    {
        auto* holder = juce::StandalonePluginHolder::getInstance();

        if (holder == nullptr)
            return;

        auto setup = holder->deviceManager.getAudioDeviceSetup();
        setup.outputDeviceName = name;
        setup.useDefaultOutputChannels = true;
        holder->deviceManager.setAudioDeviceSetup (setup, true);
        holder->saveAudioDeviceState();
    }

    static void setInputEnabled (const juce::String& identifier, bool on)
    {
        if (auto* holder = juce::StandalonePluginHolder::getInstance())
            holder->deviceManager.setMidiInputDeviceEnabled (identifier, on);
    }

    // The Bluetooth MIDI devices that CoreMIDI knows, for the Settings panel: { devices: [{ id, name, connected }],
    // canDisconnect }, or nothing outside macOS. The same as Chord Name's; see its Source/ChordName.cpp for why
    // pairing opens Apple's window and what "BLE MIDI Device UUID" is.
    static juce::var bluetoothState()
    {
       #if JUCE_MAC
        juce::Array<juce::var> devices;

        for (ItemCount i = 0; i < MIDIGetNumberOfDevices(); ++i)
        {
            const auto device = MIDIGetDevice (i);
            CFStringRef uuid = nullptr, name = nullptr;
            SInt32 offline = 1;

            if (MIDIObjectGetStringProperty (device, CFSTR ("BLE MIDI Device UUID"), &uuid) != noErr || uuid == nullptr)
                continue;

            MIDIObjectGetStringProperty (device, kMIDIPropertyName, &name);
            MIDIObjectGetIntegerProperty (device, kMIDIPropertyOffline, &offline);

            auto item = std::make_unique<juce::DynamicObject>();
            item->setProperty ("id", juce::String::fromCFString (uuid));
            item->setProperty ("name", name != nullptr ? juce::String::fromCFString (name) : juce::String ("Bluetooth MIDI device"));
            item->setProperty ("connected", offline == 0);
            devices.add (juce::var (item.release()));

            CFRelease (uuid);

            if (name != nullptr)
                CFRelease (name);
        }

        auto result = std::make_unique<juce::DynamicObject>();
        result->setProperty ("devices", devices);
        // MIDIBluetoothDriverDisconnect is new in macOS 13. On macOS 12 the list shows no Disconnect button.
        auto canDisconnect = false;

        if (__builtin_available (macOS 13.0, *))
            canDisconnect = true;

        result->setProperty ("canDisconnect", canDisconnect);
        return juce::var (result.release());
       #else
        return {};
       #endif
    }

    static void disconnectBluetooth ([[maybe_unused]] const juce::String& uuid)
    {
       #if JUCE_MAC
        if (__builtin_available (macOS 13.0, *))
        {
            const auto text = uuid.toCFString();
            MIDIBluetoothDriverDisconnect (text);
            CFRelease (text);
        }
       #endif
    }

    const amber::Engine& engine;
    HeldNotes& keys;
    Settings& settings;
    Presets& presetState;
    std::atomic<double>& standaloneTempo;
    float sentBpm = -1.0f;
    std::vector<Sent> params;
    std::pair<int, bool> sentPreset { -1, false };
    std::array<int, amber::Engine::numSlots> sentNotes { -2, -2, -2, -2 };
    bool sentHeld = false;
    bool wasFront = true;
    int ticksSinceDevices = 30;

    // The UI gets the saved settings, and whether this is the standalone app, as initialisation data. It sends:
    // - "ready" when it loads, and "begin", "set" ({ id, value }) and "end" to change a parameter
    // - "text" ({ id, text }) with a value typed for a parameter, and "preset" with the index of a preset to apply
    // - "tempo" with the standalone app's tempo, which hosts' tempo replaces
    // - "settings" when Keys or its octave changes, and "keys" with the notes held on the computer keyboard
    // - "input" ({ id, on }), "output" (a device name), "bluetoothPair", and "bluetoothDisconnect" (a device id)
    juce::WebBrowserComponent web { juce::WebBrowserComponent::Options {}
                                        .withNativeIntegrationEnabled()
                                        .withKeepPageLoadedWhenBrowserIsHidden()
                                        .withInitialisationData ("settings", settings.get())
                                        .withInitialisationData ("standalone", juce::StandalonePluginHolder::getInstance() != nullptr)
                                        .withInitialisationData ("presets", presetNames())
                                        .withEventListener ("ready", [this] (const juce::var&) { resend(); })
                                        .withEventListener ("begin", [this] (const juce::var& id) {
                                            if (auto* p = find (id))
                                                p->beginChangeGesture();
                                        })
                                        .withEventListener ("set", [this] (const juce::var& value) {
                                            if (auto* p = find (value["id"]))
                                                p->setValueNotifyingHost (juce::jlimit (0.0f, 1.0f, (float) value["value"]));
                                        })
                                        .withEventListener ("end", [this] (const juce::var& id) {
                                            if (auto* p = find (id))
                                                p->endChangeGesture();
                                        })
                                        .withEventListener ("text", [this] (const juce::var& value) { setFromText (value["id"], value["text"].toString()); })
                                        .withEventListener ("preset", [this] (const juce::var& index) { presetState.apply ((int) index); })
                                        .withEventListener ("tempo", [this] (const juce::var& bpm) { standaloneTempo = juce::jlimit (20.0, 400.0, (double) bpm); })
                                        .withEventListener ("settings", [this] (const juce::var& value) { settings.set (juce::JSON::toString (value, true)); })
                                        .withEventListener ("keys", [this] (const juce::var& notes) { keys.set (notes); })
                                        .withEventListener ("input", [this] (const juce::var& value) {
                                            setInputEnabled (value["id"].toString(), (bool) value["on"]);
                                            ticksSinceDevices = 30;
                                        })
                                        .withEventListener ("output", [this] (const juce::var& name) {
                                            setOutput (name.toString());
                                            ticksSinceDevices = 30;
                                        })
                                        .withEventListener ("bluetoothPair", [] (const juce::var&) { juce::BluetoothMidiDevicePairingDialogue::open(); })
                                        .withEventListener ("bluetoothDisconnect", [this] (const juce::var& value) {
                                            disconnectBluetooth (value.toString());
                                            ticksSinceDevices = 30;
                                        })
                                        .withResourceProvider ([] (const auto& url) { return getResource (url); }) };
};

class AmberProcessor final : public juce::AudioProcessor
{
public:
    AmberProcessor()
        : AudioProcessor (BusesProperties().withOutput ("Output", juce::AudioChannelSet::stereo(), true))
    {
        // Each Amber drifts and plays its found sounds differently.
        engine.seed ((uint32_t) juce::Random::getSystemRandom().nextInt());
    }

    void prepareToPlay (double sampleRate, int samplesPerBlock) override
    {
        engine.prepare (sampleRate);
        right.resize ((size_t) samplesPerBlock);
    }
    void releaseResources() override {}

    bool isBusesLayoutSupported (const BusesLayout& layouts) const override
    {
        const auto& out = layouts.getMainOutputChannelSet();
        return out == juce::AudioChannelSet::mono() || out == juce::AudioChannelSet::stereo();
    }

    void processBlock (juce::AudioBuffer<float>& buffer, juce::MidiBuffer& midi) override
    {
        juce::ScopedNoDenormals noDenormals;

        // Notes played with Keys: the bits that changed since the last block.
        const auto typed = keys.read();
        for (int note = 0; note < 128; ++note)
        {
            const auto bit = uint64_t { 1 } << (note % 64);
            const auto now = (typed[(size_t) (note / 64)] & bit) != 0;

            if (now != ((typedBefore[(size_t) (note / 64)] & bit) != 0))
                now ? engine.noteOn (note) : engine.noteOff (note);
        }
        typedBefore = typed;

        for (const auto metadata : midi)
        {
            const auto message = metadata.getMessage();

            if (message.isNoteOn())
                engine.noteOn (message.getNoteNumber());
            else if (message.isNoteOff())
                engine.noteOff (message.getNoteNumber());
            else if (message.isSustainPedalOn())
                engine.setSustain (true);
            else if (message.isSustainPedalOff())
                engine.setSustain (false);
            else if (message.isAllNotesOff() || message.isAllSoundOff())
                engine.allNotesOff();
        }

        amber::Params p;
        p.noiseLevel = noiseLevel->load (std::memory_order_relaxed);
        p.noiseColor = noiseColor->load (std::memory_order_relaxed);
        p.noiseTone = noiseTone->load (std::memory_order_relaxed);
        p.droneLevel = droneLevel->load (std::memory_order_relaxed);
        p.harmonics = harmonics->load (std::memory_order_relaxed);
        p.detune = detune->load (std::memory_order_relaxed);
        p.droneTone = droneTone->load (std::memory_order_relaxed);
        p.swell = swell->load (std::memory_order_relaxed);
        p.glide = glide->load (std::memory_order_relaxed);
        p.hold = hold->load (std::memory_order_relaxed) >= 0.5f;
        p.hiss = hiss->load (std::memory_order_relaxed);
        p.crackle = crackle->load (std::memory_order_relaxed);
        p.wow = wow->load (std::memory_order_relaxed);
        p.echoTime = echoTime->load (std::memory_order_relaxed);
        p.echoFeedback = echoFeedback->load (std::memory_order_relaxed);
        p.echoMix = echoMix->load (std::memory_order_relaxed);
        p.reverbMix = reverbMix->load (std::memory_order_relaxed);
        p.outputDb = output->load (std::memory_order_relaxed);
        p.lowCut = lowCut->load (std::memory_order_relaxed);
        p.highCut = highCut->load (std::memory_order_relaxed);
        p.found = found->load (std::memory_order_relaxed);
        p.scrape = scrape->load (std::memory_order_relaxed);
        p.steps = steps->load (std::memory_order_relaxed);
        p.melody = melody->load (std::memory_order_relaxed);
        p.glass = glass->load (std::memory_order_relaxed);
        p.distance = distance->load (std::memory_order_relaxed);
        p.drift = drift->load (std::memory_order_relaxed);
        p.width = width->load (std::memory_order_relaxed);
        p.size = roomSize->load (std::memory_order_relaxed);
        p.echoSync = juce::roundToInt (echoSync->load (std::memory_order_relaxed));

        // The host's tempo, for Sync, the steps and the melody. The standalone app has no host: it uses the
        // tempo set in its settings panel. A host that doesn't say keeps the last one known.
        if (wrapperType == wrapperType_Standalone)
            tempo = appTempo.load();
        else if (auto* head = getPlayHead())
            if (const auto position = head->getPosition())
                if (const auto bpm = position->getBpm(); bpm && *bpm > 0.0)
                    tempo = *bpm;
        p.bpm = tempo;

        if (buffer.getNumChannels() >= 2)
        {
            engine.process (buffer.getWritePointer (0), buffer.getWritePointer (1), buffer.getNumSamples(), p);
        }
        else
        {
            // Mono: render stereo, then sum. Hosts can send more samples than they said, so this can grow.
            if (right.size() < (size_t) buffer.getNumSamples())
                right.resize ((size_t) buffer.getNumSamples());
            auto* left = buffer.getWritePointer (0);
            engine.process (left, right.data(), buffer.getNumSamples(), p);
            for (int i = 0; i < buffer.getNumSamples(); ++i)
                left[i] = 0.5f * (left[i] + right[(size_t) i]);
        }
    }

    juce::AudioProcessorEditor* createEditor() override { return new AmberEditor (*this, engine, keys, settings, presetState, appTempo); }
    bool hasEditor() const override { return true; }

    const juce::String getName() const override { return JucePlugin_Name; }
    bool acceptsMidi() const override { return true; }
    bool producesMidi() const override { return false; }
    bool isMidiEffect() const override { return false; }
    // The echo and reverb ring on after the input stops. Amber never stops on its own, so this is a guide only.
    double getTailLengthSeconds() const override { return 20.0; }

    // The presets, as the host's program list.
    int getNumPrograms() override { return (int) presets.size(); }
    int getCurrentProgram() override { return presetState.current; }
    void setCurrentProgram (int index) override { presetState.apply (index); }
    const juce::String getProgramName (int index) override
    {
        return index >= 0 && index < (int) presets.size() ? juce::String (presets[(size_t) index].name) : juce::String();
    }
    void changeProgramName (int, const juce::String&) override {}

    // The state is the parameters, with the UI's settings (Keys, its octave, and the key chosen in the header)
    // as JSON in a "ui" attribute, and the last preset applied in "preset".
    void getStateInformation (juce::MemoryBlock& data) override
    {
        if (const auto xml = state.copyState().createXml())
        {
            xml->setAttribute ("ui", settings.get());
            xml->setAttribute ("preset", presetState.current.load());
            copyXmlToBinary (*xml, data);
        }
    }

    void setStateInformation (const void* data, int size) override
    {
        if (const auto xml = getXmlFromBinary (data, size); xml != nullptr && xml->hasTagName (state.state.getType()))
        {
            settings.set (xml->getStringAttribute ("ui"));
            presetState.current = juce::jlimit (0, (int) presets.size() - 1, xml->getIntAttribute ("preset"));
            xml->removeAttribute ("ui");
            xml->removeAttribute ("preset");
            state.replaceState (juce::ValueTree::fromXml (*xml));
        }
    }

private:
    juce::AudioProcessorValueTreeState state { *this, nullptr, "Amber", createLayout() };
    // The parameters' values, looked up once, so the audio thread reads them without a search.
    std::atomic<float>* noiseLevel = state.getRawParameterValue ("noiseLevel");
    std::atomic<float>* noiseColor = state.getRawParameterValue ("noiseColor");
    std::atomic<float>* noiseTone = state.getRawParameterValue ("noiseTone");
    std::atomic<float>* droneLevel = state.getRawParameterValue ("droneLevel");
    std::atomic<float>* harmonics = state.getRawParameterValue ("harmonics");
    std::atomic<float>* detune = state.getRawParameterValue ("detune");
    std::atomic<float>* droneTone = state.getRawParameterValue ("droneTone");
    std::atomic<float>* swell = state.getRawParameterValue ("swell");
    std::atomic<float>* glide = state.getRawParameterValue ("glide");
    std::atomic<float>* hold = state.getRawParameterValue ("hold");
    std::atomic<float>* hiss = state.getRawParameterValue ("hiss");
    std::atomic<float>* crackle = state.getRawParameterValue ("crackle");
    std::atomic<float>* wow = state.getRawParameterValue ("wow");
    std::atomic<float>* echoTime = state.getRawParameterValue ("echoTime");
    std::atomic<float>* echoFeedback = state.getRawParameterValue ("echoFeedback");
    std::atomic<float>* echoMix = state.getRawParameterValue ("echoMix");
    std::atomic<float>* reverbMix = state.getRawParameterValue ("reverbMix");
    std::atomic<float>* output = state.getRawParameterValue ("output");
    std::atomic<float>* found = state.getRawParameterValue ("found");
    std::atomic<float>* scrape = state.getRawParameterValue ("scrape");
    std::atomic<float>* steps = state.getRawParameterValue ("steps");
    std::atomic<float>* melody = state.getRawParameterValue ("melody");
    std::atomic<float>* glass = state.getRawParameterValue ("glass");
    std::atomic<float>* distance = state.getRawParameterValue ("distance");
    std::atomic<float>* drift = state.getRawParameterValue ("drift");
    std::atomic<float>* width = state.getRawParameterValue ("width");
    std::atomic<float>* roomSize = state.getRawParameterValue ("size");
    std::atomic<float>* echoSync = state.getRawParameterValue ("echoSync");
    std::atomic<float>* lowCut = state.getRawParameterValue ("lowCut");
    std::atomic<float>* highCut = state.getRawParameterValue ("highCut");
    Presets presetState { *this };
    amber::Engine engine;
    double tempo = 120.0;
    std::atomic<double> appTempo { 120.0 }; // the standalone app's tempo, from its settings panel
    std::vector<float> right;
    HeldNotes keys;
    std::array<uint64_t, 2> typedBefore {};
    Settings settings;
};
} // namespace

juce::AudioProcessor* JUCE_CALLTYPE createPluginFilter()
{
    return new AmberProcessor();
}
