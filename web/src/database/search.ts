import type { Entry } from './types'

/**
 * Ranks entries for a query. Every query word must match the entry somewhere: as a whole word, as the
 * start of a word, or, for words of five letters or more, with one typo (two from nine letters), so
 * "crystalizer" finds Crystallizer. A title or alias match counts far more than one in the body text.
 * Pure, so the server render, the browser and the tests share it.
 */

interface Field {
  words: string[]
  text: string
  weight: number
}

export interface Indexed {
  id: string
  fields: Field[]
}

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

const words = (text: string) => normalize(text).split(' ').filter(Boolean)

export function index(entry: Entry): Indexed {
  const field = (parts: string[], weight: number): Field => {
    const text = normalize(parts.join(' '))
    // Also index each name with its spaces and hyphens removed, so "echo boy" and "echoboy" both match.
    const joined = parts.map((p) => normalize(p).replaceAll(' ', ''))
    return {
      words: [...new Set([...text.split(' ').filter(Boolean), ...joined])],
      text,
      weight,
    }
  }
  return {
    id: entry.id,
    fields: [
      field([entry.title], 12),
      field(entry.aliases, 7),
      field([entry.summary, ...entry.tools], 3),
      field([entry.what, ...entry.useFor, entry.example.title, ...entry.example.steps], 1),
    ],
  }
}

/** Edit distance, stopping early once it passes `max`. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    let best = i
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost)
      best = Math.min(best, row[j])
    }
    if (best > max) return max + 1
    prev = row
  }
  return prev[b.length]
}

/** How well one query word matches one field: 1 exact, 0.7 prefix, 0.5 one typo away, 0 none. */
function wordMatch(query: string, field: Field): number {
  let best = 0
  const typos = query.length >= 9 ? 2 : query.length >= 5 ? 1 : 0
  for (const word of field.words) {
    if (word === query) return 1
    if (query.length >= 2 && word.startsWith(query)) best = Math.max(best, 0.7)
    else if (typos && best < 0.5 && distance(query, word, typos) <= typos) best = 0.5
  }
  return best
}

/**
 * Entries that match every query word come first. Below them come entries that match at least half of the
 * words in a title, alias or summary, so "grimy delay" also lists EchoBoy (a delay) and Decapitator (grimy).
 */
export function search(entries: Indexed[], query: string): string[] {
  const terms = words(query)
  if (terms.length === 0) return entries.map((e) => e.id)
  const phrase = terms.join(' ')
  const scored: { id: string; full: boolean; score: number }[] = []
  for (const entry of entries) {
    const best = terms.map((term) => Math.max(...entry.fields.map((f) => wordMatch(term, f) * f.weight)))
    const matched = best.filter((b) => b > 0)
    const full = matched.length === terms.length
    const strong = best.filter((b) => b >= 3).length
    if (!full && (terms.length < 2 || strong * 2 < terms.length)) continue
    let score = matched.reduce((sum, b) => sum + b, 0)
    // A multi-word query that appears as written ("grimy delay") ranks above scattered matches.
    if (terms.length > 1) for (const f of entry.fields) if (f.text.includes(phrase)) score += f.weight * 2
    scored.push({ id: entry.id, full, score })
  }
  return scored.sort((a, b) => Number(b.full) - Number(a.full) || b.score - a.score).map((s) => s.id)
}
