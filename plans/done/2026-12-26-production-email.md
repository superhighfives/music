---
title: Production lessons by email
status: Complete
created: 2026-12-26
updated: 2026-12-28
---

# Production lessons by email

## Overview

Production has a daily email: one lesson a day, from every theme in order or from one theme, with the lesson's settings sheets, steps and screenshots and a link to its page. It is separate from the Theory essay email. Someone can get neither, one or both, and both is two emails. It shipped in PR #35 on 2026-12-28, with follow-ups that day for the panel layout, one typeface in sheets, the Production palette and dark mode.

## Architecture

- **Data.** `theory_email` stays the per-person row. `active` is the Theory switch. Migration `0004_production_email.sql` adds `production`, `production_theme` and `production_last_sent_on`. Sends share `theory_email_sent`, with `production.<theme>.<lesson>` keys. *Change from the approach:* the plan had a new `theory` column and `active` as a switch for all email. Keeping `active` as the Theory switch left the Theory code and existing rows unchanged.
- **Sending.** `web/src/production/email/daily.ts` picks with the Theory picker (`pickThemed`) and sends from `production@charliegleason.com`. The cron in `web/src/worker.ts` runs both lists independently, so a failure in one doesn't stop the other. `daily.ts` takes the renderer as a parameter, so unit tests run without Astro.
- **Rendering.** `render.ts` renders the lesson's MDX in the Worker with `astro/container`, through `Lesson.astro` and the email components in `mdx/`. Site components without an email version become a note that points at the site. After the render, every root-relative link and image becomes absolute, and every unstyled link gets the link color. `shell.ts` wraps the body and makes the plain-text part.
- **Look.** `style.ts` holds the site's light palette as hex. `dark.ts` adds dark mode with the same per-declaration rules as the Theory email (`darkStyle` in `web/src/theory/email/dark.ts`). Gmail ignores the dark rules and shows light.
- **Settings and unsubscribe.** `web/src/production/islands/DailyEmail.tsx` is first on `/production` and uses the same API as Theory, with `list: 'production'`. *Change from the approach:* each page has its own panel, not one shared panel, so each sits beside what it sends. The theme is a select, since the course has many themes. Each email's unsubscribe link stops only its list, and the page also offers "Stop every email."
- **Tests.** `pnpm test` runs a second pass under `vitest.astro.config.ts` for `*.astro.test.ts`. It renders every lesson and checks for islands, relative links, size under 90 KB and a dark color for every inline color.

## Goal

Let someone get one Production lesson a day by email. They choose neither list, Theory, Production, or both. Both means two separate emails a day. Each person has one subscription row, one settings panel and one unsubscribe link.

## Context

- The Theory email is one row per person in `theory_email` (`web/migrations/0002_theory_email.sql`). Sends are recorded by key in `theory_email_sent`. A key has a prefix, such as `essay.<id>`, so other kinds of items can share the table (`web/src/theory/email/daily.ts`).
- Essays can go by email because they are plain data blocks, and `email/figures.ts` draws those as tables with inline styles (`web/src/theory/content/lesson.ts`).
- Production lessons are MDX files with Astro components (`web/src/production/mdx/`). The catalog has 58 lessons in themes, plus 2 recipes (`web/src/production/catalog.ts`). A lesson is about 300 words. Nothing can turn this MDX into email HTML today, so most of the work is here.
- Components in the lessons, by count: `Cell` 423, `Row` 141, `Sheet` 81, `Steps` 62, `Task` 60, `Note` 46, `Shot` 36, `V` 29. There are also 10 one-off charts and diagrams (`DuckChart`, `SidechainFlow`, `EqChart` and others).
- `V` shows a value that follows the key and tempo in the page masthead (`DEFAULT_SETTINGS` in `web/src/production/lib/music.ts`: D minor, 70 BPM). An email can't change it, so it needs a fixed value.
- The site renders on the server in a Worker (`output: 'server'`, `web/astro.config.ts:11`). Lesson MDX renders when a request comes in (`web/src/production/content.ts`).

## Approach

**Subscription.** Keep `theory_email` as the per-person row. It already holds the address, the token and `last_sent_on`. A migration adds:

- `production INTEGER NOT NULL DEFAULT 0`: the production list's switch. `active` stays the theory list's switch, so the theory code and existing rows don't change. A person with both lists off has `active = 0` and `production = 0`.
- `production_theme TEXT`: their chosen Production theme, or NULL for every lesson in order. This works the same way as `theme` does for essays.
- `production_last_sent_on TEXT`: the UTC day of the last Production email. Each list has its own day, so a failed send on one list doesn't block or repeat the other. `last_sent_on` stays the Theory day.

Existing subscribers keep getting Theory and nothing else. Production sends go in `theory_email_sent` with the key `production.<theme>.<lesson>`. The table names become a little misleading. Rename them later if that matters. It isn't needed for this work.

**Choosing what to send.** Reuse `pickThemed` (`web/src/theory/email/pick.ts`) with the Production catalog. It already works for any themed list of items. Move the send code that isn't Theory-specific out of `web/src/theory/email/` into a shared place, such as `web/src/email/`. The cron sends each list on its own: one query and one send per list, with its own subject line and From name ("Production").

**Rendering a lesson.** The MDX module takes a `components` prop (`content.ts`). Give it a second set of components, written for email:

- `Sheet`, `Row` and `Cell` become a table with inline styles.
- `Steps` becomes `<ol>`. `Task` and `Note` become boxed paragraphs, the same as the Theory `aside`.
- `Shot` becomes `<img src="https://music.charliegleason.com/lessons/...">` with the `width`, `height` and `alt` the lesson already gives it. The image loads from the site, so it doesn't count toward Gmail's 102 KB HTML limit. It drops the focus crop and the viewer. The files are WebP. Gmail and Apple Mail show WebP, but Outlook for Windows doesn't, so there the `alt` text shows. Accept that limit for now.
- `V` becomes the value for the lesson's Live set key and tempo, if it has a set. If it doesn't, use the value for `DEFAULT_SETTINGS`, and add "(at 70 BPM)" after it.
- The one-off charts become a link: "See the chart on the site."
- Links inside the lesson, such as the recipe link in `songs/voicing.mdx`, become absolute URLs. Recipes are not sent as emails of their own.

The render happens **in the Worker, at send time**, with Astro's container API (`astro/container`). A spike (branch `spike/production-email`) proved this in workerd with the real `astro build` output, so the prerendered fallback isn't needed. Two things the spike found:

- The MDX renderer must be imported and registered by hand (`addServerRenderer`), or the render fails with `NoMatchingRenderer` (`web/src/production/email/render.ts`).
- Lessons often link with raw `<a>` tags, which MDX doesn't pass through its components. The render makes every root-relative `href` and `src` absolute after the fact.

Any site component without an email version, such as a chart, becomes a note that points at the site, so a new chart can't pull an island into an email (`web/src/production/email/Lesson.astro`).

**Settings UI.** Each page keeps its own panel: the theory panel on `/theory` and `/theory/essays`, and a production panel on `/production` (`web/src/production/islands/DailyEmail.tsx`). Both use the same API. This is smaller than one shared panel, and each panel sits beside the content it sends.

## Tasks

- [x] Spike: render one lesson (`sidechain/duck`) to HTML with email components, in the Worker, through `astro/container`.
- [x] Write the email components and check that every lesson renders, with absolute links, under 90 KB (`render.astro.test.ts`).
- [x] Migration: add `production`, `production_theme` and `production_last_sent_on` to `theory_email`.
- [x] Production send and pick (`web/src/production/email/daily.ts`), reusing the theory picker, and the cron runs both lists.
- [x] Production settings panel, with the API extended for `list: 'production'`.
- [x] Unsubscribe link in each email: it stops that list. The page offers to stop all email too.
- [x] Update "The daily email" in `web/README.md`.
- [x] Deploy, and check that the migration applied. PR #35 merged and deployed on 2026-12-28; production `theory_email` has the three new columns.
- [x] Check that Email Service accepts `production@charliegleason.com` as a sender. A preview arrived on 2026-12-28.
- [x] Send a preview to yourself, and look at it in Gmail and Apple Mail.

## Decisions

- **Cadence:** one lesson a day.
- **Lists:** neither, Theory, Production, or both. Both is two separate emails.
- **Screenshots:** in the email, as `<img>` tags that point at the site.
- **Recipes:** no recipe emails. Lessons keep their links to relevant recipes.
