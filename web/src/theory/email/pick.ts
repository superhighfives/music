/**
 * The next item for someone, given when they were sent each item before (by key). The first item in
 * order they haven't had wins, so an essay added early in the list is picked up next. Once they've had
 * every item, the one sent longest ago comes round again.
 */
export function pickNext<T extends { key: string }>(items: T[], sent: Map<string, number>): { item: T; review: boolean } | null {
  if (!items.length) return null
  const fresh = items.find((c) => !sent.has(c.key))
  if (fresh) return { item: fresh, review: false }
  const oldest = items.reduce((a, b) => ((sent.get(b.key) ?? 0) < (sent.get(a.key) ?? 0) ? b : a))
  return { item: oldest, review: true }
}

/** The UTC day, YYYY-MM-DD. */
export const utcDay = (d: Date) => d.toISOString().slice(0, 10)

/** An item with the theme it belongs to. */
type Themed = { key: string; theme: string }

/**
 * The next item for someone who chose a theme (`theme`, or null for everything in order). Their theme's
 * first unsent item wins. Once they've had all of it, the next theme in order with an unsent item takes
 * over, wrapping round, and `theme` says which, so it can be stored as their new choice. Once they've had
 * everything, the one sent longest ago comes round again, and their theme stays as it was.
 */
export function pickThemed<T extends Themed>(
  items: T[],
  themes: string[],
  theme: string | null,
  sent: Map<string, number>,
): { item: T; review: boolean; theme: string | null } | null {
  const start = theme === null ? -1 : themes.indexOf(theme)
  if (start === -1) {
    const picked = pickNext(items, sent)
    return picked && { ...picked, theme: null }
  }
  for (let i = 0; i < themes.length; i++) {
    const id = themes[(start + i) % themes.length]
    const fresh = items.find((c) => c.theme === id && !sent.has(c.key))
    if (fresh) return { item: fresh, review: false, theme: id ?? null }
  }
  const picked = pickNext(items, sent)
  return picked && { ...picked, theme }
}
