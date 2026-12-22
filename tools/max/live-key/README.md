# Live Key

A Max for Live MIDI effect that sends the key and scale set in Live as MIDI, so [Chords](https://music.charliegleason.com/chords) can follow them. When you change Live's scale, the page's grid, its chords and Move's pad lights change too.

It reads the scale setting in Live's control bar. It doesn't work out the key from your music. While Scale is off in Live, it sends nothing, and Chords keeps the last key.

## Install

1. Copy `live-key.amxd` into your User Library, for example into `Presets/MIDI Effects/Max MIDI Effect`.
2. Make a new MIDI track with no instrument, and drop the device on it. Give it its own track, because it doesn't pass notes through.
3. In **Settings > Link, Tempo & MIDI**, turn on **Track** for the MIDI output that Chords can hear. Then set the track's **MIDI To** to that output:
   - **Chords on another Mac:** the network session, such as **Network (Session 1)**.
   - **Chords on the same Mac:** a bus of the **IAC Driver**, turned on in Audio MIDI Setup. Use a different bus from the one Chords sends notes to.
4. In Chords, connect Move, then turn on **Follow Live**.

It needs Live 12 and Max 9, which Live 12 includes.

## What it sends

Three control changes in this order, when the key changes and again every 2 seconds:

| CC | Value |
| --- | --- |
| 20 | The root, 0 (C) to 11 (B) |
| 21 | Which of intervals 0–5 are in the scale, as bits 0–5 |
| 22 | The same for intervals 6–11 |

The scale goes as intervals, so it doesn't depend on Live's scale names. Chords ignores the channel. When it doesn't have the exact scale, it uses the closest one and says so.

Chords listens on every MIDI input except Move's, so another controller that sends CC 20, 21 and 22 in this order could change the key. If the key jumps, check for that first.

## Develop

Edit `live-key.maxpat` and `live-key.js`, then build and test the device:

```sh
node build.mjs
node test.mjs
```

`build.mjs` uses [`../amxd.mjs`](../amxd.mjs), which [Chord name](../chord-name/) also uses. The test reads every key back with the code Chords uses ([`live-key-reader.ts`](../../../web/src/chords/lib/live-key-reader.ts)), and checks that `live-key.amxd` is up to date. It needs Node 22.18 or later.
