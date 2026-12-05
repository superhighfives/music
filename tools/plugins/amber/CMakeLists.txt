# Amber: an ambient noise maker. Colored noise, tuned drones, tape hiss and crackle, through a tape echo.
# Builds VST3, AU and a standalone app. See README.md.
cmake_minimum_required(VERSION 3.22)
# The oldest macOS that Amber runs on. Without it, the build runs only on the macOS that built it.
# It must come before project(). It is not a cache variable, so it also applies to an existing build folder.
set(CMAKE_OSX_DEPLOYMENT_TARGET 12.0)
project(AMBER VERSION 0.1.0)

# Copy the plugins into ~/Library/Audio/Plug-Ins after each build. release.sh turns it off.
option(AMBER_INSTALL "Copy the plugins into ~/Library/Audio/Plug-Ins after a build" ON)

# JUCE is fetched at this tag. To use a local clone instead, configure with
# -DFETCHCONTENT_SOURCE_DIR_JUCE=/path/to/JUCE (checked out at the same tag).
include(FetchContent)
FetchContent_Declare(JUCE
    GIT_REPOSITORY https://github.com/juce-framework/JUCE.git
    GIT_TAG 9.0.6
    GIT_SHALLOW TRUE)
FetchContent_MakeAvailable(JUCE)

# Amber is an instrument, so Live can host it. It plays as soon as it loads. Held notes tune the drones.
# Hosts know the plugin by its codes, so do not change them after a release.
juce_add_plugin(Amber
    COMPANY_NAME "Super High Fives"
    PLUGIN_MANUFACTURER_CODE Shfv
    PLUGIN_CODE Ambr
    FORMATS AU VST3 Standalone
    PRODUCT_NAME "Amber"
    BUNDLE_ID com.superhighfives.Amber
    IS_SYNTH TRUE
    NEEDS_MIDI_INPUT TRUE
    NEEDS_MIDI_OUTPUT FALSE
    IS_MIDI_EFFECT FALSE
    NEEDS_WEB_BROWSER TRUE
    NEEDS_CURL FALSE
    ICON_BIG assets/icon.png
    # Settings opens Apple's Bluetooth MIDI window. Without this text, macOS stops the app when it asks for Bluetooth.
    BLUETOOTH_PERMISSION_ENABLED TRUE
    BLUETOOTH_PERMISSION_TEXT "Amber uses Bluetooth to connect to Bluetooth MIDI keyboards and controllers."
    COPY_PLUGIN_AFTER_BUILD ${AMBER_INSTALL})

# The UI is one HTML file, built from ui/ by `pnpm build:ui`.
juce_add_binary_data(AmberUI SOURCES ui/dist/index.html)

target_sources(Amber PRIVATE Source/Amber.cpp)

# On macOS the standalone app is our own (Source/StandaloneApp.cpp): a window with the system title bar, and
# Settings… in the app menu. Other systems use JUCE's standard app.
if(APPLE)
    target_sources(Amber PRIVATE Source/StandaloneApp.cpp Source/WebViewMac.mm)
    target_compile_definitions(Amber PUBLIC JUCE_USE_CUSTOM_PLUGIN_STANDALONE_APP=1)
endif()

target_compile_definitions(Amber
    PUBLIC
        JUCE_WEB_BROWSER=1
        JUCE_USE_CURL=0
        JUCE_VST3_CAN_REPLACE_VST2=0)

target_link_libraries(Amber
    PRIVATE
        AmberUI
        juce::juce_audio_utils
        juce::juce_gui_extra
    PUBLIC
        juce::juce_recommended_config_flags
        juce::juce_recommended_lto_flags
        juce::juce_recommended_warning_flags)

# The render test: renders the engine offline and checks its levels and limits. `pnpm test` runs it.
juce_add_console_app(AmberRender)
target_sources(AmberRender PRIVATE tests/render.cpp)
target_compile_definitions(AmberRender PRIVATE JUCE_WEB_BROWSER=0 JUCE_USE_CURL=0)
target_link_libraries(AmberRender
    PRIVATE
        juce::juce_audio_formats
    PUBLIC
        juce::juce_recommended_config_flags
        juce::juce_recommended_warning_flags)
