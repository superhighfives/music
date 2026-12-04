# Chord name

A Max for Live MIDI effect that shows the name of the chord you hold, such as `Am7/E`. It passes all MIDI through without changes.

It names chords the same way as the Play tab on [Chords](https://music.charliegleason.com/chords): the same chord types, and the same choice when notes fit two chords. Inversions show the bass note after a slash. Two notes show their interval, such as `major 3rd`, or a power chord such as `C5`. Notes that do not make a known chord show `?`.

## Install the device

1. Copy `chord-name.amxd` into your User Library, for example into `Presets/MIDI Effects/Max MIDI Effect`.
2. In Live's browser, find it under **User Library**, then drag it onto a MIDI track.

The device keeps its script inside the patch, in a `[v8.codebox]`, so it needs no other files. It needs Max 9, which Live 12 includes.

## Use it with Move

Put the device first on the track that Move plays in Control Live Mode, before the instrument. Hold pads, and the device shows the chord.

If a note stays in the list after you let go, click **clear**.

## Develop

Edit `chord-name.maxpat` and `chord-name.js`, then build the device:

```sh
node build.mjs
```

`build.mjs` puts `chord-name.js` into the patch as a `[v8.codebox]` and writes `chord-name.amxd`. In `chord-name.maxpat`, the script is a `[v8 chord-name.js]` object, so you can open the patch in Max and edit the script as a file.

`chord-name.js` copies `NAMED_CHORDS` from [`tools/music/music.ts`](../../music/music.ts). When you change one list, change the other, then run the test:

```sh
node test.mjs
```

The test names every set of 1 to 5 notes in a range with both files and fails on the first difference. It needs Node 22.18 or later, which loads the TypeScript file directly.

## License

The Chord Name device is free software under the [GNU AGPLv3](LICENSE). This is the same license as the [Chord Name plugin](../../plugins/chord-name/) and the chord code they share.
