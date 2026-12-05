import { describe, expect, it } from 'vitest'
import { CHAPTERS } from '~/theory/content/book'
import { blockProblems } from '~/theory/content/check'
import { LESSONS } from '.'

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
      Object.entries(lessons).flatMap(([id, blocks]) => blocks.flatMap(blockProblems).map((p) => `${chapter}.${id}: ${p}`)),
    )
    expect(bad).toEqual([])
  })
})
