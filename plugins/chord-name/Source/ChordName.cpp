// Chord Name: tracks the notes held on the MIDI input and shows them, with their chord name, in a web view.
// The audio thread only records which notes are held. The web view (ui/) names them with the same code as
// the Chords page, so the plugin, the site and the Max device name chords the same way.
#include <juce_audio_utils/juce_audio_utils.h>
#include <juce_gui_extra/juce_gui_extra.h>
#include <juce_audio_plugin_client/Standalone/juce_StandaloneFilterWindow.h>
#include <BinaryData.h>

#include <array>
#include <atomic>
#include <cstdint>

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

// On desktop, JUCE's standalone app opens no MIDI inputs, so it shows nothing until you turn one on in
// Options > Audio/MIDI Settings. This turns on each input when the app starts and when a device is connected.
// Inputs that were already there stay as you set them in Options. Move's ports stay off: in Control Live
// mode they send pad numbers, not pitches, so the chord names would be wrong.
class StandaloneMidiInputs
{
public:
    StandaloneMidiInputs() { enableNew(); }

private:
    void enableNew()
    {
        auto* holder = juce::StandalonePluginHolder::getInstance();

        if (holder == nullptr)
            return;

        const auto now = juce::MidiInput::getAvailableDevices();

        for (const auto& input : now)
            if (! known.contains (input) && ! input.name.startsWith ("Ableton Move"))
                holder->deviceManager.setMidiInputDeviceEnabled (input.identifier, true);

        known = now;
    }

    juce::Array<juce::MidiDeviceInfo> known;
    juce::MidiDeviceListConnection connection = juce::MidiDeviceListConnection::make ([this] { enableNew(); });
};

class ChordNameEditor final : public juce::AudioProcessorEditor, private juce::Timer
{
public:
    ChordNameEditor (juce::AudioProcessor& owner, const HeldNotes& heldNotes)
        : AudioProcessorEditor (owner), held (heldNotes)
    {
        addAndMakeVisible (web);
        web.goToURL (juce::WebBrowserComponent::getResourceProviderRoot());
        setSize (360, 180);
        startTimerHz (30);
    }

    void resized() override { web.setBounds (getLocalBounds()); }

private:
    static std::optional<juce::WebBrowserComponent::Resource> getResource (const juce::String& url)
    {
        if (url != "/" && url != "/index.html")
            return std::nullopt;

        const auto* begin = reinterpret_cast<const std::byte*> (BinaryData::index_html);
        return juce::WebBrowserComponent::Resource { { begin, begin + BinaryData::index_htmlSize }, "text/html" };
    }

    // Sends the held notes when they change, and once a second, so a page that loads late still gets them.
    void timerCallback() override
    {
        const auto now = held.read();

        if (now == sent && ++ticksSinceSend < 30)
            return;

        sent = now;
        ticksSinceSend = 0;

        juce::Array<juce::var> notes;

        for (int note = 0; note < 128; ++note)
            if ((now[(size_t) (note / 64)] >> (note % 64)) & 1)
                notes.add (note);

        web.emitEventIfBrowserIsVisible ("held", notes);
    }

    const HeldNotes& held;
    std::array<uint64_t, 2> sent { ~uint64_t {}, ~uint64_t {} };
    int ticksSinceSend = 0;
    StandaloneMidiInputs midiInputs;

    juce::WebBrowserComponent web { juce::WebBrowserComponent::Options {}
                                        .withNativeIntegrationEnabled()
                                        .withKeepPageLoadedWhenBrowserIsHidden()
                                        .withResourceProvider ([] (const auto& url) { return getResource (url); }) };
};

class ChordNameProcessor final : public juce::AudioProcessor
{
public:
    ChordNameProcessor()
        : AudioProcessor (BusesProperties().withOutput ("Output", juce::AudioChannelSet::stereo(), true))
    {
    }

    void prepareToPlay (double, int) override {}
    void releaseResources() override { held.clear(); }

    bool isBusesLayoutSupported (const BusesLayout& layouts) const override
    {
        const auto& out = layouts.getMainOutputChannelSet();
        return out == juce::AudioChannelSet::mono() || out == juce::AudioChannelSet::stereo();
    }

    // Records note-ons and note-offs, and outputs silence.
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

    juce::AudioProcessorEditor* createEditor() override { return new ChordNameEditor (*this, held); }
    bool hasEditor() const override { return true; }

    const juce::String getName() const override { return JucePlugin_Name; }
    bool acceptsMidi() const override { return true; }
    bool producesMidi() const override { return false; }
    bool isMidiEffect() const override { return false; }
    double getTailLengthSeconds() const override { return 0.0; }

    int getNumPrograms() override { return 1; }
    int getCurrentProgram() override { return 0; }
    void setCurrentProgram (int) override {}
    const juce::String getProgramName (int) override { return {}; }
    void changeProgramName (int, const juce::String&) override {}

    // Chord Name has no settings to save.
    void getStateInformation (juce::MemoryBlock&) override {}
    void setStateInformation (const void*, int) override {}

private:
    HeldNotes held;
};
} // namespace

juce::AudioProcessor* JUCE_CALLTYPE createPluginFilter()
{
    return new ChordNameProcessor();
}
