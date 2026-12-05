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
#include <memory>
#include <vector>

// Opens the UI's settings panel. The editor sets it while it is open. The macOS app (StandaloneApp.cpp) calls it
// from Settings… in the app menu.
std::function<void()> openSettingsPanel;

namespace
{
using Layout = juce::AudioProcessorValueTreeState::ParameterLayout;

const juce::String noteName (int note) { return juce::MidiMessage::getMidiNoteName (note, true, true, 3); }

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
    const auto percent = Attributes().withStringFromValueFunction ([] (float v, int) { return juce::String (juce::roundToInt (v * 100.0f)) + "%"; });
    const auto hz = Attributes().withStringFromValueFunction ([] (float v, int) {
        return v >= 1000.0f ? juce::String (v / 1000.0f, 1) + " kHz" : juce::String (juce::roundToInt (v)) + " Hz";
    });
    const auto ms = Attributes().withStringFromValueFunction ([] (float v, int) { return juce::String (juce::roundToInt (v)) + " ms"; });
    const auto seconds = Attributes().withStringFromValueFunction ([] (float v, int) { return juce::String (v, v < 10.0f ? 1 : 0) + " s"; });
    const auto cents = Attributes().withStringFromValueFunction ([] (float v, int) { return juce::String (v, 1) + " ct"; });
    const auto db = Attributes().withStringFromValueFunction ([] (float v, int) { return juce::String (v, 1) + " dB"; });
    const auto color = Attributes().withStringFromValueFunction ([] (float v, int) {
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
    // order is laid out as three banks. Bank 1, the mix: each layer's level, and the output.
    Layout layout;
    layout.add (std::make_unique<Float> (juce::ParameterID { "droneLevel", 1 }, "Drones", juce::NormalisableRange<float> { 0.0f, 1.0f }, 0.5f, percent),
                std::make_unique<Float> (juce::ParameterID { "noiseLevel", 1 }, "Noise", juce::NormalisableRange<float> { 0.0f, 1.0f }, 0.4f, percent),
                std::make_unique<Float> (juce::ParameterID { "hiss", 1 }, "Hiss", juce::NormalisableRange<float> { 0.0f, 1.0f }, 0.15f, percent),
                std::make_unique<Float> (juce::ParameterID { "crackle", 1 }, "Crackle", juce::NormalisableRange<float> { 0.0f, 1.0f }, 0.2f, percent),
                std::make_unique<Float> (juce::ParameterID { "wow", 1 }, "Wow", juce::NormalisableRange<float> { 0.0f, 1.0f }, 0.25f, percent),
                std::make_unique<Float> (juce::ParameterID { "echoMix", 1 }, "Echo", juce::NormalisableRange<float> { 0.0f, 1.0f }, 0.3f, percent),
                std::make_unique<Float> (juce::ParameterID { "reverbMix", 1 }, "Reverb", juce::NormalisableRange<float> { 0.0f, 1.0f }, 0.35f, percent),
                std::make_unique<Float> (juce::ParameterID { "output", 1 }, "Output", juce::NormalisableRange<float> { -36.0f, 6.0f }, 0.0f, db),
                // Bank 2, the drones: what they play, and how they move and sound. The two tone filters sit together.
                std::make_unique<juce::AudioParameterInt> (juce::ParameterID { "droneRoot", 1 }, "Root", 24, 72, 45,
                                                           juce::AudioParameterIntAttributes().withStringFromValueFunction ([] (int v, int) { return noteName (v); })),
                std::make_unique<juce::AudioParameterBool> (juce::ParameterID { "hold", 1 }, "Hold", true),
                std::make_unique<Float> (juce::ParameterID { "swell", 1 }, "Swell", skewed (0.1f, 20.0f, 3.0f), 4.0f, seconds),
                std::make_unique<Float> (juce::ParameterID { "rest", 1 }, "Rest", juce::NormalisableRange<float> { 0.0f, 1.0f }, 0.5f, percent),
                std::make_unique<Float> (juce::ParameterID { "harmonics", 1 }, "Harmonics", juce::NormalisableRange<float> { 0.0f, 1.0f }, 0.35f, percent),
                std::make_unique<Float> (juce::ParameterID { "detune", 1 }, "Detune", juce::NormalisableRange<float> { 0.0f, 25.0f }, 7.0f, cents),
                std::make_unique<Float> (juce::ParameterID { "droneTone", 1 }, "Drone tone", skewed (150.0f, 8000.0f, 1200.0f), 1400.0f, hz),
                std::make_unique<Float> (juce::ParameterID { "noiseTone", 1 }, "Noise tone", skewed (200.0f, 18000.0f, 2500.0f), 6000.0f, hz),
                // Bank 3, the character of the noise and the echo.
                std::make_unique<Float> (juce::ParameterID { "noiseColor", 1 }, "Color", juce::NormalisableRange<float> { 0.0f, 1.0f }, 0.5f, color),
                std::make_unique<Float> (juce::ParameterID { "echoTime", 1 }, "Echo time", skewed (60.0f, 1200.0f, 350.0f), 420.0f, ms),
                std::make_unique<Float> (juce::ParameterID { "echoFeedback", 1 }, "Feedback", juce::NormalisableRange<float> { 0.0f, 0.95f }, 0.55f, percent));
    return layout;
}

class AmberEditor final : public juce::AudioProcessorEditor, private juce::Timer
{
public:
    AmberEditor (juce::AudioProcessor& owner, const amber::Engine& sound, HeldNotes& keyNotes, Settings& uiSettings)
        : AudioProcessorEditor (owner), engine (sound), keys (keyNotes), settings (uiSettings)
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
        setSize (640, 540);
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
        ticksSinceDevices = 30;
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
    std::vector<Sent> params;
    std::array<int, amber::Engine::numSlots> sentNotes { -2, -2, -2, -2 };
    bool sentHeld = false;
    bool wasFront = true;
    int ticksSinceDevices = 30;

    // The UI gets the saved settings, and whether this is the standalone app, as initialisation data. It sends:
    // - "ready" when it loads, and "begin", "set" ({ id, value }) and "end" to change a parameter
    // - "settings" when Keys or its octave changes, and "keys" with the notes held on the computer keyboard
    // - "input" ({ id, on }), "output" (a device name), "bluetoothPair", and "bluetoothDisconnect" (a device id)
    juce::WebBrowserComponent web { juce::WebBrowserComponent::Options {}
                                        .withNativeIntegrationEnabled()
                                        .withKeepPageLoadedWhenBrowserIsHidden()
                                        .withInitialisationData ("settings", settings.get())
                                        .withInitialisationData ("standalone", juce::StandalonePluginHolder::getInstance() != nullptr)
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
        p.droneRoot = juce::roundToInt (droneRoot->load (std::memory_order_relaxed));
        p.harmonics = harmonics->load (std::memory_order_relaxed);
        p.detune = detune->load (std::memory_order_relaxed);
        p.droneTone = droneTone->load (std::memory_order_relaxed);
        p.swell = swell->load (std::memory_order_relaxed);
        p.rest = rest->load (std::memory_order_relaxed);
        p.hold = hold->load (std::memory_order_relaxed) >= 0.5f;
        p.hiss = hiss->load (std::memory_order_relaxed);
        p.crackle = crackle->load (std::memory_order_relaxed);
        p.wow = wow->load (std::memory_order_relaxed);
        p.echoTime = echoTime->load (std::memory_order_relaxed);
        p.echoFeedback = echoFeedback->load (std::memory_order_relaxed);
        p.echoMix = echoMix->load (std::memory_order_relaxed);
        p.reverbMix = reverbMix->load (std::memory_order_relaxed);
        p.outputDb = output->load (std::memory_order_relaxed);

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

    juce::AudioProcessorEditor* createEditor() override { return new AmberEditor (*this, engine, keys, settings); }
    bool hasEditor() const override { return true; }

    const juce::String getName() const override { return JucePlugin_Name; }
    bool acceptsMidi() const override { return true; }
    bool producesMidi() const override { return false; }
    bool isMidiEffect() const override { return false; }
    // The echo and reverb ring on after the input stops. Amber never stops on its own, so this is a guide only.
    double getTailLengthSeconds() const override { return 8.0; }

    int getNumPrograms() override { return 1; }
    int getCurrentProgram() override { return 0; }
    void setCurrentProgram (int) override {}
    const juce::String getProgramName (int) override { return {}; }
    void changeProgramName (int, const juce::String&) override {}

    // The state is the parameters, with the UI's settings as JSON in a "ui" attribute.
    void getStateInformation (juce::MemoryBlock& data) override
    {
        if (const auto xml = state.copyState().createXml())
        {
            xml->setAttribute ("ui", settings.get());
            copyXmlToBinary (*xml, data);
        }
    }

    void setStateInformation (const void* data, int size) override
    {
        if (const auto xml = getXmlFromBinary (data, size); xml != nullptr && xml->hasTagName (state.state.getType()))
        {
            settings.set (xml->getStringAttribute ("ui"));
            xml->removeAttribute ("ui");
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
    std::atomic<float>* droneRoot = state.getRawParameterValue ("droneRoot");
    std::atomic<float>* harmonics = state.getRawParameterValue ("harmonics");
    std::atomic<float>* detune = state.getRawParameterValue ("detune");
    std::atomic<float>* droneTone = state.getRawParameterValue ("droneTone");
    std::atomic<float>* swell = state.getRawParameterValue ("swell");
    std::atomic<float>* rest = state.getRawParameterValue ("rest");
    std::atomic<float>* hold = state.getRawParameterValue ("hold");
    std::atomic<float>* hiss = state.getRawParameterValue ("hiss");
    std::atomic<float>* crackle = state.getRawParameterValue ("crackle");
    std::atomic<float>* wow = state.getRawParameterValue ("wow");
    std::atomic<float>* echoTime = state.getRawParameterValue ("echoTime");
    std::atomic<float>* echoFeedback = state.getRawParameterValue ("echoFeedback");
    std::atomic<float>* echoMix = state.getRawParameterValue ("echoMix");
    std::atomic<float>* reverbMix = state.getRawParameterValue ("reverbMix");
    std::atomic<float>* output = state.getRawParameterValue ("output");
    amber::Engine engine;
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
