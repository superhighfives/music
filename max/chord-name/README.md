# Chord name

A Max for Live MIDI effect that shows the name of the chord you hold, such as `Am7/E`. It passes all MIDI through without changes.

It names chords the same way as the Play tab on [Chords](https://music.charliegleason.com/chords): the same chord types, and the same choice when notes fit two chords. Inversions show the bass note after a slash. Two notes show their interval, such as `major 3rd`, or a power chord such as `C5`. Notes that do not make a known chord show `?`.

## Make the device

Max for Live saves devices as `.amxd`, so you make the device once in Live:

1. In Live, drag **Max MIDI Effect** onto a MIDI track. Click its **Edit** button to open the Max editor.
2. In Max, open `chord-name.maxpat` with **File → Open**. Select all and copy.
3. In the device's editor, select all, delete, then paste.
4. Save the device into this folder as `chord-name.amxd`, so that Max finds `chord-name.js` next to it.
5. Click **Freeze** in the editor's toolbar, then save again. A frozen device includes `chord-name.js`, so you can move it anywhere.

## Use it with Move

Put the device first on the track that Move plays in Control Live Mode, before the instrument. Hold pads, and the device shows the chord.

If a note stays in the list after you let go, click **clear**.

## Develop

`chord-name.js` copies `NAMED_CHORDS` from `web/src/chords/lib/music.ts`. When you change one list, change the other, then run the test:

```sh
node test.mjs
```

The test names every set of 1 to 5 notes in a range with both files and fails on the first difference. It needs Node 22.18 or later, which loads the TypeScript file directly.
