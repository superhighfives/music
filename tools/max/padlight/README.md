# Padlight device

A Max for Live MIDI effect that tells the [Padlight](../../apps/padlight/) app the key and scale set in Live, so it can light Move's pads in them. The app must run on the same Mac as Live.

It reads the scale setting in Live's control bar. It doesn't work out the key from your music. While Scale is off in Live, it sends nothing, and Padlight keeps the last key.

## Use it

Drop `padlight.amxd` on any MIDI track, and turn on **Scale** in Live's control bar. It passes notes through unchanged, so it can sit in front of an instrument. One in a Set is enough. In the app, **Show the Live device** opens the folder with it.

It needs Live 12 and Max 9, which Live 12 includes.

## What it sends

An OSC message to port 17432 on the same Mac, when the key changes and again every 2 seconds: `/padlight/key <root> <scale>`. The root is 0 (C) to 11 (B). In the scale, bit *n* is set when interval *n* is in it, so it doesn't depend on Live's scale names.

## Develop

Edit `padlight.maxpat` and `padlight.js`, then build and test the device:

```sh
node build.mjs
node test.mjs
```

`build.mjs` uses [`../amxd.mjs`](../amxd.mjs), which [Chord name](../chord-name/) also uses. The test needs Node 22.18 or later.
