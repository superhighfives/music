# Padlight

A menu bar app that plays Live from Ableton Move, with the pads lit in Live's key. Move can be plugged into another Mac than the one Live runs on, such as a Mac mini in the next room. Run Padlight on both, and they find each other.

It does what the [Chords](https://music.charliegleason.com/chords) page does for playing, without a browser tab. Chords is still the place for chord shapes, lessons and songs.

## Set it up

1. **On the Mac with Live,** open Padlight and set **This Mac has** to **Live**. In Live, open **Settings > Link, Tempo & MIDI** and turn on **Track** for the **Padlight** input.
2. **For the key,** click **Show the Live device**, drop `Padlight.amxd` on any MIDI track, and turn on **Scale** in Live's control bar.
3. **On the Mac with Move,** open Padlight and set **This Mac has** to **Move**. Connect Move with USB-C. On Move, hold Shift, press Step 2, select **Control Live**, then press the wheel.

If macOS asks whether Padlight can find devices on your network, allow it on both Macs. They must be on the same network.

With Move and Live on one Mac, choose **Both**. Turn off Move's own control surface and input in Live, so notes don't play twice.

Close the Chords page, or turn off its **Pad lights**, while Padlight runs. Both would light the pads.

## Use it

- **Lights:** the key's root is cyan and the scale is dim. A pad you hold is green in the scale and red outside it.
- **Shift** on Move sustains while you hold it, and the **left and right arrows** change octave.
- **Follow Live's key** takes the key and scale from Live. Turn it off to set them yourself. Without the exact scale, Padlight uses the closest one and says so.
- When Move or the other Mac goes away, Padlight ends every note, and carries on when it comes back.
- With more than one Mac running Live, pick one under **Play**.

## Build

You need Xcode 26 or later. It runs on macOS 13 or later.

```sh
./build.sh          # build/Padlight.app
swift test
node scripts/scales.mjs   # after changing the scales in tools/music/music.ts
```

## Release

**Actions > Release Padlight > Run workflow**, on `main`, makes a signed and notarized `.dmg` on n1, the Mac that [neon](https://github.com/superhighfives/neon) sets up, and keeps it as an artifact. Set the version in `build.sh` first. The secrets it needs are listed in [`padlight-release.yml`](../../../.github/workflows/padlight-release.yml).

`./release.sh` makes the same `.dmg` on your own Mac, with the certificate and credentials that [Chord Name](../../plugins/chord-name/) uses.

## How it works

- `PadlightCore` turns pads into notes and works out the lights. Its scales come from [`tools/music/music.ts`](../../music/music.ts), and its Move numbers from [`move.ts`](../../../web/src/chords/lib/move.ts), which were measured on one Move. Ableton doesn't document them, so a firmware update can change them.
- `PadlightMIDI` finds Move by name, handles notes on Core MIDI's own thread, and sends the lights again every half second, because Move turns them off without Live.
- **Between Macs,** the one with Live is the host. It announces `_padlight._tcp` with Bonjour, and the one with Move connects to it. Notes go one way and the key the other, three bytes each, over TCP so a note-off can't get lost. Both send a message every second, and give up after four seconds of silence.
- **The connection isn't encrypted or password-protected.** Anyone on your network could play notes in Live through it, but nothing else: Padlight closes a connection that sends anything but its own notes, pressure, sustain and key.
- **The key** comes from the [Padlight device](../../max/padlight/) in Live, to a port that only this Mac can reach.
- `PadlightUI` is the panel. Its test writes pictures of it when `PADLIGHT_SNAPSHOTS` is a folder.
