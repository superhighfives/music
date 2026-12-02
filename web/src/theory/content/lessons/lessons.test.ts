import { describe, expect, it } from 'vitest'
import { CHAPTERS } from '~/theory/content/book'
import type { Block } from '~/theory/content/lesson'
import { parseRoll, pitchClass } from '~/theory/email/figures'
import { parseNote } from '~/theory/lib/theory'
import { LESSONS } from '.'

/** What's wrong with a block, if anything. */
function problems(b: Block): string[] {
  const out: string[] = []
  const tryIt = (f: () => unknown, what: string) => {
    try {
      f()
    } catch (e) {
      out.push(`${what}: ${(e as Error).message}`)
    }
  }
  if ('roll' in b) {
    const r = b.roll
    tryIt(() => parseRoll(r), 'roll notes')
    tryIt(() => r.mark?.forEach(pitchClass), 'roll mark')
    if (r.names && r.names.length !== r.chords.length) out.push(`roll has ${r.chords.length} columns but ${r.names.length} names`)
    if (Array.isArray(r.beats) && r.beats.length !== r.chords.length) out.push(`roll has ${r.chords.length} columns but ${r.beats.length} beats`)
    if (r.chords.every((c) => c.trim() === '-')) out.push('roll is all rests')
  }
  if ('keys' in b) {
    tryIt(() => b.keys.notes.forEach(parseNote), 'keys notes')
    tryIt(() => b.keys.mark?.forEach(pitchClass), 'keys mark')
    if (b.keys.labels && b.keys.labels.length !== b.keys.notes.length) out.push('keys labels and notes differ in length')
  }
  if ('grid' in b) {
    const lengths = new Set(b.grid.rows.map((r) => r.hits.length))
    if (lengths.size !== 1) out.push('grid rows differ in length')
    if (b.grid.rows.some((r) => /[^xo.]/.test(r.hits))) out.push('grid hits use only x, o and .')
  }
  return out
}

describe('lessons', () => {
  it('cover every card, since each one is a day’s email', () => {
    const missing = CHAPTERS.flatMap((c) => c.cards.filter((card) => !LESSONS[c.id]?.[card.id]?.length).map((card) => `${c.id}.${card.id}`))
    expect(missing).toEqual([])
  })

  it('belong to cards that exist', () => {
    const stray = Object.entries(LESSONS).flatMap(([chapter, lessons]) => {
      const c = CHAPTERS.find((x) => x.id === chapter)
      return Object.keys(lessons).filter((id) => !c?.cards.some((card) => card.id === id)).map((id) => `${chapter}.${id}`)
    })
    expect(stray).toEqual([])
  })

  it('draw only figures that parse', () => {
    const bad = Object.entries(LESSONS).flatMap(([chapter, lessons]) =>
      Object.entries(lessons).flatMap(([id, blocks]) => blocks.flatMap(problems).map((p) => `${chapter}.${id}: ${p}`)),
    )
    expect(bad).toEqual([])
  })
})
