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
      <a href="https://music.charliegleason.com/theory/major-scale"><img src=".github/readme/theory.png" alt="Theory: the major scale chapter, with a playable keyboard"></a>
      <p><strong>Theory</strong><br>A theory book you can play, with a drawing for every idea.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/ableton"><img src=".github/readme/extensions.png" alt="Plugins: the list of Live extensions to download"></a>
      <p><strong>Plugins</strong><br>A Max for Live device that names the chord you play, and Live extensions that write chords, progressions and ambient beds into a set.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/tools"><img src=".github/readme/tools.png" alt="Tools: the studio's tools, each with exercises"></a>
      <p><strong>Tools</strong><br>Everything in the studio, with exercises to learn each tool.</p>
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
| [`web/`](web/) | music.charliegleason.com, the public side of the notebook: [Chords](https://music.charliegleason.com/chords) (chord shapes on the Ableton Move pad grid), [Production](https://music.charliegleason.com/production) (a course in music production with Live 12), [Theory](https://music.charliegleason.com/theory) (an illustrated, playable theory book with a daily email), [Extensions](https://music.charliegleason.com/ableton), [Tools](https://music.charliegleason.com/tools) (the studio, with exercises for each tool) and [Database](https://music.charliegleason.com/database) (a searchable guide to the plugins, devices, sounds and styles I use) | [music.charliegleason.com](https://music.charliegleason.com) |
| [`ableton/`](ableton/) | Ableton Live 12 Extensions I've built for my own sets, plus a Stable Audio texture generator | [Releases](https://github.com/superhighfives/music/releases) |
| [`plugins/`](plugins/) | Audio plugins, such as [chord-name](plugins/chord-name/), which shows the chord you play from any MIDI device (VST3, AU and a standalone app) | This repo |
| [`max/`](max/) | Max for Live devices, such as [chord-name](max/chord-name/), which shows the chord you hold | This repo |
| [`setup/`](setup/) | The Mac Mini studio: tools, Claude driving Live, plugins and licenses, plus the AI-in-Ableton guide | [`setup/README.md`](setup/README.md) |

Every folder is self-contained, with its own `package.json` and lockfile;
nothing is shared between them. Two exceptions use the chord code in
`web/src/chords/lib/music.ts`, so that everything names chords the same way:
the plugin's UI (`plugins/chord-name/ui/main.ts`) imports it, and
`max/chord-name/test.mjs` checks the Max device's copy against it. `max/` has
no dependencies, so it has no `package.json`.

## Claude and Live

[`.mcp.json`](.mcp.json) adds the AbletonMCP server (telemetry and dataset
sharing off) whenever Claude Code runs in this repo, so it can drive Live. See
[`setup/README.md`](setup/README.md) for the Live side.

## Working in a folder

`cd` into it and use its own scripts: `pnpm install`, then `pnpm dev`, `pnpm build`
and so on. Each folder's README has the details.

## Deploys

`web/` is an Astro site on a Cloudflare Worker, deployed
with Alchemy. Its workflow, `.github/workflows/web.yml`, only runs when `web/`
changes: each pull request is type-checked, tested and deployed to its own
preview, which is removed when it closes; pushes to `main` deploy the live site.
See [`web/README.md`](web/README.md#deploy) for the stages and secrets.

`ableton/` doesn't deploy. Extensions are released by hand as `.ablx` files, with
tags prefixed `ableton/` (see its README).

## History

`chords/` and `ableton/` were separate repos, `superhighfives/chords` and
`superhighfives/ableton`, now archived. Their full histories were moved into
these folders, so `git log --follow` on a chords file goes back to the first
commit. chords and sounds were separate apps at chords.charliegleason.com and
sounds.charliegleason.com until they moved into `web/`; those addresses are
gone. Ableton's
earlier release tags are `ableton/progressive-1.0.0` and
`ableton/reverse-midi-1.0.0`.
