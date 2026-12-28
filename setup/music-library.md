# The music library

Where everything for Live lives, how to set up a computer to use it, and how
the Mini and the MacBook Air share it through the T7.

Last checked: 12 December 2026.

## The short version

- **One folder holds everything you make or collect:** `~/Music/Production`.
- **The Mini is the base.** Its `~/Music/Production` is the real library.
- **The T7 (a Samsung drive named `Music`) is the Mini's backup and the
  Air's library.** Its `Production` folder is a copy of `~/Music/Production`.
  On the Air, `~/Music/Production` is a link to that folder, so every path is
  the same on both computers.
- **Apps, plugins and licenses are installed on each computer.** Only sounds,
  presets and projects live in the library.

## What lives where

```
~/Music/Production/
├── Ableton/
│   ├── User Library/      presets, racks, clips, grooves, Remote Scripts,
│   │   │                  Samples/AI Textures (from tools/textures)
│   │   └── Templates/     Experiment.als, Sketch.als: Live's browser lists these
│   ├── Factory Packs/     installed packs: Goldbaby's TDMC_Live, ClyphX Pro
│   └── Live Recordings/   Live's temporary projects, for sets you haven't saved
├── Samples/               your own recordings (Blank Tape Sessions, Voicemails)
│                          and any sample folders you buy
└── Arturia/               Arturia's Resources: presets and sampled instruments
```

Your Live sets (Lessons, Recipes and Songs) are in `~/Documents/Music`, in
iCloud. The sync doesn't copy them, so the T7 doesn't back them up.

**Keep templates in `User Library/Templates`.** Live's browser lists templates
only from there, so a template saved anywhere else doesn't show under
Templates. To make one, open the set and use File → Save Live Set As Template.
Then push, so that the Air has it too.

The site's downloads in `web/public/templates/` are separate copies. When you
change one, copy it to `User Library/Templates` too, or Live keeps opening the
old version.

The rest of `~/Music` belongs to Apple (Music, Audio Music Apps), which is why
the library has its own folder.

These stay on each computer, outside the library:

| What | Where |
| --- | --- |
| Live itself, and its Core Library | `/Applications/Ableton Live 12 …app` |
| Live's settings, including where the library is | `~/Library/Preferences/Ableton/Live <version>/` |
| Plugins (VST3, Audio Units) | `/Library/Audio/Plug-Ins/` |
| Plugin licenses | each vendor's app or iLok |
| Extensions (ambient, chords…) | installed in Live's Settings → Extensions |

**Keep the library out of `~/Documents`.** iCloud syncs Desktop & Documents on
this Mac, and with Optimize Mac Storage on, macOS removes local copies of files
it thinks you don't use. A sample that's only in iCloud is missing when Live
needs it.

## Set up a computer

### The Mini

The library already exists, so this is only Live's and Arturia's settings. In
Live's **Settings**:

| Page | Setting | Value |
| --- | --- | --- |
| Library | Location of User Library | `~/Music/Production/Ableton/User Library` |
| Library | Installation Folder for Packs | `~/Music/Production/Ableton/Factory Packs` |
| File & Folder | Temporary Folder | `~/Music/Production/Ableton/Live Recordings` |
| Library | Collect Files on Export | Always |

Collect Files on Export copies the samples a set uses into its project folder,
so a set still opens if a sample moves or a pack is removed.

In the browser sidebar, click **Add Folder…** and add `~/Music/Production/Samples`
so your own samples show up as a Place.

In Arturia Software Center, set **Preferences → Folders → Resources** to
`~/Music/Production/Arturia`. Let it move the files; don't move them by hand, or
licenses can stop working.

### The Air

1. Plug in the T7, then link the library to it, so every path matches the Mini's:

   ```sh
   ln -s /Volumes/Music/Production ~/Music/Production
   ```

2. Install Live, the plugins and their licenses on the Air, as in the
   [setup README](README.md).
3. Set Live's and Arturia's folders exactly as on the Mini, above. Because of the
   link, the paths are the same.

When the drive is unplugged, the link leads nowhere: Live falls back to its
default User Library until you plug it back in.

## Keep the Mini and the T7 in step

[`scripts/sync-production.sh`](scripts/sync-production.sh) copies the library one way at a
time. Run it on the Mini, with the T7 plugged in. On the Air it refuses: there,
`~/Music/Production` is the drive itself, so there's nothing to sync.

```sh
zsh setup/scripts/sync-production.sh status # what changed on each side, then choose which way
zsh setup/scripts/sync-production.sh push   # Mini → T7: back up, or before taking the drive
zsh setup/scripts/sync-production.sh pull   # T7 → Mini: when it comes back with work from the Air
```

A normal week looks like this:

```mermaid
flowchart LR
  A[Work on the Mini] -->|push| B[Take the T7]
  B --> C[Work on the Air]
  C --> D[Bring the T7 back]
  D -->|pull| A
```

- **Push regularly, even if the T7 stays home.** That's the backup.
- **Only the drive's `Production` folder is synced.** Anything else on the
  drive is left alone.
- **Each computer keeps its own app files.** A sync doesn't copy or delete
  Live's temporary projects (`Ableton/Live Recordings`), Arturia's plug-in
  state (its `tmp/` folders), Arturia's backup of its tags (`Arturia/Backup`)
  or Finder's `Icon` files.
- **App state is synced but not reviewed.** Arturia's preset database and tags,
  and Live's browser index (`Ableton Folder Info/*.xmp`), change each time the
  apps open. `status` shows them as one "App state" line. They don't stop a
  push or a pull.
- **Each sync compares the two sides first (a spinner shows it's working), then shows what it will do and asks,** for example `Push ~/Music/Production → /Volumes/Music/Production: 12 new, 3 changed, 5 deleted on the drive`. Add `--dry-run` to list every file instead, or `--yes` to skip the question.
- **Not sure which way to go? Run `status`.** It lists what is new, changed
  and deleted on the Mini and on the drive since the last sync, and the files
  changed on both. Then press `p` to push, `l` to pull, or any other key to stop.
  If the sync would undo changes on the other side, it says how many and asks
  again. Add `--dry-run` to list every file and not ask.
- **A sync mirrors.** Afterwards the side it copied to matches the other
  exactly: files deleted on one side are deleted on the other, with no copies
  kept. Check a dry run if you're unsure.
- **The drive remembers its last sync.** A push stops if the drive has changed
  since then, which means you have Air work to pull first. A pull stops if the
  Mini has changed, which means you have Mini work to push first. `--force`
  overrides that and overwrites those changes.
- **Don't change the same project on both computers between syncs.** The sync
  copies whole files, so one side's changes would replace the other's.

## Add a pack

- **A Live Pack (`.alp`):** open it with Live. A third-party pack asks where to
  install it: press ⌘⇧G, enter `~/Music/Production/Ableton/Factory Packs`, and
  click Open. If it doesn't appear under Packs in the browser, quit and reopen
  Live.
- **A pack that is a plain folder** (no `.alp`), such as TDMC_Live: copy it to
  `~/Music/Production/Ableton/Factory Packs`. Live lists it under Packs only if
  it has `Ableton Folder Info/Properties.cfg`. Copy that file from ClyphX Pro
  and change `PackDisplayName` and `PackUniqueID` to the folder's name. Then
  quit Live, add a `LibrarySliceInfo` line for the folder under `SliceInfoList`
  in `Library.cfg`, and open Live again.
- **A folder of samples:** put it in `~/Music/Production/Samples`.
- **Ableton's own packs** (Lost and Found, Drum Essentials, Drum Machines and the
  rest of Suite): install them from the browser's Packs → Available Packs. They
  go to the same Packs folder.

Push afterwards, so the backup has it too.

A pack installed on one computer reaches the other as a folder, through a
sync. Its files arrive, but Live doesn't list it under Packs until its own
`Library.cfg` has an entry for it. Pull first, so the pack's
`Ableton Folder Info/Properties.cfg` is there. Then quit Live and add a line
under `SliceInfoList`, using the `PackUniqueID` from that file and an `Id` that
isn't used elsewhere in `Library.cfg`:

```xml
<LibrarySliceInfo Id="150" Path="/Users/superhighfives/Music/Production/Ableton/Factory Packs/TDMC_Live" DisplayName="TDMC_Live" UniqueId="TDMC_Live" />
```

## Move the User Library

Live keeps the User Library's location in `Library.cfg`, in its newest settings
folder (`~/Library/Preferences/Ableton/Live <version>/`). To move it, quit Live,
move the folder, then either set it again in Settings → Library, or change the
two paths in `Library.cfg`: the User Library's `ProjectPath`, and the path of any
pack listed under `SliceInfoList`, such as ClyphX Pro. Ambient and the textures
tool read the User Library's location from Live's setting, so they follow it.
The sync script always uses `~/Music/Production`.

A Live beta update starts a fresh settings folder. Check these settings after
each update.
