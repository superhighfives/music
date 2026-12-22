# Music

I sometimes make music, most recently as [Brightly](https://wewerebrightly.com). I studied sound production, but I was never particularly great at it. AI can help me get better at producing music from the ground up, so I'm doing it in the open.

This repo and [its site](https://music.charliegleason.com) are where the making happens: the tools I use and build, the lessons I write while learning so I remember them, and the experiments that work and the ones that don't. There are Ableton files for everything, so you can grab them.

Or point your agent at this repo and have it make your own version, built around the tools and plugins you use. Easy as.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/chords"><img src=".github/readme/chords.png" alt="Chords: the chord lookup, with C major on Move's pad grid"></a>
      <p><strong>Chords</strong><br>Chord shapes on Ableton Move's pad grid, in any key and layout.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/production"><img src=".github/readme/production.png" alt="Production: the course's themes"></a>
      <p><strong>Production</strong><br>A course in production with Live 12, plus recipes that rebuild real sounds.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/theory/lessons/major-scale"><img src=".github/readme/theory.png" alt="Theory: the major scale chapter, with a playable keyboard"></a>
      <p><strong>Theory</strong><br>A theory book you can play, with a drawing for every idea.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/plugins"><img src=".github/readme/plugins.png" alt="Plugins: Chord Name, the Max for Live device and the Live extensions, each with a screenshot and a download"></a>
      <p><strong>Plugins</strong><br>Amber, an ambient noise maker, a plugin and a Max for Live device that name the chord you play, and Live extensions that write chords, progressions and ambient beds into a set.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/studio"><img src=".github/readme/studio.png" alt="Studio: the studio's tools, each with exercises"></a>
      <p><strong>Studio</strong><br>Everything in the studio, with exercises to learn each tool.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/database"><img src=".github/readme/database.png" alt="Database: the searchable list of sounds and techniques"></a>
      <p><strong>Database</strong><br>Every plugin, device, sound and technique, searchable by the sound you want.</p>
    </td>
  </tr>
</table>

## What's here

| Folder | What it is | Where it lives |
| --- | --- | --- |
| [`web/`](web/) | music.charliegleason.com, the public side of the notebook: [Chords](https://music.charliegleason.com/chords) (chord shapes on the Ableton Move pad grid), [Production](https://music.charliegleason.com/production) (a course in music production with Live 12), [Theory](https://music.charliegleason.com/theory) (an illustrated, playable theory book with a daily email), [Plugins](https://music.charliegleason.com/plugins) (plugins, a Max for Live device and Live extensions to download), [Studio](https://music.charliegleason.com/studio) (the studio, with exercises for each tool) and [Database](https://music.charliegleason.com/database) (a searchable guide to the plugins, devices, sounds and styles I use) | [music.charliegleason.com](https://music.charliegleason.com) |
| [`tools/`](tools/) | What I build for Live: [Extensions](tools/extensions/) for my own sets, a [Max for Live device](tools/max/chord-name/) and a [plugin](tools/plugins/chord-name/) (VST3, AU and a standalone app) that show the chord you play, [Amber](tools/plugins/amber/), an ambient noise maker (VST3, AU and a standalone app), [Padlight](tools/apps/padlight/), a menu bar app that plays Live from Move with the pads lit in Live's key, [Live Key](tools/max/live-key/), the device that sends it the key, a Stable Audio [texture generator](tools/textures/), and the [chord code](tools/music/) they share with the site | [Releases](https://github.com/superhighfives/music/releases) |
| [`setup/`](setup/) | How to set up a Mac studio: tools, Claude driving Live, plugins and licenses, plus the AI-in-Ableton guide | [`setup/README.md`](setup/README.md) |

Every folder is self-contained, with its own `package.json` and lockfile.
The exception is the chord code in [`tools/music/music.ts`](tools/music/), so
that everything names chords the same way. The site imports it as `~music` and
runs its tests. The plugin's UI imports it, and the Max device's test checks
its copy against it. `tools/max/` and `tools/music/` have no dependencies, so
they have no `package.json`.

## Claude and Live

[`.mcp.json`](.mcp.json) adds the AbletonMCP server (telemetry and dataset
sharing off) whenever Claude Code runs in this repo, so it can drive Live. See
[`setup/README.md`](setup/README.md) for the Live side.

## Working in a folder

`cd` into it and use its own scripts: `pnpm install`, then `pnpm dev`, `pnpm build`
and so on. Each folder's README has the details.

## Deploys

`web/` is an Astro site on a Cloudflare Worker, deployed
with Alchemy. Its workflow, `.github/workflows/web.yml`, only runs when `web/` or
`tools/music/` changes: each pull request is type-checked, tested and deployed to its own
preview, which is removed when it closes; pushes to `main` deploy the live site.
See [`web/README.md`](web/README.md#deploy) for the stages and secrets.

`tools/` doesn't deploy. Extensions are released by hand as `.ablx` files, with
tags prefixed `ableton/` (see [`tools/extensions/`](tools/extensions/)). Chord Name's
plugin and Max device share one release, tagged `chord-name-<version>` (see
[`tools/plugins/chord-name/`](tools/plugins/chord-name/)). Amber is tagged `amber-<version>` (see
[`tools/plugins/amber/`](tools/plugins/amber/)).

## History

`chords/` and `ableton/` were separate repos, `superhighfives/chords` and
`superhighfives/ableton`, now archived. Their full histories were moved into
these folders, so `git log --follow` on a chords file goes back to the first
commit. `ableton/` later moved to `tools/extensions/`. chords and sounds were separate apps at chords.charliegleason.com and
sounds.charliegleason.com until they moved into `web/`; those addresses are
gone. Ableton's
earlier release tags are `ableton/progressive-1.0.0` and
`ableton/reverse-midi-1.0.0`.
