// Chord Name: tracks the notes held on the MIDI input and shows them, with their chord name, in a web view.
// The audio thread only records which notes are held. The web view (ui/) names them with the same code as
// the Chords page, so the plugin, the site and the Max device name chords the same way.
#include <juce_audio_utils/juce_audio_utils.h>
#include <juce_gui_extra/juce_gui_extra.h>
#include <juce_audio_plugin_client/Standalone/juce_StandaloneFilterWindow.h>
#include <BinaryData.h>

#if JUCE_MAC
 #include <CoreMIDI/CoreMIDI.h>

// Defined in WebViewMac.mm.
void makeWebViewTransparent (juce::Component& browser);
#endif

#include <algorithm>
#include <array>
#include <atomic>
#include <cstdint>
#include <functional>
#include <memory>
#include <vector>

// Opens the UI's settings panel. The editor sets it while it is open. The macOS app (StandaloneApp.cpp) calls it
// from Settings… in the app menu.
std::function<void()> openSettingsPanel;

namespace
{
// The 128 MIDI notes as bits in two words. The audio thread writes them and the editor's timer reads them,
// without locks.
class HeldNotes
{
public:
    void set (int note, bool down)
    {
        auto& word = words[(size_t) (note / 64)];
        const auto bit = uint64_t { 1 } << (note % 64);

        if (down)
            word.fetch_or (bit, std::memory_order_relaxed);
        else
            word.fetch_and (~bit, std::memory_order_relaxed);
    }

    void clear()
    {
        for (auto& word : words)
            word.store (0, std::memory_order_relaxed);
    }

    std::array<uint64_t, 2> read() const
    {
        return { words[0].load (std::memory_order_relaxed), words[1].load (std::memory_order_relaxed) };
    }

private:
    std::array<std::atomic<uint64_t>, 2> words {};
};

// The Move settings from the UI (key, scale and layout), as JSON. The UI writes them and the plugin saves them
// with its state. Hosts can save state from any thread, so they are behind a lock.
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

// Only in the standalone app. On desktop, JUCE's standalone app opens no MIDI inputs, so it shows nothing until
// you turn one on. This turns on each input when the app starts and when a device is connected. Inputs that were
// already there stay as you set them, in the app's settings panel or in Audio/MIDI Settings.
//
// Move's ports are different. With Live closed, Move sends pad numbers (68 at the bottom left to 99), not
// notes, so they must not reach the plugin as notes. This opens them on their own and records the held pads,
// which the UI turns into notes with the key, scale and layout you choose.
class StandaloneMidiInputs final : private juce::MidiInputCallback
{
public:
    explicit StandaloneMidiInputs (HeldNotes& heldPads) : pads (heldPads) { update(); }

    bool moveConnected() const { return ! moveInputs.empty(); }

    // The inputs for the UI's settings panel: [{ id, name, on, move }].
    juce::Array<juce::var> list() const
    {
        juce::Array<juce::var> inputs;
        auto* holder = juce::StandalonePluginHolder::getInstance();

        if (holder == nullptr)
            return inputs;

        for (const auto& input : known)
        {
            auto item = std::make_unique<juce::DynamicObject>();
            item->setProperty ("id", input.identifier);
            item->setProperty ("name", input.name);
            item->setProperty ("on", isMove (input) ? isOpen (input) : holder->deviceManager.isMidiInputDeviceEnabled (input.identifier));
            item->setProperty ("move", isMove (input));
            inputs.add (juce::var (item.release()));
        }

        return inputs;
    }

    void setEnabled (const juce::String& identifier, bool on)
    {
        auto* holder = juce::StandalonePluginHolder::getInstance();

        if (holder == nullptr)
            return;

        for (const auto& input : known)
        {
            if (input.identifier != identifier)
                continue;

            if (! isMove (input))
                holder->deviceManager.setMidiInputDeviceEnabled (identifier, on);
            else if (on)
                movesOff.removeString (identifier);
            else
                movesOff.addIfNotAlreadyThere (identifier);
        }

        update();
    }

private:
    static bool isMove (const juce::MidiDeviceInfo& input) { return input.name.startsWith ("Ableton Move"); }

    bool isOpen (const juce::MidiDeviceInfo& input) const
    {
        return std::any_of (moveInputs.begin(), moveInputs.end(), [&] (const auto& open) { return open->getDeviceInfo() == input; });
    }

    void update()
    {
        auto* holder = juce::StandalonePluginHolder::getInstance();

        if (holder == nullptr)
            return;

        const auto now = juce::MidiInput::getAvailableDevices();
        const auto gone = std::remove_if (moveInputs.begin(), moveInputs.end(), [&] (const auto& input) {
            return ! now.contains (input->getDeviceInfo()) || movesOff.contains (input->getIdentifier());
        });

        if (gone != moveInputs.end())
        {
            moveInputs.erase (gone, moveInputs.end());
            pads.clear();
        }

        for (const auto& input : now)
        {
            if (! isMove (input))
            {
                if (! known.contains (input))
                    holder->deviceManager.setMidiInputDeviceEnabled (input.identifier, true);

                continue;
            }

            // Turned on in Audio/MIDI Settings, Move's pad numbers would also reach the plugin as notes.
            holder->deviceManager.setMidiInputDeviceEnabled (input.identifier, false);

            if (isOpen (input) || movesOff.contains (input.identifier))
                continue;

            if (auto opened = juce::MidiInput::openDevice (input.identifier, this))
            {
                opened->start();
                moveInputs.push_back (std::move (opened));
            }
        }

        known = now;
    }

    // Called on the MIDI thread.
    void handleIncomingMidiMessage (juce::MidiInput*, const juce::MidiMessage& message) override
    {
        if (message.isNoteOn())
            pads.set (message.getNoteNumber(), true);
        else if (message.isNoteOff())
            pads.set (message.getNoteNumber(), false);
    }

    HeldNotes& pads;
    juce::Array<juce::MidiDeviceInfo> known;
    juce::StringArray movesOff;
    std::vector<std::unique_ptr<juce::MidiInput>> moveInputs;
    juce::MidiDeviceListConnection connection = juce::MidiDeviceListConnection::make ([this] { update(); });
};

class ChordNameEditor final : public juce::AudioProcessorEditor, private juce::Timer
{
public:
    ChordNameEditor (juce::AudioProcessor& owner, const HeldNotes& heldNotes, HeldNotes& heldPads, Settings& moveSettings)
        : AudioProcessorEditor (owner), held (heldNotes), pads (heldPads), settings (moveSettings), midiInputs (heldPads)
    {
        addAndMakeVisible (web);
       #if JUCE_MAC
        // WebKit draws white until the page loads. Transparent, it shows the editor's background instead.
        makeWebViewTransparent (web);
       #endif
        web.goToURL (juce::WebBrowserComponent::getResourceProviderRoot());
        setSize (440, 300);
        startTimerHz (30);
        openSettingsPanel = [this] { web.emitEventIfBrowserIsVisible ("openSettings", {}); };
    }

    ~ChordNameEditor() override { openSettingsPanel = nullptr; }

    void resized() override { web.setBounds (getLocalBounds()); }

    // The page's background (ui/index.html), shown until the page draws.
    void paint (juce::Graphics& g) override { g.fillAll (juce::Colour (0xff15171b)); }

private:
    static std::optional<juce::WebBrowserComponent::Resource> getResource (const juce::String& url)
    {
        if (url != "/" && url != "/index.html")
            return std::nullopt;

        const auto* begin = reinterpret_cast<const std::byte*> (BinaryData::index_html);
        return juce::WebBrowserComponent::Resource { { begin, begin + BinaryData::index_htmlSize }, "text/html" };
    }

    static juce::Array<juce::var> toArray (const std::array<uint64_t, 2>& bits)
    {
        juce::Array<juce::var> notes;

        for (int note = 0; note < 128; ++note)
            if ((bits[(size_t) (note / 64)] >> (note % 64)) & 1)
                notes.add (note);

        return notes;
    }

    // Sends the held notes and Move pads when they change, and once a second, so a page that loads late
    // still gets them, and a change made in Audio/MIDI Settings shows within a second.
    // The payload is { notes, pads, move, inputs, bluetooth }: move is true when Move's ports are open.
    void timerCallback() override
    {
        // Keys held down when the app goes to the background never send their key-up to the page.
        if (const auto front = juce::Process::isForegroundProcess(); front != wasFront)
        {
            wasFront = front;

            if (! front)
                web.emitEventIfBrowserIsVisible ("background", {});
        }

        const auto nowNotes = held.read();
        const auto nowPads = pads.read();
        const auto move = midiInputs.moveConnected();

        if (nowNotes == sentNotes && nowPads == sentPads && move == sentMove && ++ticksSinceSend < 30)
            return;

        sentNotes = nowNotes;
        sentPads = nowPads;
        sentMove = move;
        ticksSinceSend = 0;

        auto payload = std::make_unique<juce::DynamicObject>();
        payload->setProperty ("notes", toArray (nowNotes));
        payload->setProperty ("pads", toArray (nowPads));
        payload->setProperty ("move", move);
        payload->setProperty ("inputs", midiInputs.list());
        payload->setProperty ("bluetooth", bluetoothState());
        web.emitEventIfBrowserIsVisible ("held", juce::var (payload.release()));
    }

    // The Bluetooth MIDI devices that CoreMIDI knows, for the Settings panel: { devices: [{ id, name, connected }] },
    // or nothing outside the macOS standalone app. CoreMIDI keeps a paired device while it is offline.
    // Pairing happens in Apple's window: on macOS 27, MIDIBluetoothDriverActivateAllConnections returns noErr but
    // the driver never takes the device, so an app can't connect one itself.
    // "BLE MIDI Device UUID" is not documented. It is the property the Bluetooth MIDI driver sets on each device,
    // as listed by MIDIObjectGetProperties on macOS 27.
    static juce::var bluetoothState()
    {
       #if JUCE_MAC
        if (juce::StandalonePluginHolder::getInstance() == nullptr)
            return {};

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

    const HeldNotes& held;
    HeldNotes& pads;
    Settings& settings;
    std::array<uint64_t, 2> sentNotes { ~uint64_t {}, ~uint64_t {} };
    std::array<uint64_t, 2> sentPads { ~uint64_t {}, ~uint64_t {} };
    bool sentMove = false;
    bool wasFront = true;
    int ticksSinceSend = 0;
    StandaloneMidiInputs midiInputs;

    // The UI gets the saved settings, and whether this is the standalone app, as initialisation data. It sends
    // "settings" when you change them, "input" when you turn a MIDI input on or off, "bluetoothPair" to open Apple's Bluetooth MIDI window, and "bluetoothDisconnect" with a
    // device's id.
    juce::WebBrowserComponent web { juce::WebBrowserComponent::Options {}
                                        .withNativeIntegrationEnabled()
                                        .withKeepPageLoadedWhenBrowserIsHidden()
                                        .withInitialisationData ("settings", settings.get())
                                        .withInitialisationData ("standalone", juce::StandalonePluginHolder::getInstance() != nullptr)
                                        .withEventListener ("settings", [this] (const juce::var& value) { settings.set (juce::JSON::toString (value, true)); })
                                        .withEventListener ("input", [this] (const juce::var& value) {
                                            midiInputs.setEnabled (value["id"].toString(), (bool) value["on"]);
                                            ticksSinceSend = 30;
                                        })
                                        .withEventListener ("bluetoothPair", [] (const juce::var&) { juce::BluetoothMidiDevicePairingDialogue::open(); })
                                        .withEventListener ("bluetoothDisconnect", [this] (const juce::var& value) {
                                            disconnectBluetooth (value.toString());
                                            ticksSinceSend = 30;
                                        })
                                        .withResourceProvider ([] (const auto& url) { return getResource (url); }) };
};

class ChordNameProcessor final : public juce::AudioProcessor
{
public:
    // The MIDI FX build (Logic's MIDI FX slot) has no audio. The instrument build outputs silence.
    ChordNameProcessor()
        : AudioProcessor (JucePlugin_IsMidiEffect ? BusesProperties()
                                                  : BusesProperties().withOutput ("Output", juce::AudioChannelSet::stereo(), true))
    {
    }

    void prepareToPlay (double, int) override {}
    void releaseResources() override { held.clear(); }

    bool isBusesLayoutSupported (const BusesLayout& layouts) const override
    {
        if (JucePlugin_IsMidiEffect)
            return layouts.inputBuses.isEmpty() && layouts.outputBuses.isEmpty();

        const auto& out = layouts.getMainOutputChannelSet();
        return out == juce::AudioChannelSet::mono() || out == juce::AudioChannelSet::stereo();
    }

    // Records note-ons and note-offs, and outputs silence. The MIDI stays in the buffer, so the host gets every
    // message back and can send it on to the next plugin.
    void processBlock (juce::AudioBuffer<float>& buffer, juce::MidiBuffer& midi) override
    {
        buffer.clear();

        for (const auto metadata : midi)
        {
            const auto message = metadata.getMessage();

            if (message.isNoteOn())
                held.set (message.getNoteNumber(), true);
            else if (message.isNoteOff())
                held.set (message.getNoteNumber(), false);
            else if (message.isAllNotesOff() || message.isAllSoundOff())
                held.clear();
        }
    }

    juce::AudioProcessorEditor* createEditor() override { return new ChordNameEditor (*this, held, movePads, settings); }
    bool hasEditor() const override { return true; }

    const juce::String getName() const override { return JucePlugin_Name; }
    bool acceptsMidi() const override { return true; }
    bool producesMidi() const override { return true; }
    bool isMidiEffect() const override { return JucePlugin_IsMidiEffect; }
    double getTailLengthSeconds() const override { return 0.0; }

    int getNumPrograms() override { return 1; }
    int getCurrentProgram() override { return 0; }
    void setCurrentProgram (int) override {}
    const juce::String getProgramName (int) override { return {}; }
    void changeProgramName (int, const juce::String&) override {}

    // The state is the Move settings, as JSON text.
    void getStateInformation (juce::MemoryBlock& data) override
    {
        const auto json = settings.get();
        data.replaceAll (json.toRawUTF8(), json.getNumBytesAsUTF8());
    }

    void setStateInformation (const void* data, int size) override
    {
        settings.set (juce::String::fromUTF8 (static_cast<const char*> (data), size));
    }

private:
    HeldNotes held;
    HeldNotes movePads;
    Settings settings;
};
} // namespace

juce::AudioProcessor* JUCE_CALLTYPE createPluginFilter()
{
    return new ChordNameProcessor();
}
