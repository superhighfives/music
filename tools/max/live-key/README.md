# Live Key

A Max for Live MIDI effect that sends the key and scale set in Live as MIDI, so [Padlight](../../apps/padlight/) can light Move's pads in them.

It reads the scale setting in Live's control bar. It doesn't work out the key from your music. While Scale is off in Live, it sends nothing, and Padlight keeps the last key.

## Install

1. Copy `live-key.amxd` into your User Library, for example into `Presets/MIDI Effects/Max MIDI Effect`.
2. Make a new MIDI track with no instrument, and drop the device on it. Give it its own track, because it doesn't pass notes through.
3. In **Settings > Link, Tempo & MIDI**, turn on **Track** for the MIDI output that Padlight can hear: the network session when Padlight runs on another Mac, or **Padlight** on the same Mac. Then set the track's **MIDI To** to that output.

It needs Live 12 and Max 9, which Live 12 includes.

## What it sends

Three control changes in this order, when the key changes and again every 2 seconds:

| CC | Value |
| --- | --- |
| 20 | The root, 0 (C) to 11 (B) |
| 21 | Which of intervals 0–5 are in the scale, as bits 0–5 |
| 22 | The same for intervals 6–11 |

The scale goes as intervals, so it doesn't depend on Live's scale names. Padlight ignores the channel, and listens on every MIDI input except Move's. Another controller that sends CC 20, 21 and 22 in this order could change the key, so if the key jumps, check for that first.

## Develop

Edit `live-key.maxpat` and `live-key.js`, then build and test the device:

```sh
node build.mjs
node test.mjs
```

`build.mjs` uses [`../amxd.mjs`](../amxd.mjs), which [Chord name](../chord-name/) also uses. The test needs Node 22.18 or later.
