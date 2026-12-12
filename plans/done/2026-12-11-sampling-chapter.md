---
title: Sampling chapter
status: Complete
created: 2026-12-11
updated: 2026-12-11
---

# Sampling chapter

## Goal

Add a Sampling theme to Production. It teaches sampling in Live: find the good part of a sample, cut it up, build Drum Racks from it, turn found sounds into drums, and resample the result. Each lesson has a Live set to download and a screenshot for each step. The lessons show how to make drums and textures from samples, not how to use whole loops as they are.

## Context

- **Decided (2026-12-11):** Sampling is its own theme, not part of Drums & groove. Lessons get Live sets and step screenshots, the same as recipes. Each set downloads as a zip.
- **Source audio:** Blank Tape Sessions, the user's own multitrack recordings, which they are happy to share freely. They are in `~/Documents/Music/Samples/Blank Tape Sessions/`: 255 mono 24-bit 44.1 kHz AIFF files, 1.5 GB, from three songs (`Beginnings`, `Tell Me Everything Now`, `Wait`).
  - **Drums:** kick, kick ribbon, snare top and snare bottom, hats, toms, and room and overhead pairs (`ohl`/`ohr`, `ovl`/`ovr`). Takes are about 5 to 55 seconds long.
  - **Piano:** left and right pairs, ribbon, left-hand parts and overdubs. Takes are up to about 4.5 minutes long.
  - **Other:** guitar, one vocal take, and guide tracks.
  - Use only the instruments: drums, piano and guitar. Leave out the vocal take and the guide tracks.
  - Each lesson uses short excerpts, not whole takes.
- The Drums theme already has part of this. Link to it; do not repeat it.
  - `web/src/production/lessons/drums/loops.mdx` teaches Slice to New MIDI Track.
  - `web/src/production/lessons/drums/rack.mdx` gives the standard Drum Rack layout, with blank Simplers for your own slices.
  - `web/src/production/lessons/scapes/textures.mdx` treats textures as instruments.
- See `CLAUDE.md` in the repo root: do not name third-party sample packs. Blank Tape Sessions is the user's own material, so name it and credit it.
- `.claude/skills/recipe-live-set/SKILL.md` covers building sets and screenshots with AbletonMCP and the mouse. That skill is for recipes, so lessons need the additions under Approach.

## Approach

### Lessons

1. **Find the good part.** Audition a piano take and a drum take in the browser. Set the start and end, decide whether to warp, and choose a warp mode for each type of material.
2. **Simpler's three modes.** Classic, One-Shot and Slice, each shown on one Blank Tape sound.
3. **Chop a live drum take.** Slice a drum take from `Tell Me Everything Now` or `Wait` by transient, then play the slices in a new order from Push. This lesson follows on from `drums/loops`.
4. **Build a kit from one session.** Make a Drum Rack from one song's close mics: kick and kick ribbon layered, snare top and bottom, and the room mics as a separate pad. Use Choke groups, tune each pad, and map Velocity to filter and volume.
5. **Found sounds as drums.** The session audio is enough for this lesson. Make hits from material that isn't a drum: piano hammer and pedal noise, snare-bottom rattle, and room tails. Shape them with EQ, a transient shaper, saturation and pitch.
6. **Resample and chop again.** Print the processed kit with Resampling input, then slice it again. Finish with a texture.

### Sets that carry audio

- Build each set with the recipe skill's steps. Then use File → Collect All and Save, so that the set's audio files are in the project folder.
- Ship each set with its audio as a zipped Live Project folder: `web/public/lessons/sampling/<lesson>/<lesson>.zip`. A Live Pack of the sessions comes later, in `plans/backlog/2026-12-11-blank-tape-live-pack.md`.
- Keep each download small. Use excerpts, not whole takes, and check the size of each set before committing it.

### Site changes

- Add the theme and its `planned` titles to `web/src/production/catalog.ts`.
- Lessons cannot offer downloads yet; only recipes have a `set` entry. Add the same thing to lessons, using the existing recipe download as the model.
- Credit Blank Tape Sessions on each lesson that uses it, with one line beside the download.

## Tasks

- [ ] Check every Simpler, Drum Rack and Resampling control against the Live 12 manual before writing about it. Only partly done: the Cmd-drag layering claim was checked against the manual; the other controls were checked in Live itself, by reading values back through AbletonMCP or from screenshots.
- [x] Add the Sampling theme and its `planned` titles to `catalog.ts`.
- [x] Add downloads to lessons: `Lesson.set` in `catalog.ts`, shown by `web/src/production/LiveSet.astro`, which recipes now use too.
- [x] For each lesson: choose excerpts, build the set, Collect All and Save, take the screenshots, write the MDX, move the title from `planned` to `lessons`.
- [x] Before committing, check each lesson for third-party pack names and for personal paths in the `.als`.
- [x] Lesson 1, Find the good part (`find`): two 30-second FLAC excerpts, set, zip, two screenshots.
- [x] Lesson 2, Simpler’s three modes (`simpler`): piano chord, snare hit and two drum bars; set, zip, five screenshots.
- [x] Lesson 3, Chop a live drum take (`chop`): four bars of the Wait overheads, Extract Groove, Slice to New MIDI Track, choke, groove on a new pattern; set, zip, four screenshots.
- [x] Lesson 4, A kit from one session (`kit`): six single hits from Wait (kick and kick ribbon, snare top and bottom, hat, the overheads' last hit), layered with Cmd-drag, tuned, velocity to filter and volume, hat and overheads in choke group 1; set, zip, four screenshots. Wait has no room mics, so the overheads pad stands in for the room pad.
- [x] Lesson 5, Resample and chop again (`resample`): the lesson 4 kit through Drum Buss, printed with Resampling, sliced by beat in Simpler, and stretched with Warp Texture; set, zip, five screenshots.

## Notes from lesson 1

- Cut excerpts with ffmpeg to stereo 24-bit FLAC (L and R files joined). Keep them in `~/Documents/Music/Ableton/Lessons/Sampling/Excerpts`; Collect All and Save copies them into each project.
- The saved `.als` stores each sample's absolute path, with the home folder. The shipped copy rewrites that prefix to `/Users/you/Music/`; Live finds the files through their relative path. Leave out `.asd` files and `Backup/`.
- Capture Live on the Retina display, so `Shot` gets true 2x files. On the 1920 × 1080 display, captures are 1x.
- AbletonMCP cannot load a sample into Simpler, and `edit_simpler` and `clear_notes_from_clip` refused. Put the sound in an audio clip, select an empty MIDI track, and drag the clip into its device chain. Set modes with the mouse.
- New clips get the default set's groove (Swing 16ths 66). Set each lesson clip's Groove to None. In Live's pop-up menus, move the mouse onto an item before clicking it.
- The default set's Groove Pool has Global Amount at 0%, which turns every groove off. Set it to 100% in any lesson that uses a groove.
- The Default slicing preset puts every Drum Rack pad in choke group 1.
- `sips -c` with `--cropOffset 0 0` crops from the center. Crop with ffmpeg (`crop=w:h:x:y`), and check that the status bar, which shows file paths, is not in the image.

## Notes from lesson 4

- Cmd-dragging several files from the browser onto one Drum Rack pad layers them in a nested Instrument Rack (Live 12 manual, Racks chapter). Press Cmd during the drag, not before the mouse-down, or the click changes the browser selection.
- Clicking a clip switches the detail view to Clip View. Drag from the browser (Current Project → Samples → Imported) instead, after Collect All and Save.
- Save As into a folder that already holds `Samples/` makes a nested project folder. Save into an empty folder, or ship the inner project.
- `set_device_parameter_value` reaches nested rack devices with `device_path`, but needs the track `target_id`, the `device_id` and the `parameter_id` from `get_rack` or `get_device_chain`. Simpler's filter parameters only show after `F On` is set. Some display values are ambiguous; write raw values (0..1) instead.
- Check that Live is the front app before every mouse burst. The user may switch apps, and clicks then land in the other app.
- Pitches came from an FFT of each hit (kick about F# +32 ct, snare about G −20 ct). They are estimates; check them by ear.

## Dropped: Found sounds as drums (2026-12-11)

- The sessions have little non-drum material that works as a drum. The piano takes have no separate pedal or hammer noises, the snare takes have no rattle without a hit, and the piano has too little energy below 150 Hz for a kick.
- A first set and a preview loop rendered with ffmpeg both sounded rough to the user, and the reversed room swell sounded wrong. We removed the lesson. The chapter has five lessons; "Resample and chop again" is lesson 5.
- The unused set is at `~/Documents/Music/Ableton/Lessons/Sampling/Found sounds as drums Project`.

## Notes from lesson 5

- Session recording into an armed Resampling track, started and stopped with the clip record button, gave a clip of exactly four bars: Live quantizes both ends to the bar.
- With the track left armed, Live opened an empty second file (`Print 0002`). Disarm after recording, and leave unused recordings out of the zip.
- In Clip View, `:2` halves the clip's BPM and so plays it faster; `×2` slows it down.
- Check that Live is the front app before every mouse burst, and stop the script if it is not. A check that only prints the app name let one click and one Delete land in Zed.

## Overview

The Sampling theme has five lessons, each with a Live set that downloads as a zipped project with its audio, and a screenshot for most steps. All audio comes from Blank Tape Sessions, the user's own multitrack recordings, mostly from “Wait”:

1. Find the good part (`find`): two 30-second takes; set 1.1.1, loop, and decide on warp.
2. Simpler's three modes (`simpler`): a piano chord, a snare hit and two drum bars in Classic, One-Shot and Slice.
3. Chop a live drum take (`chop`): four bars of overheads, Extract Groove, Slice to New MIDI Track, choke, groove on a new pattern.
4. A kit from one session (`kit`): single hits from each mic, layered pads, tuning, velocity to filter and volume, choke groups.
5. Resample and chop again (`resample`): the lesson 4 kit through Drum Buss, printed with Resampling, sliced by beat, and stretched into a texture.

## Architecture

- Lessons are MDX files in `web/src/production/lessons/sampling/`, listed in `web/src/production/catalog.ts`. A lesson's `set` entry drives the Live set panel (`web/src/production/LiveSet.astro`), which links to `web/public/lessons/sampling/<id>/<id>.zip`. Screenshots sit beside each zip as lossless WebP and use the `Shot` component's `focus` crop.
- Each zip holds one Live Project folder: the `.als`, `Samples/Imported` (24-bit FLAC excerpts cut with ffmpeg) and, for lesson 5, `Samples/Recorded`. It leaves out `.asd` files, `Backup/` and `Icon`.
- Sets were built with AbletonMCP where it works (tracks, clips, notes, nested device parameters through `set_device_parameter_value`) and with the mouse where it does not (loading samples into Simpler and Drum Rack pads, mode buttons, menus, choke groups, recording).

Deviations from the approach:

- “Found sounds as drums” was dropped (see above). The plan had six lessons; the chapter has five.
- Lesson 3 uses the overheads from “Wait”, not “Tell Me Everything Now”, because that excerpt starts on a downbeat and warps cleanly.
- Lesson 4 has no room pad: “Wait” has no room mics, so the overheads play that part.
- The `.als` files keep the home-folder paths. The user said this is fine, so the planned rewrite to `/Users/you/` was not done.
- Live's default set gives new clips a swing groove and sets the Groove Pool's Global Amount to 0%. Every lesson clip has Groove set to None; lesson 3 sets Global Amount to 100% for its extracted groove.
