# Chord Name: a plugin that shows the chord of the notes you hold, from any MIDI device.
# Builds VST3, AU and a standalone app. See README.md.
cmake_minimum_required(VERSION 3.22)
project(CHORD_NAME VERSION 0.1.0)

# JUCE is fetched at this tag. To use a local clone instead, configure with
# -DFETCHCONTENT_SOURCE_DIR_JUCE=/path/to/JUCE (checked out at the same tag).
include(FetchContent)
FetchContent_Declare(JUCE
    GIT_REPOSITORY https://github.com/juce-framework/JUCE.git
    GIT_TAG 9.0.6
    GIT_SHALLOW TRUE)
FetchContent_MakeAvailable(JUCE)

# Live hosts only instrument and audio effect plug-ins, so Chord Name is an instrument:
# it takes MIDI in and outputs silence. See README.md for how to use it next to a real instrument.
juce_add_plugin(ChordName
    COMPANY_NAME superhighfives
    PLUGIN_MANUFACTURER_CODE Shfv
    PLUGIN_CODE Chnm
    FORMATS AU VST3 Standalone
    PRODUCT_NAME "Chord Name"
    IS_SYNTH TRUE
    NEEDS_MIDI_INPUT TRUE
    NEEDS_MIDI_OUTPUT FALSE
    IS_MIDI_EFFECT FALSE
    NEEDS_WEB_BROWSER TRUE
    NEEDS_CURL FALSE
    ICON_BIG assets/icon.png
    # Settings opens Apple's Bluetooth MIDI window. Without this text, macOS stops the app when it asks for Bluetooth.
    BLUETOOTH_PERMISSION_ENABLED TRUE
    BLUETOOTH_PERMISSION_TEXT "Chord Name uses Bluetooth to connect to Bluetooth MIDI keyboards and controllers."
    COPY_PLUGIN_AFTER_BUILD TRUE)

# The UI is one HTML file, built from ui/ by `pnpm build:ui`.
juce_add_binary_data(ChordNameUI SOURCES ui/dist/index.html)

target_sources(ChordName PRIVATE Source/ChordName.cpp)

# On macOS the standalone app is our own (Source/StandaloneApp.cpp): a window with the system title bar, and
# Settings… in the app menu. Other systems use JUCE's standard app.
if(APPLE)
    target_sources(ChordName PRIVATE Source/StandaloneApp.cpp Source/WebViewMac.mm)
    target_compile_definitions(ChordName PUBLIC JUCE_USE_CUSTOM_PLUGIN_STANDALONE_APP=1)
endif()

target_compile_definitions(ChordName
    PUBLIC
        JUCE_WEB_BROWSER=1
        JUCE_USE_CURL=0
        JUCE_VST3_CAN_REPLACE_VST2=0)

target_link_libraries(ChordName
    PRIVATE
        ChordNameUI
        juce::juce_audio_utils
        juce::juce_gui_extra
    PUBLIC
        juce::juce_recommended_config_flags
        juce::juce_recommended_lto_flags
        juce::juce_recommended_warning_flags)
