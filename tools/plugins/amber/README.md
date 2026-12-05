# Amber

An ambient noise maker. It mixes colored noise, tuned drones, tape hiss and vinyl crackle, then sends them through wow and flutter, a tape echo and a reverb. Every sound is made in code, so there are no samples.

It builds as VST3, AU and a standalone app, for macOS 12 or later. It is an instrument, so Live can host it.

## Use it

Amber plays as soon as it loads. Before you play, the drones rest on **Root**, its fifth and its octave, at the **Rest** level. Play up to four notes and the drones glide to them and swell up. **Swell** sets how long that takes.

With **Hold** on (the default), the drones stay on the last notes you played after you let go. A note played with no other keys down starts a new chord, and notes played over it join it. Let go of some keys and keep the rest down for a second, and the chord drops the ones you let go. Let go of all of them together and the whole chord stays. A host's All Notes Off, such as when its transport stops, keeps the chord. Turn **Hold** off to go back to rest, and to make the drones fall back to rest each time you let go. The sustain pedal holds notes too.

- **Drones:** **Harmonics** adds upper partials that each breathe at their own slow rate. **Detune** spreads the left and right oscillators apart, and each one drifts a little. **Drone tone** is a low-pass filter.
- **Noise:** **Color** moves from white through pink to brown at about the same loudness. **Noise tone** is a low-pass filter.
- **Tape:** **Hiss** and **Crackle** add their layers. **Wow** bends the pitch of everything slowly, with a little fast flutter, and also moves the echo's tape.
- **Space:** a tape echo with **Echo time**, **Feedback** and **Echo** level. The repeats lose lows and highs on each pass, and the right channel repeats at three quarters of the time. **Reverb** sets the reverb level. **Output** is the level after all of it, and a soft clip keeps it under full scale.

The window shows the controls as knobs, in the same three banks Push shows (below). Drag a knob up or down (hold Shift for finer steps), use the arrow keys, or double-click it to reset it. Hosts can automate every control.

The header shows the chord the drones play as Chord Name shows it, but smaller: the root, the quality in amber and any bass note, such as **Am7/E**, then a chip for each note, with the bass note's chip outlined. Two notes show as an interval after the lower note, such as **D minor 3rd**. The keyboard under the knobs lights the drones' notes: softly while they rest, fully while notes are held. Click a key to play it.

**Keys:** with **Keys** on, type as in Live: `A` to `;` play white keys from C, the row above plays black keys, and `Z` and `X` change the octave. Click the window first, so it gets the keys. Amber saves Keys and its octave with your set.

**Standalone app:** open **Amber**. It turns on each MIDI input when it starts and when you connect a device. **Settings** (the button at the top right, or Cmd+,) chooses the audio output and turns MIDI inputs on or off, like Chord Name's. It also lists your Bluetooth MIDI devices, and **Pair a Bluetooth MIDI device…** opens Apple's window to connect one.

**In Live:** put Amber on a MIDI track. To change the drones, play notes into it or play a clip.

**With Push:** select Amber's track, and Push shows its controls on the encoders in three banks of 8. Live sets these up on its own for plug-ins with fewer than 32 parameters, in the plug-in's order, so Amber orders its parameters as banks:

1. **Mix:** Drones, Noise, Hiss, Crackle, Wow, Echo, Reverb, Output.
2. **Drones:** Root, Hold, Swell, Rest, Harmonics, Detune, Drone tone, Noise tone.
3. **Character:** Color, Echo time, Feedback.

## Build

You need Xcode, CMake, Node and pnpm.

```sh
pnpm install
pnpm build
pnpm test
```

`pnpm build` builds the UI into `ui/dist/index.html`, then the plugin with CMake. The build copies the plugins into `~/Library/Audio/Plug-Ins`. The standalone app is in `build/Amber_artefacts/Release/Standalone`.

`pnpm test` renders the engine offline and checks that the default sound is in range, that the noise colors match in level, that notes swell the drones, the pedal holds them and Hold keeps the last chord, that the loudest settings stay finite and under full scale, and that zero levels are silent. Give the test binary a folder, such as `build/AmberRender_artefacts/Release/AmberRender renders`, and it also writes each render as a WAV.

To check the AU, run `auval -v aumu Ambr Shfv` in a Terminal window.

CMake fetches JUCE 9.0.6. To use a local clone at that tag, add `-DFETCHCONTENT_SOURCE_DIR_JUCE=/path/to/JUCE` to the `cmake -S` command.

## Release

Releases are tagged `amber-<version>`.

1. Set the version in `project(AMBER VERSION …)` in `CMakeLists.txt`.
2. Store notarization credentials once. This asks for an [app-specific password](https://support.apple.com/en-us/102654):
   ```sh
   xcrun notarytool store-credentials notary --apple-id <Apple ID> --team-id <team ID>
   ```
3. Run `pnpm release`. It builds for Apple silicon and Intel, runs the render test, signs with your Developer ID Application certificate, and notarizes. It writes `release/Amber-<version>.dmg`. Set `NOTARIZE=0` to skip notarization for a local test.
4. Publish the file:
   ```sh
   gh release create amber-<version> release/Amber-<version>.dmg --title "Amber <version>" --notes "…"
   ```

## How it works

- `Source/Engine.h` makes the sound. It allocates only in `prepare()`, so its `process()` is safe on the audio thread. Notes apply at the start of each block, because slow swells don't need sample-accurate timing.
- `Source/Amber.cpp` holds the parameters, turns MIDI into held notes, and serves the UI. The UI sends gestures through the parameters, so host automation and the UI stay in step. Notes played with Keys reach the audio thread as bits in two atomic words, without locks. In the standalone app, the editor sends the audio outputs, MIDI inputs and Bluetooth MIDI devices to the settings panel once a second.
- `ui/main.ts` draws the knob banks, the keyboard and the chord name, plays Keys, and draws the settings panel. The keyboard, Keys and the panel work like Chord Name's, and the chord name uses `nameHeld` from [`tools/music/music.ts`](../../music/music.ts). `ui/build.mjs` bundles it, the fonts and the logo into one HTML file, which the plugin serves to its web view.
- `Source/StandaloneApp.cpp` is the macOS app: a window with the system title bar, and Settings… in the app menu.
- `Source/WebViewMac.mm` makes the web view transparent until its page draws, so the window doesn't flash white.
- `tests/render.cpp` is the render test.
- `assets/logo.svg` is the site's section mark in amber, with three drones. `assets/icon.png` is the app icon, drawn from `assets/icon.svg`.
- `ui/fonts/` holds Instrument Sans and IBM Plex Mono, the site's fonts, under the SIL Open Font License (see the `OFL-*.txt` files).

## License

Amber is free software under the [GNU AGPLv3](LICENSE), the open source license of [JUCE](https://juce.com), which it is built on. That includes the chord code it bundles from [`tools/music/`](../../music/).
