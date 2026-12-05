// The standalone app on macOS. JUCE's own standalone window draws its own title bar with an Options button.
// This one uses the system title bar, and puts Settings… in the app menu (Cmd+,), like other Mac apps. It opens
// the UI's settings panel, which replaces JUCE's Audio/MIDI Settings window.
// CMakeLists.txt uses this file only on macOS. Other systems keep JUCE's standard app.
#include <juce_audio_utils/juce_audio_utils.h>
#include <juce_gui_extra/juce_gui_extra.h>
#include <juce_audio_plugin_client/Standalone/juce_StandaloneFilterWindow.h>

// Defined in Amber.cpp.
extern std::function<void()> openSettingsPanel;

namespace
{
enum CommandIDs
{
    showSettings = 1
};

class MainWindow final : public juce::DocumentWindow
{
public:
    explicit MainWindow (juce::AudioProcessorEditor* editor)
        : DocumentWindow (JucePlugin_Name, juce::Colour (0xff15171b), closeButton | minimiseButton)
    {
        setUsingNativeTitleBar (true);
        setContentOwned (editor, true);
        setResizable (false, false);
        centreWithSize (getWidth(), getHeight());
    }

    void closeButtonPressed() override { juce::JUCEApplication::getInstance()->systemRequestedQuit(); }
};

class AmberApp final : public juce::JUCEApplication, private juce::MenuBarModel
{
public:
    AmberApp()
    {
        // The same settings file as JUCE's standard app, so audio and MIDI settings carry over.
        juce::PropertiesFile::Options options;
        options.applicationName = JucePlugin_Name;
        options.filenameSuffix = ".settings";
        options.osxLibrarySubFolder = "Application Support";
        properties.setStorageParameters (options);
    }

    const juce::String getApplicationName() override { return JucePlugin_Name; }
    const juce::String getApplicationVersion() override { return JucePlugin_VersionString; }
    bool moreThanOneInstanceAllowed() override { return false; }

    void initialise (const juce::String&) override
    {
        holder = std::make_unique<juce::StandalonePluginHolder> (properties.getUserSettings(), false);
        window = std::make_unique<MainWindow> (holder->processor->createEditorAndMakeActive());
        enableNewMidiInputs();

        commands.registerAllCommandsForTarget (this);
        juce::PopupMenu appMenu;
        appMenu.addCommandItem (&commands, CommandIDs::showSettings);
        MenuBarModel::setMacMainMenu (this, &appMenu);

        window->setVisible (true);
    }

    void shutdown() override
    {
        MenuBarModel::setMacMainMenu (nullptr);
        // The window owns the editor, so it goes before the processor in the holder.
        window = nullptr;
        holder = nullptr;
        properties.saveIfNeeded();
    }

    void systemRequestedQuit() override
    {
        if (holder != nullptr)
            holder->savePluginState();

        quit();
    }

    void getAllCommands (juce::Array<juce::CommandID>& ids) override
    {
        JUCEApplication::getAllCommands (ids);
        ids.add (CommandIDs::showSettings);
    }

    void getCommandInfo (juce::CommandID id, juce::ApplicationCommandInfo& info) override
    {
        if (id != CommandIDs::showSettings)
            return JUCEApplication::getCommandInfo (id, info);

        // juce::String reads a plain char* as ASCII, so the ellipsis must say it is UTF-8.
        info.setInfo (juce::String (juce::CharPointer_UTF8 ("Settings\xe2\x80\xa6")), "Choose the audio output and MIDI inputs", "App", 0);
        info.addDefaultKeypress (',', juce::ModifierKeys::commandModifier);
    }

    bool perform (const InvocationInfo& info) override
    {
        if (info.commandID != CommandIDs::showSettings)
            return JUCEApplication::perform (info);

        if (openSettingsPanel)
            openSettingsPanel();

        return true;
    }

private:
    // JUCE's standalone app opens no MIDI inputs, so held notes would do nothing until you turn one on. This
    // turns on each input the first time this run of the app sees it: at start, and when a device is connected.
    // An input you turn off in Settings stays off until the app restarts, as in Chord Name.
    void enableNewMidiInputs()
    {
        if (holder == nullptr)
            return;

        for (const auto& input : juce::MidiInput::getAvailableDevices())
        {
            if (seen.contains (input.identifier))
                continue;

            seen.add (input.identifier);
            holder->deviceManager.setMidiInputDeviceEnabled (input.identifier, true);
        }
    }

    // The app menu holds everything, so there are no other menus.
    juce::StringArray getMenuBarNames() override { return {}; }
    juce::PopupMenu getMenuForIndex (int, const juce::String&) override { return {}; }
    void menuItemSelected (int, int) override {}

    juce::ApplicationProperties properties;
    juce::ApplicationCommandManager commands;
    std::unique_ptr<juce::StandalonePluginHolder> holder;
    std::unique_ptr<MainWindow> window;
    juce::StringArray seen;
    juce::MidiDeviceListConnection connection = juce::MidiDeviceListConnection::make ([this] { enableNewMidiInputs(); });
};
} // namespace

// JUCE's standalone wrapper calls this when JUCE_USE_CUSTOM_PLUGIN_STANDALONE_APP is set.
juce::JUCEApplicationBase* juce_CreateApplication();
juce::JUCEApplicationBase* juce_CreateApplication()
{
    return new AmberApp();
}
