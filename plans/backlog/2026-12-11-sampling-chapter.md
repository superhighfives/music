---
title: Sampling chapter
status: Backlog
created: 2026-12-11
updated: 2026-12-11
---

# Sampling chapter

## Goal

Add a Sampling theme to Production. It teaches sampling in Live: find the good part of a sample, cut it up, build Drum Racks from it, turn found sounds into drums, and resample the result. Each lesson has a Live set to download and a screenshot for each step. The lessons show how to make drums and textures from samples, not how to use whole loops as they are.

## Context

- **Decided (2026-12-11):** Sampling is its own theme, not part of Drums & groove. Lessons get Live sets and step screenshots, the same as recipes.
- **Source audio:** Blank Tape Sessions, the user's own multitrack recordings, which they are happy to share freely. They are in `~/Documents/Music/Samples/Blank Tape Sessions/`: 255 mono 24-bit 44.1 kHz AIFF files, 1.5 GB, from three songs (`beginnings`, `tell`, `wait`).
  - **Drums:** kick, kick ribbon, snare top and snare bottom, hats, toms, and room and overhead pairs (`ohl`/`ohr`, `ovl`/`ovr`). Takes are about 5 to 55 seconds long.
  - **Piano:** left and right pairs, ribbon, left-hand parts and overdubs. Takes are up to about 4.5 minutes long.
  - **Other:** guitar, one vocal take, and guide tracks.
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
3. **Chop a live drum take.** Slice a `tell` or `wait` drum take by transient, then play the slices in a new order from Push. This lesson follows on from `drums/loops`.
4. **Build a kit from one session.** Make a Drum Rack from one song's close mics: kick and kick ribbon layered, snare top and bottom, and the room mics as a separate pad. Use Choke groups, tune each pad, and map Velocity to filter and volume.
5. **Found sounds as drums.** Make hits from material that isn't a drum: piano hammer and pedal noise, snare-bottom rattle, and room tails. Shape them with EQ, a transient shaper, saturation and pitch.
6. **Resample and chop again.** Print the processed kit with Resampling input, then slice it again. Finish with a texture.

### Sets that carry audio

- Build each set with the recipe skill's steps. Then use File → Collect All and Save, so that the set's audio files are in the project folder.
- Ship each set with its audio. Two options; see Open questions:
  - a zipped Live Project folder: `web/public/lessons/sampling/<lesson>/<lesson>.zip`
  - a Live Pack (`.alp`), made with File → Export Live Pack… (check that this command exists in Live 12)
- Keep each download small. Use excerpts, not whole takes, and check the size of each set before committing it.

### Site changes

- Add the theme and its `planned` titles to `web/src/production/catalog.ts`.
- Lessons cannot offer downloads yet; only recipes have a `set` entry. Add the same thing to lessons, using the existing recipe download as the model.
- Credit Blank Tape Sessions on each lesson that uses it, with one line beside the download.

## Tasks

- [ ] Settle the open questions.
- [ ] Check every Simpler, Drum Rack and Resampling control against the Live 12 manual before writing about it.
- [ ] Add the Sampling theme and its `planned` titles to `catalog.ts`.
- [ ] Add downloads to lessons.
- [ ] For each lesson: choose excerpts, build the set, Collect All and Save, take the screenshots, write the MDX, move the title from `planned` to `lessons`.
- [ ] Before committing, check each lesson for third-party pack names and for personal paths in the `.als`.

## Open questions

- Should the download be a zipped project folder or a Live Pack (`.alp`)? A Live Pack installs into Places; a zip opens anywhere.
- Is the audio from the session good enough for lesson 5, or should the user record a few everyday sounds as well, such as a door, keys or a kettle?
- Are the guide tracks and the vocal take fine to share, or only the instruments?
