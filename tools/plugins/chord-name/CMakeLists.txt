# Chord Name: a plugin that shows the chord of the notes you hold, from any MIDI device.
# Builds VST3, AU and a standalone app. See README.md.
cmake_minimum_required(VERSION 3.22)
# The oldest macOS that Chord Name runs on. Without it, the build runs only on the macOS that built it.
# It must come before project(). It is not a cache variable, so it also applies to an existing build folder.
set(CMAKE_OSX_DEPLOYMENT_TARGET 12.0)
project(CHORD_NAME VERSION 1.1.0)

# Copy the plugins into ~/Library/Audio/Plug-Ins after each build. release.sh turns it off.
option(CHORD_NAME_INSTALL "Copy the plugins into ~/Library/Audio/Plug-Ins after a build" ON)

# JUCE is fetched at this tag. To use a local clone instead, configure with
# -DFETCHCONTENT_SOURCE_DIR_JUCE=/path/to/JUCE (checked out at the same tag).
include(FetchContent)
FetchContent_Declare(JUCE
    GIT_REPOSITORY https://github.com/juce-framework/JUCE.git
    GIT_TAG 9.0.6
    GIT_SHALLOW TRUE)
FetchContent_MakeAvailable(JUCE)

# Live hosts only instrument and audio effect plug-ins, so Chord Name is an instrument: it takes MIDI in,
# outputs silence, and sends the MIDI on unchanged. See README.md for how to use it next to a real instrument.
# COMPANY_NAME is the vendor name that hosts show. Hosts know the plugin by its codes, so a new name keeps saved sets
# working. BUNDLE_ID is set because JUCE otherwise makes it from COMPANY_NAME.
juce_add_plugin(ChordName
    COMPANY_NAME "Super High Fives"
    PLUGIN_MANUFACTURER_CODE Shfv
    PLUGIN_CODE Chnm
    FORMATS AU VST3 Standalone
    PRODUCT_NAME "Chord Name"
    BUNDLE_ID com.superhighfives.ChordName
    IS_SYNTH TRUE
    NEEDS_MIDI_INPUT TRUE
    NEEDS_MIDI_OUTPUT TRUE
    IS_MIDI_EFFECT FALSE
    NEEDS_WEB_BROWSER TRUE
    NEEDS_CURL FALSE
    ICON_BIG assets/icon.png
    # Settings opens Apple's Bluetooth MIDI window. Without this text, macOS stops the app when it asks for Bluetooth.
    BLUETOOTH_PERMISSION_ENABLED TRUE
    BLUETOOTH_PERMISSION_TEXT "Chord Name uses Bluetooth to connect to Bluetooth MIDI keyboards and controllers."
    COPY_PLUGIN_AFTER_BUILD ${CHORD_NAME_INSTALL})

# Experimental, and not yet tested in Logic: the same plugin as an AU MIDI effect, for Logic's MIDI FX slot.
# It passes the notes on to the instrument after it. JUCE builds one kind of plugin per target, so it is a
# second target from the same source.
# Live can't load MIDI effect plug-ins; use the Max for Live device there.
juce_add_plugin(ChordNameMIDIFX
    COMPANY_NAME "Super High Fives"
    PLUGIN_MANUFACTURER_CODE Shfv
    PLUGIN_CODE Chmf
    FORMATS AU
    PRODUCT_NAME "Chord Name MIDI FX"
    BUNDLE_ID com.superhighfives.ChordNameMIDIFX
    IS_SYNTH FALSE
    NEEDS_MIDI_INPUT TRUE
    NEEDS_MIDI_OUTPUT TRUE
    IS_MIDI_EFFECT TRUE
    NEEDS_WEB_BROWSER TRUE
    NEEDS_CURL FALSE
    COPY_PLUGIN_AFTER_BUILD ${CHORD_NAME_INSTALL})

# The UI is one HTML file, built from ui/ by `pnpm build:ui`.
juce_add_binary_data(ChordNameUI SOURCES ui/dist/index.html)

# On macOS the standalone app is our own (Source/StandaloneApp.cpp): a window with the system title bar, and
# Settings… in the app menu. Other systems use JUCE's standard app.
if(APPLE)
    target_sources(ChordName PRIVATE Source/StandaloneApp.cpp)
    target_compile_definitions(ChordName PUBLIC JUCE_USE_CUSTOM_PLUGIN_STANDALONE_APP=1)
endif()

foreach(plugin ChordName ChordNameMIDIFX)
    target_sources(${plugin} PRIVATE Source/ChordName.cpp)
    if(APPLE)
        target_sources(${plugin} PRIVATE Source/WebViewMac.mm)
    endif()

    target_compile_definitions(${plugin}
        PUBLIC
            JUCE_WEB_BROWSER=1
            JUCE_USE_CURL=0
            JUCE_VST3_CAN_REPLACE_VST2=0)

    target_link_libraries(${plugin}
        PRIVATE
            ChordNameUI
            juce::juce_audio_utils
            juce::juce_gui_extra
        PUBLIC
            juce::juce_recommended_config_flags
            juce::juce_recommended_lto_flags
            juce::juce_recommended_warning_flags)
endforeach()
