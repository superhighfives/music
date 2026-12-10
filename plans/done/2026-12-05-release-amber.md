---
title: Release Amber
status: Complete
created: 2026-12-05
updated: 2026-12-10
---

# Release Amber

## Goal

Release Amber 1.0.0 as a signed and notarized download, and list it on the site's `/plugins` page next to Chord Name.

## Context

Amber is an ambient noise maker (VST3, AU and standalone app) in `tools/plugins/amber/`. Its README covers how it works, the build, the tests and the release steps.

- The work is on the `amber-plugin` branch. It is not merged into `main`, and there is no PR.
- **Tested:** the render test (`pnpm test`), auval, the UI in a browser with a mock backend, and signing with `NOTARIZE=0`.
- **Not tested:**
  - the sound by ear
  - the Push encoders on hardware
  - the standalone settings panel (output, inputs, Bluetooth)
  - dragging the knobs in the real web view
- The site's `/plugins/<id>.dmg` links go to the newest GitHub release with the tag prefix `<id>-` (`web/src/releases.ts`). Amber's tags are `amber-<version>`.

Notes for this work:

- `juce::String` reads a plain `char*` as ASCII. Wrap text with non-ASCII characters, such as "…" or "–", in `juce::CharPointer_UTF8`.
- Run auval in a Terminal window: `auval -v aumu Ambr Shfv`. If it says it "didn't find the component" after a build, run `killall -9 AudioComponentRegistrar` and try again.
- cmake comes from mise, which has 3.30.9 installed but no version set. Run builds with `MISE_CMAKE_VERSION=3.30.9`, or set it once with `mise use -g cmake@3.30.9`.
- Live shows the parameters on Push in the order of `createLayout()` in `Source/Amber.cpp`. Keep the bank list in Amber's README in step with it.

## Approach

Test on real hardware first. Fix what that finds, then follow the release steps in Amber's README, then add Amber to the site.

### Changes from the first run in Live (2026-12-05)

The first run in Live led to five changes before release:

- **Silent until played.** The drones play nothing until a note is held. The noise layers still play. Rest and Root go, because they only set the rest chord.
- **Glide.** The pitch slide gets its own control. Until now it was 0.3 × Swell, clamped to 0.05–3 s.
- **Key and next-chord suggestions.** A **Key** control (Auto, or C major to B minor) replaces Root, and Glide replaces Rest, so there are still three banks of 8. Plug-ins can't read Live's Scale, so Auto guesses the key from the recent chords, and you can set it by hand to override. After the chord, the header shows the key and three likely next chords. Clicking one plays it. The key guess and the suggestions go in `tools/music/music.ts`, so Chord Name shows them too. Chord Name uses its own Key and Scale for in-key layouts, and guesses the key when the layout is chromatic.
- **Presets.** About 10 presets in code. They go in a menu in the header and in the host's program list. They leave Key and Hold alone.
- **Typing values.** Click a knob's number to type a new value, such as `600`, `1.2k`, `-6` or `250 ms`. Enter sets it, Escape cancels.

### Second round (2026-12-05)

- **Key moves to the header**, as a menu next to Keys: Auto (shows its guess, such as "Auto · C major") or a key. It is state saved with the set, not a parameter, so Push doesn't show it. Plug-ins still can't read Live's Scale, so this is the "choose a key, yes or no" toggle.
- **Presets:** Amber (now Default) takes Warm Tape's sound (and becomes the defaults), Warm Tape goes, and Rain on Glass becomes Static. 10 presets.
- **Low cut and High cut** on the output, after the reverb (12 dB per octave). Color moves to bank 2, and bank 3 is Echo time, Feedback, Low cut, High cut.
- **Proposed, then built in the third round:** a wider palette (found sounds), a better reverb and more mix tools.

### Third round (2026-12-05): for 1.0

- **Key** is two menus, a root and a scale, as Live's Scale shows them. Auto (the default) hides the scale menu. The key lives in the UI's saved settings, not the plugin. `SCALES` in `tools/music/music.ts` is now Live 12's full list, in its order (the web Chords page and Chord Name get it too), and `suggestNext` works in every scale: seven-note scales as before, others with their own in-scale triads, by root motion.
- **Silent until played, everything:** noise, hiss, crackle and the found sounds follow the drones (a "bed" envelope over the swell time), so with Hold off Amber fades out when you let go. This reverses "noise is fine" from the first round, at the user's request.
- **Found sounds** (`Source/Found.h`): Scrape, Steps, Melody (a music box from the chord, at the host's tempo), Glass. Each level sets loudness and rate. Distance sets the wall low-pass and the reverb send; Steps and Melody start farther off.
- **Reverb** (`Source/Space.h`): an 8-line modulated FDN with early reflections and Size, in place of juce::Reverb.
- **Mix tools:** Drift (seeded per instance), Width (side below 150 Hz always mono), Sync (echo in notes at the host tempo). The sidechain duck was left out: Live's Compressor does it better, and it would have taken Amber past 31 parameters.
- **Banks:** four, 30 parameters plus Program, under Live's 32. Wow moved to the Found bank.
- **Presets:** 13, adding Next Room, Echo Chamber and Bowed Metal.
- **Header:** the preset, Key │ Scale, Tempo (standalone only), the computer keyboard (an icon, with the octave while on) and Settings share one chip style: hover, a keyboard-only focus ring, no press scale. An edited preset shows an amber asterisk. When Sync is on, Echo time dims and shows the synced time.
- **Drawn controls:** some controls draw what they do in place of a dial, in their own Push slots, as tall as a dial with names and values underneath: Swell and Glide (level rise and pitch slide on one time axis), Echo time, Sync and Feedback (the repeats; drag across for time, up and down for feedback; Sync is a menu, and with Sync on only feedback moves), Low cut and High cut (the response, +3 to -24 dB; the handles can't cross in the UI, but automation can), and Width (a stereo image in the dial). Pictures fade out at the sides and fill with a gradient.
- **Quieter beds (2026-12-08):** Noise's full turn is 5% of its old range and Hiss's 30%, where they were useful, and the presets were moved to match (most noisy presets now sit at 100%). High cut reaches down to 20 Hz. Noise tone and Color are drawn as the noise's spectrum. Keys (the computer keyboard) shows only in the standalone app, in Amber and Chord Name. The Amber preset becomes Default, so the header no longer reads "Amber Amber". The .dmg's Read me describes Amber as it is now.

## Tasks

- [x] Silent until played; Glide; Key in place of Root and Rest (engine, parameters, render test, README bank list).
- [x] Type a value by clicking its number.
- [x] Presets.
- [x] Key guess and next-chord suggestions in `music.ts`, with tests; show them in Amber (click to play) and Chord Name.
- [x] Key in the header as state; Amber and Static presets; Low cut and High cut (render test).
- [x] Key root and scale menus, Live's scales, suggestions in every scale; found sounds, reverb, Drift, Width, Sync, the bed; 13 presets (render tests).
- [x] Listen to the default sound, the swells, Hold and the extreme settings.
- [x] Check the four Push banks on hardware.
- [x] Check the standalone settings panel: choose an output, turn inputs on and off, and pair a Bluetooth device.
- [x] Drag the knobs in the plugin and the standalone app (with and without Shift, and double-click to reset).
- [x] Merge `amber-plugin` into `main`.
- [x] Set `project(AMBER VERSION 1.0.0)` in `tools/plugins/amber/CMakeLists.txt`.
- [x] Run `pnpm release` and publish `amber-1.0.0` with `gh release create`.
- [x] Take a screenshot in Live, and add Amber to `web/src/extensions.ts` and the root README.

## Overview

Amber 1.0.0 shipped on 2026-12-10 as a signed and notarized `.dmg` (the app, VST3 and AU, for Apple silicon and Intel), tagged `amber-1.0.0`. The site's `/plugins` page lists it next to Chord Name, and `/plugins/amber.dmg` redirects to the release. It is an ambient noise maker: drones that swell up on the chord you play, with noise, tape hiss, crackle and found sounds, through wow, a tape echo and a reverb. It has 30 controls in four Push banks and 13 presets, and some controls are drawn as what they do.

## Architecture

- `tools/plugins/amber/Source/`: `Engine.h` (drones, noise, the bed envelope, mix), `Found.h` (found sounds), `Space.h` (the FDN reverb), `Amber.cpp` (parameters, presets, the processor). `tests/render.cpp` renders presets and checks levels and limits; `release.sh` runs it before signing.
- `tools/plugins/amber/ui/`: the WebBrowserComponent UI. `main.ts` builds the banks from the same order as `createLayout()`, and `strip()` draws the drawn controls (envelope, spectrum, echo, cuts) from a generic handle spec.
- `tools/music/music.ts`: the key guess and next-chord suggestions, shared with Chord Name and the Chords page.

Deviations from the first approach:

- Amber started as a noise maker that played as soon as it loaded. The first run in Live made it silent until played, and later everything, noise included, follows the played chord.
- Key moved from a parameter to UI state, because plug-ins can't read Live's Scale and Push didn't need it.
- No sidechain duck: Live's Compressor does it better, and Live only builds Push banks for fewer than 32 parameters. That limit also ruled out a cut-slope control.
- Noise and Hiss were rescaled late (to 5% and 30% of their old range), because only the bottom of their range was useful.
- The default preset became "Default", not "Amber", so the header doesn't read "Amber Amber". That commit landed after the main PR (#25) merged, so it went in through #26, and the release was tagged after both.
- The notary profile was missing from the keychain at release time; it was stored again from an App Store Connect API key.

