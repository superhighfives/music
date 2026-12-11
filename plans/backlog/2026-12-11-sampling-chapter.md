---
title: Sampling chapter
status: Backlog
created: 2026-12-11
updated: 2026-12-11
---

# Sampling chapter

## Goal

Add a Production theme that teaches sampling in Live: find the good part of a sample, cut it up, build Drum Racks from it, turn found sounds into drums, and resample the result. The lessons show how to make drums and textures from samples, not how to use whole loops as they are.

## Context

- The Drums theme already has part of this. Link to it; do not repeat it.
  - `web/src/production/lessons/drums/loops.mdx` teaches Slice to New MIDI Track: warp, slice, and rearrange the notes. Its Note separates chopping from resampling.
  - `web/src/production/lessons/drums/rack.mdx` gives the standard Drum Rack layout. Its blue pads are blank Simplers for slices of your own textures.
  - `web/src/production/lessons/scapes/textures.mdx` treats textures as instruments.
- Add a theme in `web/src/production/catalog.ts` (`id`, `name`, `blurb`, `lessons`, `planned`). The lesson text goes in `lessons/<theme>/<lesson>.mdx`. Lessons use the existing components: `Sheet`, `Cell`, `Note`, `Task` and step lists.
- Never name a sample pack, a label or a pack artist. Describe sounds in general terms, such as "a field-recorded hi-hat loop" or "a taiko one-shot". Examples use the Core Library or the reader's own recordings.
- The `recipe-live-set` skill can build Live sets and screenshots for each step, if lessons need them.

## Approach (rough)

Draft lesson list. Start with `planned` titles in the catalog, then write lessons one at a time.

1. **Find the good part.** Audition samples in the browser, set the start and end, decide whether to warp, and choose a warp mode for each type of material.
2. **Simpler's three modes.** Classic, One-Shot and Slice: what each mode is for, and the controls that matter in each.
3. **Chop a loop past the grid.** Slice in Simpler by transient, beat or region. Use Slice to Drum Rack. Play the slices in a new order from Push. This lesson follows on from `drums/loops`.
4. **Build a kit from scraps.** Layer one-shots in a Drum Rack. Use Choke groups, tune each pad, and map Velocity to filter and volume. Fill the blue pads from `drums/rack`.
5. **Found sounds as drums.** Record something, such as a door, keys or a kettle. Turn it into a hat, a snare and a kick with EQ, a transient shaper, saturation and pitch.
6. **Resample and chop again.** Print the processed result with Resampling input, then slice it again. Finish with a texture, not a loop.

## Tasks

- [ ] Settle the open questions.
- [ ] Check every Simpler and Drum Rack control against the Live 12 manual before writing about it.
- [ ] Add the theme and `planned` titles to `catalog.ts`.
- [ ] Write the lessons and move each one from `planned` to `lessons`.
- [ ] Before committing, check each lesson for pack names.

## Open questions

- Should this be its own theme, or new lessons in Drums & groove? A separate theme fits the found-sound and resampling lessons. Drums fits lessons 3 and 4.
- Do lessons need Live sets and step screenshots, as the recipes have, or is text with `Sheet` diagrams enough?
- Should lesson 5 use a recording the reader makes, or a found-sound sample from the Core Library? A recording the reader makes avoids licensing questions.
