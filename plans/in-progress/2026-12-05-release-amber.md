---
title: Release Amber
status: Ready
created: 2026-12-05
updated: 2026-12-05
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
- Live shows the parameters on Push in the order of `createLayout()` in `Source/Amber.cpp`. Keep the bank list in Amber's README in step with it.

## Approach

Test on real hardware first. Fix what that finds, then follow the release steps in Amber's README, then add Amber to the site.

## Tasks

- [ ] Listen to the default sound, the swells, Hold and the extreme settings.
- [ ] Check the three Push banks on hardware.
- [ ] Check the standalone settings panel: choose an output, turn inputs on and off, and pair a Bluetooth device.
- [ ] Drag the knobs in the plugin and the standalone app (with and without Shift, and double-click to reset).
- [ ] Merge `amber-plugin` into `main`.
- [ ] Set `project(AMBER VERSION 1.0.0)` in `tools/plugins/amber/CMakeLists.txt`.
- [ ] Run `pnpm release` and publish `amber-1.0.0` with `gh release create`.
- [ ] Take a screenshot, and add Amber to `web/src/extensions.ts` and the root README.

## Open questions

None.
