# Plans

Implementation plans for this repo, as markdown files. A plan moves through four states, one folder each:

- **backlog/**: rough ideas, not scoped. Not ready to work on.
- **ready/**: fully specified. Anyone, human or agent, can pick it up.
- **in-progress/**: being built now. Update it as decisions change.
- **done/**: shipped. Records what was actually built.

Plans normally move `backlog → ready → in-progress → done`. Moving back is fine if the scope changes or the work stops. Then update `status` and `updated`.

This file is the source of truth for this repo. It wins over the `plans` skill if they disagree.

## Names

Start each file name with its creation date, then a short kebab-case name, such as `2026-12-05-release-amber.md`. The date matches `created`. The name stays the same in every state. Only the folder changes.

## Frontmatter

```yaml
---
title: Release Amber
status: Ready # Backlog | Ready | In Progress | Complete
created: 2026-12-05
updated: 2026-12-05
---
```

`status` matches the folder. Keep `updated` current when you change the file.

## Template

```markdown
---
title: <short title>
status: Ready
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# <Title>

## Goal
One or two sentences on what this plan does and why.

## Context
Background, constraints, and links to related plans or issues.

## Approach
How to build it, in enough detail for someone else to pick it up.

## Tasks
- [ ] The work, as a checklist.

## Open questions
Anything not decided. Settle or remove these before the plan moves to `ready/`.
```

## Finish a plan

1. Move the file to `done/`.
2. Set `status: Complete` and update `updated`.
3. Add an **Overview** (what was built, for a reader a year from now) and an **Architecture** section (how the parts fit, and each change from the approach, with the reason).

Don't delete plans from `done/`. If you stop a plan, move it to `done/` with an Overview that says why.
