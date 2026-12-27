---
title: Production lessons by email
status: Ready
created: 2026-12-26
updated: 2026-12-26
---

# Production lessons by email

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

- `theory INTEGER NOT NULL DEFAULT 1` and `production INTEGER NOT NULL DEFAULT 0`: which lists the person gets. `active` stays the switch for all email. A person with both lists off has `active = 0`.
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

Start with a spike to decide where the render happens:

1. **In the Worker, at send time**, with Astro's container API (`astro/container`). This is the simplest option if it runs under the Cloudflare adapter.
2. **At build time.** A prerendered route, such as `/production/email/<theme>/<lesson>`, renders each lesson with the email components. The cron reads that HTML from static assets. Use this if option 1 doesn't run in a Worker.

**Settings UI.** Move the email switch out of `web/src/theory/islands/Home.tsx` into one shared panel. Show the panel on `/theory`, `/theory/essays` and `/production`. The panel has a check box for each list and a theme choice for each list.

## Tasks

- [ ] Spike: render one lesson (`sidechain/duck`) to HTML with email components, in the Worker, through `astro/container`. If that fails, use a prerendered route.
- [ ] Write the email components and check that every lesson renders. Add a test like the essays' Gmail size test.
- [ ] Migration: add `theory`, `production` and `production_theme` to `theory_email`.
- [ ] Move the shared send and pick code to `web/src/email/`, and add Production items to the cron's choice.
- [ ] Shared settings panel, with the API extended to set the lists and the Production theme.
- [ ] Unsubscribe link in each email: it stops that list. The page offers to stop all email too.
- [ ] Update "The daily email" in `web/README.md`.

## Decisions

- **Cadence:** one lesson a day.
- **Lists:** neither, Theory, Production, or both. Both is two separate emails.
- **Screenshots:** in the email, as `<img>` tags that point at the site.
- **Recipes:** no recipe emails. Lessons keep their links to relevant recipes.
