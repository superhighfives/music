# Music

I sometimes make music (most recently, as [Brightly](https://wewerebrightly.com)). I studied sound production, but I was never particularly great at it. I realized AI has the ability to help me improve my skills in producing music from the ground up, so I'm doing it in the open.

This repo is where the making happens, kept in the open: the tools I use and build, the lessons I write while learning to remember, the experiments that work and the ones that don't. It has Ableton files for everything so you can grab them.

Or, point your agent at this repo and make your own version. Easy as.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/chords"><img src=".github/readme/chords.png" alt="Chords: the chord lookup, with C major on Move's pad grid"></a>
      <p><strong>Chords</strong><br>Chord shapes on the Ableton Move pad grid, in any key, scale and layout. Connect Move to learn chords, play along with songs and practise.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/production"><img src=".github/readme/production.png" alt="Production: the course's themes"></a>
      <p><strong>Production</strong><br>A step-by-step course in production with Live 12: themes worked through in order, and short recipes that rebuild one sound from a real record.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/theory/major-scale"><img src=".github/readme/theory.png" alt="Theory: the major scale chapter, with a playable keyboard"></a>
      <p><strong>Theory</strong><br>A theory book you can play, from the first note to advanced harmony. Every idea is drawn, and a daily email sends one card each morning.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/ableton"><img src=".github/readme/extensions.png" alt="Extensions: the list of Live extensions to download"></a>
      <p><strong>Extensions</strong><br>Ableton Live Extensions that rewrite a Live Set from a right-click menu: chord maps, famous progressions, ambient soundscapes and more.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/tools"><img src=".github/readme/tools.png" alt="Tools: the studio's tools, each with exercises"></a>
      <p><strong>Tools</strong><br>Everything in the studio, what each tool is for, and short exercises to learn it, linked to the Production lessons that teach the techniques.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://music.charliegleason.com/database"><img src=".github/readme/database.png" alt="Database: the searchable list of sounds and techniques"></a>
      <p><strong>Database</strong><br>Every plugin, Live device, sound and technique in the studio. Search for a tool by name, or for the sound you want, like “grimy delay”.</p>
    </td>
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
