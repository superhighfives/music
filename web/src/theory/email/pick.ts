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
