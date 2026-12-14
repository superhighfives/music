# setup

How to set up a Mac studio for Live: tools, Claude driving Live, plugins and
their licenses, and the workarounds we hit. Follow it top to bottom to set up a
machine. [`GUIDE.md`](GUIDE.md) is the wider "AI in Ableton"
starter guide: what each tool is for and what's worth buying.
[`music-library.md`](music-library.md) covers where Live's files live and the T7.

Last checked: 29 November 2026.

## System

Homebrew, uv, tmux and ffmpeg come from
[dotfiles](https://github.com/superhighfives/dotfiles) (`Brewfile`, and mise for
uv). Ableton itself is deliberately kept out of dotfiles.

| What | Version / setting |
| --- | --- |
| Live | 12 Suite, beta (Live 12.4.5 or later, for Extensions). Tested with 12.4.15b1 |
| Audio | 48 kHz; record at 24-bit (Settings → Record, Warp & Launch) |
| Plug-Ins | VST3 System Folders **on**, VST2 **off**, Use Audio Units v3 **on** (for MRT2). Prefer VST3 versions in sets |
| Extensions | Developer Mode on, for `pnpm start` in `tools/extensions/*` |

## Claude drives Live (AbletonMCP)

[ableton-mcp](https://github.com/ahujasid/ableton-mcp) lets Claude Code create
tracks, write MIDI, load devices and set tempo. The MCP server is configured for
this repo in [`.mcp.json`](../.mcp.json) at the root, with telemetry and dataset
sharing off, so it loads whenever Claude Code runs inside `music/`.

1. Install the Remote Script into Live's User Library:
   ```sh
   uvx --from ableton-mcp ableton-mcp-install-script
   ```
   It lands in `~/Music/Production/Ableton/User Library/Remote Scripts/AbletonMCP`. Tested
   with ableton-mcp 1.5.0, which installs Remote Script 1.9.0.
2. Restart Live. In **Settings → Link, Tempo & MIDI**, set a Control Surface to
   **AbletonMCP**, Input and Output **None**.
3. Start Claude Code in `music/` and approve the project's AbletonMCP server.

**Updating.** Rerun step 1 with `uvx --refresh`, then restart Live and Claude
Code. The server checks the Remote Script's version, so both must come from the
same ableton-mcp release. dotfiles sets a rolling one-day `UV_EXCLUDE_NEWER`, so
a release is only picked up a day after it's published, and only by a shell
started after that. A Claude Code session started earlier keeps the old window
and runs the old server.

**Keep port 9877 on localhost.** The socket takes unauthenticated commands. The
Remote Script binds `127.0.0.1` unless `ABLETON_MCP_HOST` is set, so never set
it. To check: `lsof -nP -iTCP:9877 -sTCP:LISTEN` should show `127.0.0.1:9877`.

## Talking to Live from a laptop or phone

Run Claude Code on the studio Mac and reach it with Remote Control:

```sh
cd ~/Development/music      # dotfiles open terminals inside tmux
claude remote-control --name Ableton
```

Detach with **Ctrl+a d**, then pick **Ableton** at claude.ai/code or in the Claude
app. `claude remote-control --continue` reattaches within about 4 hours. Turn on
**Prevent automatic sleeping when the display is off** (System Settings →
Energy), or the session drops.

## Plugins

Installers aren't in git: download them from each vendor's account, check the
signature (`pkgutil --check-signature <pkg>`), then install with
[`scripts/install-pkgs.sh`](scripts/install-pkgs.sh).

| Plugin | License / where to get it |
| --- | --- |
| Soundtoys 5.5 bundle (23 plugins, incl. SuperPlate and SpaceBlender) | soundtoys.com account; activate in iLok License Manager |
| FabFilter Saturn 2, Timeless 3, Twin 3, Volcano 3 | fabfilter.com account; enter each key on first open |
| FabFilter Saturn, Timeless 2, Twin 2, Volcano 2 (legacy, optional) | Same license. Install only to open older sets that use them. fabfilter.com/support/downloads |
| Arturia V Collection 11 Pro (45 instruments + Analog Lab Pro) | arturia.com account; install and activate in Arturia Software Center. Steps below |
| Synplant 2 + PhenoType | soniccharge.com account; authorize in Sonic Charge Authenticator. Install with [`scripts/install-synplant.sh`](scripts/install-synplant.sh) |
| Magenta RealTime 2 (AU + standalone) | Free, from Google Magenta ([magenta.withgoogle.com/mrt2](https://magenta.withgoogle.com/mrt2)). Move `MRT2 (AU).app` and the standalone `MRT2.app` to /Applications before first open (earlier builds shipped separate `MRT2 - Collider.app` and `MRT2 - Jam.app`); opening the AU app once registers the plugin. It shows in Live under Plug-Ins → AUv3 → Google. Needs Live at 48 kHz (44.1 kHz distorts or goes silent) and **Use Audio Units v3** on in Plug-Ins settings. No Drums only nudges the model; remove prompts that imply drums (for example "Jazz Piano Trio") and reset. A base M-series chip runs the small model; first launch downloads its weights (about 450 MB) |
| Goodhertz LA-210 | Free, from [goodhertz.com/la-210](https://goodhertz.com/la-210); needs a Goodhertz account. Still in beta |
| iZotope Ozone 12 Elements | iZotope / Native Instruments account; authorize in Native Access |
| iZotope RX 12 Standard | Same iZotope / Native Instruments account (Native Access) |
| Melodyne 5 Editor | celemony.com account |
| Tonalic Essentials | Same celemony.com account as Melodyne |
| AutoTune Advanced | antarestech.com account; authorize through that account |
| Harmony Engine | antarestech.com account; authorize through that account |
| ClyphX Pro 1.3.1 (for Live 12.1; still current, works on 12.4.15) | Isotonik account. Copy `Remote Scripts/*` to User Library → Remote Scripts and `Factory Packs (Lessons)/*` to Factory Packs |
| Chord-O-Mat 3 | user.soundmanufacture.net account. `.amxd` files in User Library → Presets → MIDI Effects → Max MIDI Effect |
| Circle of Fifth | user.soundmanufacture.net (same account as Chord-O-Mat). Same Max MIDI Effect folder. The zip holds 1.0.0 and 1.0.1; if the circle draws offset, try the other |
| Own extensions: ambient, chords, progressive, reverse-midi | [Releases](https://github.com/superhighfives/music/releases); drag the `.ablx` onto Settings → Extensions |

### Arturia V Collection

Arturia's instruments install through Arturia Software Center (ASC), not
`install-pkgs.sh`.

1. Install ASC with `brew install --cask arturia-software-center`, or download
   it from [arturia.com/technology/asc](https://www.arturia.com/technology/asc).
2. Sign in with the arturia.com account that holds V Collection 11 Pro.
3. In ASC's Preferences → Advanced, turn on VST3 and AU, and turn off VST2 and
   AAX. Sets use VST3, as in System above.
4. Before the first install, choose where ASC puts the Resources folder, which
   holds the presets and samples. The plug-ins always install on the internal
   drive, but Resources can go on an external drive, preferably an SSD. Set it at
   first launch, or later in Preferences → Folders, where ASC moves the files for
   you. Don't move the folder by hand: licenses can stop working. Keep the drive
   connected when you use Live.
5. Activate V Collection 11 Pro, then install instruments as you need them. All
   45 don't fit on every machine, and a machine doesn't need all of them. Start
   with Analog Lab Pro, CS-80 V, Jup-8 V, Prophet-VS V, Solina V, Augmented
   STRINGS, Augmented VOICES, Mellotron V, Stage-73 V, Mini V and Buchla Easel
   V. The sampled ones need the most space: Arturia asks for 6 GB free for each
   Augmented instrument.
6. Click **Rescan** in Live's Plug-Ins settings and wait for the scan to finish.

### Gotchas

- **A Live beta update starts a fresh preferences folder.** It brings Control
  Surfaces across but can reset the sample rate to 44.1 kHz, and logs move to the
  new `~/Library/Preferences/Ableton/Live <version>` folder. Recheck the System
  settings above after each update.
- **The plugin scan can stall on Harmony Engine.** Look for a license prompt, or
  activate it in Auto-Tune Central and reopen Live. New plugins don't show in
  Live's browser until the scan finishes (the end of `PluginScanner.txt` in
  Live's preferences folder says `finished scanning plugins`).
- **Synplant won't install from the 2024.08.30 bundle.** Its postinstall script
  fails its own MD5 check and macOS rolls everything back. The workaround is at
  the top of `scripts/install-synplant.sh`.
- **ASC can install formats you turned off.** Users report VST2 bundles after a
  reinstall with VST2 unchecked. Live ignores them while VST2 is off, so leave
  them.
- **ASC shows instruments as installed, but Live doesn't list them.** ASC goes
  by its install records, not the plug-in files. If the bundles were deleted from
  `/Library/Audio/Plug-Ins`, ASC still lists their versions. Check that folder,
  then reinstall from ASC (V Collection → Products → Reinstall All, or one at a
  time) and click **Rescan** in Live.
- **A plugin installed by hand doesn't appear.** Refresh macOS's Audio Unit
  cache with `killall -9 AudioComponentRegistrar`, then click **Rescan** in Live's
  Plug-Ins settings.
- **Claude's shell can't see third-party Audio Units.** `auval` there lists only
  Apple's. Check Live's browser instead (Claude can, through AbletonMCP).
- **Soundtoys license missing in iLok.** Check your Soundtoys account's iLok ID
  matches the one you're signed in with. Upgrades replace the old license.

## Music library and the T7

Everything you make or collect for Live lives in `~/Music/Production`: the User
Library, packs, sets, samples and Arturia's Resources. A Samsung T7 named
`Music` holds a copy in its `Production` folder: it's the Mini's backup and the MacBook Air's library, kept in step with
[`scripts/sync-production.sh`](scripts/sync-production.sh). [`music-library.md`](music-library.md)
explains what lives where, how to set up each computer, how to sync, and how to
add packs.

## Generated textures

[`tools/textures/gen_textures.py`](../tools/textures/) generates Stable
Audio 2.5 textures on Replicate into `Samples/AI Textures` in Live's User
Library, wherever Settings → Library puts it (here,
`~/Music/Production/Ableton/User Library`). It needs `REPLICATE_API_TOKEN` in the environment and ffmpeg.

## Still open

- The old `chords` repo's Cloudflare token can be deleted at
  dash.cloudflare.com/profile/api-tokens; deploys now use the `music` repo's own.
