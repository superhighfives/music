# Indigo

A menu bar app that plays Live from Ableton Move, with the pads lit in Live's key. Move can be plugged into another Mac than the one Live runs on, such as a Mac mini in the next room. Run Indigo on both, and they find each other.

It does what the [Chords](https://music.charliegleason.com/chords) page does for playing, without a browser tab. Chords is still the place for chord shapes, lessons and songs.

## Set it up

1. **On the Mac with Live,** open Indigo and choose **Live**. In Live, open **Settings > Link, Tempo & MIDI** and turn on **Track** for the **Indigo** input.
2. **For the key,** click **Show the Device**, drop `Indigo.amxd` on any MIDI track, and turn on **Scale** in Live's control bar.
3. **On the Mac with Move,** open Indigo and choose **Move**. Connect Move with USB-C. On Move, hold Shift, press Step 2, select **Control Live**, then press the wheel.

If macOS asks whether Indigo can find devices on your network, allow it on both Macs. They must be on the same network.

The panel shows these steps until each is done. To change what a Mac has, open the menu at the top right and pick **This Mac Has**. **Set Up Live** in the same menu shows the steps for Live again.

With Move and Live on one Mac, choose **Both**. Turn off Move's own control surface and input in Live, so notes don't play twice.

Close the Chords page, or turn off its **Pad lights**, while Indigo runs. Both would light the pads.

## Use it

- **Lights:** the key's root is indigo and the scale is dim. A pad you hold is green in the scale and red outside it.
- **Shift** on Move sustains while you hold it, and the **left and right arrows** change octave.
- **Follow Live's key** takes the key and scale from Live. Turn it off to set them yourself. Without the exact scale, Indigo uses the closest one and says so.
- When Move or the other Mac goes away, Indigo ends every note, and carries on when it comes back.
- With more than one Mac running Live, pick one in the menu, under **Play Live On**.
- **Updates:** when there is a new version, the panel offers it. **Update** installs it and opens Indigo again.

## Build

You need Xcode 26 or later. It runs on macOS 13 or later.

```sh
./build.sh          # build/Indigo.app
swift test
node scripts/scales.mjs   # after changing the scales in tools/music/music.ts
```

## Release

Set the version in `build.sh`, and the notes in `notes.md`. Then **Actions > Release Indigo > Run workflow**, on `main`, builds the `.dmg` on n1, the Mac that [neon](https://github.com/superhighfives/neon) sets up. n1 signs and notarizes it, and the workflow publishes it as the release `indigo-<version>`. Turn off **notarize** to sign only, as a test; nothing is published then.

`./release.sh` makes the same `.dmg` on your own Mac, with the certificate and credentials that [Chord Name](../../plugins/chord-name/) uses.

## How it works

- `IndigoCore` turns pads into notes and works out the lights. Its scales come from [`tools/music/music.ts`](../../music/music.ts), and its Move numbers from [`move.ts`](../../../web/src/chords/lib/move.ts), which were measured on one Move. Ableton doesn't document them, so a firmware update can change them.
- `IndigoMIDI` finds Move by name, handles notes on Core MIDI's own thread, and sends the lights again every half second, because Move turns them off without Live.
- **Between Macs,** the one with Live is the host. It announces `_indigo._tcp` with Bonjour, and the one with Move connects to it. Notes go one way and the key the other, three bytes each, over TCP so a note-off can't get lost. Both send a message every second, and give up after four seconds of silence.
- **The connection isn't encrypted or password-protected.** Anyone on your network could play notes in Live through it, but nothing else: Indigo closes a connection that sends anything but its own notes, pressure, sustain and key.
- **The key** comes from the [Indigo device](../../max/indigo/) in Live, to a port that only this Mac can reach.
- `IndigoUpdate` asks GitHub for the repo's releases when Indigo opens and every six hours, and offers the newest `indigo-<version>` with a `.dmg`. Before it swaps the app, it checks that the new one is Indigo, signed with this developer's certificate and notarized, and that it is the version it asked for. So a release needs nothing extra. A build from source doesn't check.
- `IndigoUI` is the panel. Its test writes pictures of it when `INDIGO_SNAPSHOTS` is a folder.
