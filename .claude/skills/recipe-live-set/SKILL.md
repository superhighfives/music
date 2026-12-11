---
name: recipe-live-set
description: >-
  Build the downloadable Ableton Live set and step screenshots for a Production
  recipe (web/src/production/recipes/<id>.mdx). Use when asked to make a Live
  set, an .als download, or screenshots for a recipe or lesson.
---

# Recipe Live set and screenshots

Each recipe page can offer a Live set and one screenshot per step. They live in
`web/public/recipes/<id>/` as `<id>.als` and `step-<n>.webp`, and the MDX uses
`<Shot>` (see `web/src/production/mdx/Shot.astro`).

## Order of work

1. **Read the recipe.** List what each step needs to show on screen.
2. **Start a new set.** Never change the set the user has open. Send ⌘N to Live
   only if Live does not ask to save the open set; if it asks, stop and ask the user.
3. **Build with AbletonMCP first.** Tempo, track names, devices, clips, notes
   and device parameters. Use the site's default key and tempo (C minor, 71 BPM)
   unless the user names others, and say so beside the download.
4. **Do the rest with the mouse.** AbletonMCP cannot set routing (Audio To,
   Vocoder carrier source), sends, the Scale menus or delete tracks. Use
   `cliclick` after a full-screen capture to find coordinates (see below).
5. **Save the set before any screenshot.** File → Save Live Set As… to
   `~/Documents/Music/Ableton/Recipes/<Title>`. An unsaved set shows "Untitled" in the
   window title, and every screenshot taken before saving must be retaken.
6. **Take the screenshots** (below), one per step, in step order.
7. **Check the .als.** It is gzipped XML. Unzip it and search for `/Users/`,
   the user's name and email. Paths from Ableton's own template (for example
   `/Users/nsh/...`) are expected. Copy it to `web/public/recipes/<id>/<id>.als`.
8. **Wire up the page.** Add a `set` entry (key, tempo, Live version, a note
   on empty tracks) to the recipe in `web/src/production/catalog.ts`. The
   page shows it with the download button under the recipe rail. Add `<Shot>`
   after each step's `</div>` inside its `<li>`, with `width`/`height` at
   display size (half the file's pixels). Give full-window shots a
   `focus={[x, y, w, h]}` in file pixels around the part the step is about,
   usually the device panel. The step shows only that part, at half its pixel
   size, and a click opens the whole window in a dialog. Keep the crop off the
   colored track strips.
9. **Verify** on `pnpm dev`: the set downloads, every image loads, then run
   `pnpm typecheck` and `pnpm test` in `web/`.

## Stop and ask the user

- **macOS privacy prompts** ("would like to access files in your Desktop
  folder", Apple Music media library). Never click Allow or Don't Allow.
- Live asking to save or discard a set you did not make.
- Any personal content on screen that would end up in a screenshot.

## Screenshots

- **Capture the Live window only**, so notifications and other apps never
  appear: `screencapture -x -o -l <windowID> -t png out.png`. Get the window ID
  with this Swift snippet (run with `swift file.swift`):

  ```swift
  import CoreGraphics
  let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly], kCGNullWindowID) as! [[String: Any]]
  for w in list where (w["kCGWindowOwnerName"] as? String ?? "").hasPrefix("Live") && (w["kCGWindowLayer"] as? Int) == 0 {
    print(w["kCGWindowNumber"]!, w["kCGWindowName"] ?? "")
  }
  ```

- **Find click targets** with a full-screen capture
  (`screencapture -x -o -t png raw.png`). Screen points are pixels ÷ 2 on a
  Retina display. Bring Live forward first:
  `osascript -e 'tell application "Ableton Live 12 Beta" to activate'`.
- **Show the right panel.** Click a track's title bar to select it. Shift+Tab
  switches the bottom panel between Clip View and Device View. Double-click a
  clip to open it. Use Fold in the piano roll to show only the used notes.
- **Check the clip's own Scale.** Clips keep their own scale (default Major),
  and selecting a clip shows its scale in the toolbar. Set it to match the key.
- **Crop for detail.** Crop with `ffmpeg -vf crop=<w>:<h>:<x>:<y>`, for
  example the piano roll for a voice-leading step or the mixer for routing.
  Do not use `sips -c`: with `--cropOffset 0 0` it crops from the center.
- **Crop off the status bar.** It shows the full path of the selected file,
  with the home folder. End every image above it, and check the bottom rows.
- **Convert at full Retina size**: `cwebp -quiet -lossless -z 9 in.png -o step-<n>.webp`.
  Do not resize: a crop needs 2 file pixels per CSS pixel to stay sharp.
  Lossless is smaller than lossy for flat UI and keeps text edges clean.

## Parameter notes

AbletonMCP values are often normalized (0–1), not display units. Set a value,
then read the display in a cropped capture and adjust. Known mappings:

- **EQ Eight frequency:** `f = 10 × 2200^v` Hz (90 Hz ≈ 0.2855, 150 Hz ≈ 0.352).
  Filter type 1 is a 12 dB/oct low cut.
- **Compressor ratio:** 0.6667 → 3:1; 0.75 → 4:1.
- **Vocoder band range:** values are log10 Hz (80 Hz = 1.903, 12 kHz = 4.079).
  Bands and carrier routing are not exposed; set them by mouse.
- **Drift Env 1 Attack:** about 0.168 → 8 ms (0.15 → 4.6 ms, 0.3 → 146 ms).
