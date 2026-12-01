import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { CARDS, CHAPTERS, PARTS } from './book'

describe('the book', () => {
  it('gives every chapter a unique, URL-safe id and its own MDX file', () => {
    const ids = CHAPTERS.map((c) => c.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.filter((id) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id))).toEqual([])
    const missing = ids.filter((id) => !existsSync(fileURLToPath(new URL(`../chapters/${id}.mdx`, import.meta.url))))
    expect(missing).toEqual([])
  })

  it('keys every card uniquely, since the daily email tracks cards by key', () => {
    const keys = CARDS.map((c) => c.key)
    expect(new Set(keys).size).toBe(keys.length)
  })

  it('gives every check question an answer among its options', () => {
    const bad = CHAPTERS.flatMap((c) =>
      c.check.filter((q) => !Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length).map(() => c.id),
    )
    expect(bad).toEqual([])
  })

  it('never lists a written chapter as still planned', () => {
    const titles = new Set(CHAPTERS.map((c) => c.title))
    expect(PARTS.flatMap((p) => p.planned.map((x) => x.title)).filter((t) => titles.has(t))).toEqual([])
  })
})
