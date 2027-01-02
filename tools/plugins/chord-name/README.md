# Chord Name plugin

A plugin that shows the notes you hold and their chord name, such as `Am7/E`, from any MIDI device. It names chords with the same code as the Play tab on [Chords](https://music.charliegleason.com/chords) and the [Max for Live device](../../max/chord-name/).

It builds as VST3, AU, an experimental AU MIDI effect for Logic, and a standalone app, for macOS 12 or later. It makes no sound, and it sends on the MIDI it gets unchanged.

## Install

Download the `.dmg` from [Plugins](https://music.charliegleason.com/plugins) or the [releases](https://github.com/superhighfives/music/releases?q=chord-name-). Open it, then drag the app to Applications, the VST3 to VST3 Plug-Ins, and the AU and AU MIDI FX to AU Plug-Ins. Restart your host, or rescan its plug-ins.

## Use it

**Standalone app:** open **Chord Name** and play. No DAW is needed. The app turns on each MIDI input when it starts and when you connect a device. To turn one off, open **Settings** with the button at the top right or Cmd+,. Settings also lists your Bluetooth MIDI devices, and **Pair a Bluetooth MIDI device…** opens Apple's window to connect one. Chord Name makes no sound. The app still opens the system's default audio output, because it reads MIDI in its audio callback.

**Key and next chords:** under the name, Chord Name shows the key and three chords that often come next, such as **F IV**, **G V** and **Am vi** after C in C major. When Move is connected with an in-key layout, the key is the pads' **Key** and **Scale**. Otherwise Chord Name guesses it from the last eight chords you played, and marks it **AUTO**. [Amber](../amber/) shows the same suggestions, from the same code.

**Computer keyboard (standalone app only):** with **Keys** on, type as in Live: `A` to `;` play white keys from C, the row above plays black keys, and `Z` and `X` change the octave. Click the window first, so it gets the keys. In a host such as Live, Keys is hidden: use the host's own computer keyboard.

**Move in the standalone app:** with Live closed, Move's pads send pad numbers, not notes. When Move is connected, the app shows **Move layout**, **Key**, **Scale** and **Bottom left** settings, the same as on the [Chords](https://music.charliegleason.com/chords) page, and uses them to turn pads into notes. Match them to the page if you use both. The app can't light the pads. Turn Move's ports on or off in Settings.

**In Live:** Live hosts only instrument and audio effect plug-ins, so Chord Name is an instrument. Use it in one of two ways:

- In an Instrument Rack, on its own chain next to your instrument. Both chains get the same notes. Select your instrument, press Cmd+G, then drag Chord Name into the empty space under the instrument's chain.
- On its own MIDI track, with the track's input set to your MIDI device and monitoring on. To play an instrument on another track through it, set that track's **MIDI From** to the Chord Name track, then **Chord Name**.

A track can hold only one instrument, so if you drop Chord Name next to your instrument, it replaces it. The [Max for Live device](../../max/chord-name/) is a MIDI effect, so it can sit in front of your instrument.

**In Logic (experimental):** put **Chord Name MIDI FX** in a track's MIDI FX slot, in front of the instrument. It sends the notes on to the instrument. It has not been tested in Logic yet. If it doesn't work, use the AU instrument on its own track.

**In other hosts,** such as Bitwig or Reaper, add the VST3 or AU as an instrument. It sends on the MIDI it gets, so you can route its MIDI output to another instrument.

## Build

You need Xcode, CMake, Node and pnpm.

```sh
pnpm install
pnpm build
```

`pnpm build` builds the UI into `ui/dist/index.html`, then the plugin with CMake. The build copies the plugins into `~/Library/Audio/Plug-Ins`. The standalone app is in `build/ChordName_artefacts/Release/Standalone`.

CMake fetches JUCE 9.0.6. To use a local clone at that tag, add `-DFETCHCONTENT_SOURCE_DIR_JUCE=/path/to/JUCE` to the `cmake -S` command.

## Release

The plugin and the [Max for Live device](../../max/chord-name/) share one release, tagged `chord-name-<version>`. The site's [Plugins](https://music.charliegleason.com/plugins) page links to the files in the newest one.

Set the version in `project(CHORD_NAME VERSION …)` in `CMakeLists.txt`, and the notes in `notes.md`. Then **Actions > Release Chord Name > Run workflow**, on `main`, builds the `.dmg` and the Max device on n1, the Mac that [neon](https://github.com/superhighfives/neon) sets up. n1 signs and notarizes the `.dmg`, and the workflow publishes both files as the release `chord-name-<version>`. Turn off **notarize** to sign only, as a test; nothing is published then.

`pnpm release` does the same build on your Mac, with your Developer ID Application certificate and notarization credentials, stored once with `xcrun notarytool store-credentials notary --apple-id <Apple ID> --team-id <team ID>`. It writes `release/Chord-Name-<version>.dmg` and `release/chord-name.amxd`, and doesn't publish. Set `NOTARIZE=0` to skip notarization.

## How it works

- `Source/ChordName.cpp` records which notes are held, on the audio thread, without locks. It leaves the MIDI in the buffer, so the host gets it back. `CMakeLists.txt` builds it twice: as an instrument (`ChordName`), and as an AU MIDI effect (`ChordNameMIDIFX`). A timer sends them to the web view 30 times a second when they change.
- `ui/main.ts` names the notes with `nameHeld` from [`tools/music/music.ts`](../../music/music.ts). `ui/build.mjs` bundles it, the fonts and the logo into one HTML file, which the plugin serves to its web view.
- `Source/StandaloneApp.cpp` is the macOS app: a window with the system title bar, and Settings… in the app menu, which opens the UI's settings panel.
- `Source/WebViewMac.mm` makes the web view transparent until its page draws, so the window doesn't flash white.
- Pairing uses Apple's Bluetooth MIDI window. An app can't connect a device itself: on macOS 27, `MIDIBluetoothDriverActivateAllConnections` returns no error, but the driver never takes the device.
- `assets/logo.svg` is the site's section mark with three pads lit. `assets/icon.png` is the app icon, drawn from `assets/icon.svg`.
- `ui/fonts/` holds Instrument Sans and IBM Plex Mono, the site's fonts, under the SIL Open Font License (see the `OFL-*.txt` files).

## License

Chord Name is free software under the [GNU AGPLv3](LICENSE), the open source license of [JUCE](https://juce.com), which it is built on. That includes the chord code it bundles from [`tools/music/`](../../music/).
