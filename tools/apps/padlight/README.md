# Padlight

A menu bar app that plays Live from Ableton Move, with the pads lit in Live's key. Move can be plugged into another Mac than the one Live runs on, such as a Mac mini in the next room.

It does what the [Chords](https://music.charliegleason.com/chords) page does for playing, without a browser tab. Chords is still the place for chord shapes, lessons and songs.

## Set it up

With Move on a mini and Live on another Mac:

1. **Connect the Macs.** On both, open **Audio MIDI Setup > Window > Show MIDI Studio > Configure Network Driver**. Add an RTP session and turn it on. Then on one of them, pick the other under **Directory** and click **Connect**. Leave **Live routings** empty.
2. **On the mini,** connect Move with USB-C. On Move, hold Shift, press Step 2, select **Control Live**, then press the wheel. Open Padlight and set **Send notes to** to the network session.
3. **In Live,** open **Settings > Link, Tempo & MIDI** and turn on **Track** for the network session's input and output.
4. **For the key,** put the [Live Key](../../max/live-key/) device on its own MIDI track, set the track's **MIDI To** to the network session, and turn on **Scale** in Live's control bar.

With Live on the same Mac as Move, skip step 1 and leave **Send notes to** on **Live on this Mac**. Live gets a **Padlight** input and output: turn on **Track** for both, and send Live Key to **Padlight**. Turn off Move's own control surface and input in Live, so notes don't play twice.

Close the Chords page, or turn off its **Pad lights**, while Padlight runs. Both would light the pads.

## Use it

- **Lights:** the key's root is cyan and the scale is dim. A pad you hold is green in the scale and red outside it.
- **Shift** on Move sustains while you hold it, and the **left and right arrows** change octave.
- **Follow Live's key** takes the key and scale from Live Key. Turn it off to set them yourself. Without the exact scale, Padlight uses the closest one and says so.
- When the output or Move goes away, Padlight lets go of every note, and carries on when it comes back.

## Build

You need Xcode 26 or later. It runs on macOS 13 or later.

```sh
./build.sh          # build/Padlight.app
swift test
node scripts/scales.mjs   # after changing the scales in tools/music/music.ts
```

`release.sh` makes a signed and notarized `.dmg`, with the same certificate and credentials as [Chord Name](../../plugins/chord-name/).

## How it works

- `PadlightCore` turns pads into notes and works out the lights. Its scales come from [`tools/music/music.ts`](../../music/music.ts), and its Move numbers from [`move.ts`](../../../web/src/chords/lib/move.ts), which were measured on one Move. Ableton doesn't document them, so a firmware update can change them.
- `PadlightMIDI` finds the ports by name, handles notes on Core MIDI's own thread, and sends the lights again every half second, because Move turns them off without Live.
- `PadlightUI` is the panel. Its test writes pictures of it when `PADLIGHT_SNAPSHOTS` is a folder.
