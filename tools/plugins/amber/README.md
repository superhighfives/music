# Amber

An ambient noise maker. It mixes colored noise, tuned drones, tape hiss, vinyl crackle and found sounds (a stick scraped across a cymbal, footsteps, a music box in the next room, chimes), then sends them through wow and flutter, a tape echo and a reverb. Every sound is made in code, so there are no samples, and nothing plays the same way twice.

It builds as VST3, AU and a standalone app, for macOS 12 or later. It is an instrument, so Live can host it.

## Use it

Amber is silent until you play. Play up to four notes and the drones swell up on them, with the noise, tape and found sounds around them. **Swell** sets how long that takes. Play other notes and the drones slide to them. **Glide** sets how long the slide takes, from 0 (a jump) to 10 seconds.

With **Hold** on (the default), the drones stay on the last notes you played after you let go. A note played with no other keys down starts a new chord, and notes played over it join it. Let go of some keys and keep the rest down for a second, and the chord drops the ones you let go. Let go of all of them together and the whole chord stays. A host's All Notes Off, such as when its transport stops, keeps the chord. Turn **Hold** off to let the chord go, and to make everything fade out each time you let go, leaving the echo and reverb to ring out. The sustain pedal holds notes too.

- **Drones:** **Harmonics** adds upper partials that each breathe at their own slow rate. **Detune** spreads the left and right oscillators apart, and each one drifts a little. **Drone tone** is a low-pass filter.
- **Noise:** **Color** moves from white through pink to brown at about the same loudness. **Noise tone** is a low-pass filter.
- **Tape:** **Hiss** and **Crackle** add their layers. Noise and Hiss are quiet beds under the drones and found sounds: their full turn is a touch, not a wall. **Wow** bends the pitch of everything slowly, with a little fast flutter, and also moves the echo's tape.
- **Found:** sounds that happen now and then, at the level of **Found**. Each one's knob sets how loud and how often: **Scrape** is a stick drawn across a cymbal, tuned near the chord; **Steps** is someone walking through an echo chamber, at the tempo when it's a walking pace; **Melody** is a music box in the next room, improvising swung phrases from the chord's notes at the tempo; **Glass** is chimes in a gust, tuned to the chord. **Distance** moves them from close by to the next room, muffled through the wall and mostly reverb.
- **Movement:** **Drift** lets the drones' and noise's tone, the drones' panning and their levels wander slowly. Each Amber wanders its own way. **Width** sets the stereo width, from mono to extra wide. Below 150 Hz Amber is always mono, so the low end stays solid in a mix.
- **Space:** a tape echo with **Echo time**, **Feedback** and **Echo** level. The repeats lose lows and highs on each pass, and the right channel repeats at three quarters of the time. **Sync** sets the echo in notes at the host's tempo, such as **1/8 D**, in place of Echo time, which dims and shows the time Sync sets. The standalone app has no host, so it shows **Tempo** in the header: click the number to type one. **Reverb** sets the reverb level, and **Size** the room, from a small room to a vast hall: early reflections, then a long tail that shimmers rather than rings. **Output** is the level after all of it, and a soft clip keeps it under full scale.
- **Low cut** and **High cut:** gentle (12 dB per octave) filters on everything Amber sends out, after the reverb, to fit it into a mix. Each reaches from 20 Hz (High cut) or up to 2 kHz (Low cut); they're open at 20 Hz and 20 kHz. The window draws them as one graph of the response they make, with a handle at each cut that can't be dragged past the other.

The window shows the controls in the same four banks Push shows (below), mostly as knobs. A few draw what they do instead, in their own slots: Swell and Glide as the level rising and the pitch sliding when a chord plays; Noise tone and Color as the noise's spectrum (drag across for the tone, down for darker); Echo time, Sync and Feedback as the repeats fading out (Sync is a menu); Low cut and High cut as their response; Width as the stereo image. Drag a handle in a drawing (pressing anywhere on it takes the nearest handle), or use the arrow keys on it. Drag a knob up or down (hold Shift for finer steps), use the arrow keys, or double-click it to reset it. To type a value, click the number under a knob, type, and press Enter (Escape cancels). Values are in the control's units, and a `k` multiplies by 1000, so `900`, `1.2k` and `-6` all work, as does `250 ms` for a time in seconds. Hosts can automate every control.

**Presets:** the menu next to the name holds 13 presets, from **Default** (warm, with slow tape wow and a few found sounds) and **Static**, through **Next Room**, **Echo Chamber** and **Bowed Metal**, which each feature a found sound, to **Only Noise**. Hosts that show a plug-in's programs list them too. A preset sets every control but **Hold**, which is about playing, and leaves the scale alone. After you change a control, an amber asterisk appears after the preset's name, as in **Shimmer\***; choose the preset again to go back to it.

The header shows the chord the drones play as Chord Name shows it, but smaller: the root, the quality in amber and any bass note, such as **Am7/E**, then a chip for each note, with the bass note's chip outlined. Two notes show as an interval after the lower note, such as **D minor 3rd**. The keyboard under the knobs lights the drones' notes. Click a key to play it.

**Key and next chords:** after the chord, the header shows three chords that often come next in the key, such as **F IV**, **G V** and **Am vi** after C in C major. Click one to play it. It's voiced with its root as close as it gets to the current bass, so the drones slide as little as they can. The **Key** and **Scale** menus, at the top right, set the key, with the same choices as Live's Scale. Plug-ins can't read Live's Scale, so on **Auto** (the default) Amber guesses a major or minor key from the last eight chords, shows its guess, such as **Auto · C major**, and hides **Scale**. To match Live's Scale, or to choose for yourself, pick a key; **Scale** starts at the one Auto guessed. In scales without seven notes, such as pentatonics, the next chords are the scale's own triads, by how strongly their root moves on. The scale changes no sound, so it isn't one of the controls Push shows; Amber saves it with your set. Chord Name shows the same suggestions, from the same code.

**Computer keyboard (standalone app only):** the keyboard button at the top right turns it on, and shows the octave while it is on. Then type as in Live: `A` to `;` play white keys from C, the row above plays black keys, and `Z` and `X` change the octave. Click the window first, so it gets the keys. Amber saves whether it is on, and its octave. In a host such as Live, the button is hidden: use the host's own computer keyboard.

**Standalone app:** open **Amber**. It turns on each MIDI input when it starts and when you connect a device. **Settings** (the button at the top right, or Cmd+,) chooses the audio output and turns MIDI inputs on or off, like Chord Name's. It also lists your Bluetooth MIDI devices, and **Pair a Bluetooth MIDI device…** opens Apple's window to connect one.

**In Live:** put Amber on a MIDI track. To change the drones, play notes into it or play a clip.

**With Push:** select Amber's track, and Push shows its controls on the encoders in four banks of 8. Live sets these up on its own for plug-ins with fewer than 32 parameters, in the plug-in's order, so Amber has 30, ordered as banks:

1. **Mix:** Drones, Noise, Hiss, Crackle, Found, Echo, Reverb, Output.
2. **Sound:** Hold, Swell, Glide, Harmonics, Detune, Drone tone, Noise tone, Color.
3. **Found:** Scrape, Steps, Melody, Glass, Distance, Drift, Wow, Width.
4. **Space:** Echo time, Sync, Feedback, Size, Low cut, High cut, then **Program**, which Live adds to choose a preset.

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

Set the version in `project(AMBER VERSION …)` in `CMakeLists.txt`, and the notes in `notes.md`. Then **Actions > Release Amber > Run workflow**, on `main`, builds the `.dmg` on n1, the Mac that [neon](https://github.com/superhighfives/neon) sets up. The build runs the render test. n1 signs and notarizes it, and the workflow publishes it as the release `amber-<version>`. Turn off **notarize** to sign only, as a test; nothing is published then.

`pnpm release` does the same build on your Mac, with your Developer ID Application certificate and notarization credentials, stored once with `xcrun notarytool store-credentials notary --apple-id <Apple ID> --team-id <team ID>`. It writes `release/Amber-<version>.dmg`, and doesn't publish. Set `NOTARIZE=0` to skip notarization.

## How it works

- `Source/Found.h` makes the found sounds, and `Source/Space.h` the reverb: a feedback delay network of eight slowly moving delay lines, after early reflections. `Source/Engine.h` mixes them in.
- `Source/Engine.h` makes the sound. It allocates only in `prepare()`, so its `process()` is safe on the audio thread. Notes apply at the start of each block, because slow swells don't need sample-accurate timing.
- `Source/Amber.cpp` holds the parameters, turns MIDI into held notes, and serves the UI. The UI sends gestures through the parameters, so host automation and the UI stay in step. Notes played with Keys reach the audio thread as bits in two atomic words, without locks. In the standalone app, the editor sends the audio outputs, MIDI inputs and Bluetooth MIDI devices to the settings panel once a second. The presets are a table in the same file. The last one applied is saved with the state, and restoring it doesn't apply it, so a host that restores its program after the state keeps your edits.
- `ui/main.ts` draws the knob banks, the keyboard and the chord name, plays Keys, and draws the settings panel. The keyboard, Keys and the panel work like Chord Name's, and the chord name uses `nameHeld` from [`tools/music/music.ts`](../../music/music.ts). The key guess and the next chords are `guessKey` and `suggestNext` from the same file. Notes played from a suggestion go to the plugin with the Keys notes, and last at least 150 ms, so the audio thread, which reads them once per block, hears a quick click. `ui/build.mjs` bundles it, the fonts and the logo into one HTML file, which the plugin serves to its web view.
- `Source/StandaloneApp.cpp` is the macOS app: a window with the system title bar, and Settings… in the app menu.
- `Source/WebViewMac.mm` makes the web view transparent until its page draws, so the window doesn't flash white.
- `tests/render.cpp` is the render test.
- `assets/logo.svg` is the site's section mark in amber, with three drones. `assets/icon.png` is the app icon, drawn from `assets/icon.svg`.
- `ui/fonts/` holds Instrument Sans and IBM Plex Mono, the site's fonts, under the SIL Open Font License (see the `OFL-*.txt` files).

## License

Amber is free software under the [GNU AGPLv3](LICENSE), the open source license of [JUCE](https://juce.com), which it is built on. That includes the chord code it bundles from [`tools/music/`](../../music/).
