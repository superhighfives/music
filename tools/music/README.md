# music

The chord code that the site, the plugin and the Max device share, so that they all name chords the same way.

- `music.ts` holds the scales, chord shapes, Move's pad grid and the chord names. `nameHeld` names the notes you hold, and `closestChord` finds the nearest chord when no chord fits.
- The site imports it as `~music` (see `web/astro.config.ts`). Its tests run with the site's: `pnpm test` in `web/`.
- The plugin's UI ([`tools/plugins/chord-name/ui/main.ts`](../plugins/chord-name/ui/main.ts)) imports it with a relative path.
- The Max device can't import files, so [`chord-name.js`](../max/chord-name/chord-name.js) keeps a copy of `NAMED_CHORDS`. Its `test.mjs` checks that both name every note set the same way.

A change here deploys the site, because the site's workflow also runs on `tools/music/`.
