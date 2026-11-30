# Music

I sometimes make music (most recently, as [Brightly](https://wewerebrightly.com)). I studied sound production, but I was never particularly great at it. I realized AI has the ability to help me improve my skills in producing music from the ground up, so I'm doing it in the open.

This repo is where the making happens, kept in the open: the tools I use and build, the lessons I write while learning to remember, the experiments that work and the ones that don't. It has Ableton files for everything so you can grab them.

Or, point your agent at this repo and make your own version. Easy as.

<table>
  <tr>
    <td width="50%"><a href="https://music.charliegleason.com/chords"><img src=".github/readme/chords.png" alt="Chords: chord shapes on Ableton Move's pad grid, in any key and layout"></a><br><a href="https://music.charliegleason.com/chords"><b>Chords</b></a></td>
    <td width="50%"><a href="https://music.charliegleason.com/production"><img src=".github/readme/production.png" alt="Production: a course in music production with Live 12"></a><br><a href="https://music.charliegleason.com/production"><b>Production</b></a></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://music.charliegleason.com/theory/major-scale"><img src=".github/readme/theory.png" alt="Theory: an illustrated theory book you can play"></a><br><a href="https://music.charliegleason.com/theory/major-scale"><b>Theory</b></a></td>
    <td width="50%"><a href="https://music.charliegleason.com/ableton"><img src=".github/readme/extensions.png" alt="Extensions: ableton Live Extensions to download"></a><br><a href="https://music.charliegleason.com/ableton"><b>Extensions</b></a></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://music.charliegleason.com/tools"><img src=".github/readme/tools.png" alt="Tools: the studio, with exercises for each tool"></a><br><a href="https://music.charliegleason.com/tools"><b>Tools</b></a></td>
    <td width="50%"><a href="https://music.charliegleason.com/database"><img src=".github/readme/database.png" alt="Database: a searchable guide to plugins, devices, sounds and techniques"></a><br><a href="https://music.charliegleason.com/database"><b>Database</b></a></td>
  </tr>
</table>

## What's here

| Folder | What it is | Where it lives |
| --- | --- | --- |
| [`web/`](web/) | music.charliegleason.com, the public side of the notebook: [Chords](https://music.charliegleason.com/chords) (chord shapes on the Ableton Move pad grid), [Production](https://music.charliegleason.com/production) (a course in music production with Live 12), [Theory](https://music.charliegleason.com/theory) (an illustrated, playable theory book with a daily email), [Extensions](https://music.charliegleason.com/ableton), [Tools](https://music.charliegleason.com/tools) (the studio, with exercises for each tool) and [Database](https://music.charliegleason.com/database) (a searchable guide to the plugins, devices, sounds and styles I use) | [music.charliegleason.com](https://music.charliegleason.com) |
| [`ableton/`](ableton/) | Ableton Live 12 Extensions I've built for my own sets, plus a Stable Audio texture generator | [Releases](https://github.com/superhighfives/music/releases) |
| [`setup/`](setup/) | The Mac Mini studio: tools, Claude driving Live, plugins and licences, plus the AI-in-Ableton guide | [`setup/README.md`](setup/README.md) |

Every folder is self-contained, with its own `package.json` and lockfile;
nothing is shared between them.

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
