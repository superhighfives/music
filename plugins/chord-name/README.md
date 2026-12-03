# Chord Name plugin

A plugin that shows the notes you hold and their chord name, such as `Am7/E`, from any MIDI device. It names chords with the same code as the Play tab on [Chords](https://music.charliegleason.com/chords) and the [Max for Live device](../../max/chord-name/).

It builds as VST3, AU and a standalone app. It makes no sound.

## Use it

**Standalone app:** open **Chord Name** and play. No DAW is needed. The app turns on each MIDI input when it starts and when you connect a device. To turn one off, use **Options → Audio/MIDI Settings**. Move's ports stay off, because with Live closed they send pad numbers, not notes.

**In Live:** Live hosts only instrument and audio effect plug-ins, so Chord Name is an instrument. Use it in one of two ways:

- In an Instrument Rack, on its own chain next to your instrument. Both chains get the same notes. Select your instrument, press Cmd+G, then drag Chord Name into the empty space under the instrument's chain.
- On its own MIDI track, with the track's input set to your MIDI device and monitoring on.

A track can hold only one instrument, so if you drop Chord Name next to your instrument, it replaces it. The [Max for Live device](../../max/chord-name/) is a MIDI effect, so it can sit in front of your instrument.

**In other hosts,** such as Logic, Bitwig or Reaper, add it as an instrument on a track that gets your MIDI.

## Build

You need Xcode, CMake, Node and pnpm.

```sh
pnpm install
pnpm build
```

`pnpm build` builds the UI into `ui/dist/index.html`, then the plugin with CMake. The build copies the plugins into `~/Library/Audio/Plug-Ins`. The standalone app is in `build/ChordName_artefacts/Release/Standalone`.

CMake fetches JUCE 9.0.6. To use a local clone at that tag, add `-DFETCHCONTENT_SOURCE_DIR_JUCE=/path/to/JUCE` to the `cmake -S` command.

## How it works

- `Source/ChordName.cpp` records which notes are held, on the audio thread, without locks. A timer sends them to the web view 30 times a second when they change.
- `ui/main.ts` names the notes with `nameHeld` from `web/src/chords/lib/music.ts`. `ui/build.mjs` bundles it into one HTML file, which the plugin serves to its web view.

## License

JUCE is licensed under the AGPLv3 or a commercial licence. This plugin has no release yet, and its license is not decided.
