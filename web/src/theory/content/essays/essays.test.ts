import { describe, expect, it } from 'vitest'
import { chapterSections } from '~/theory/chapters'
import { findChapter } from '~/theory/content/book'
import { blockProblems } from '~/theory/content/check'
import type { Block, Essay } from '~/theory/content/lesson'
import { LINK } from '~/theory/email/figures'
import { renderEmail } from '~/theory/email/render'
import { ESSAYS, findEssay, PLANNED } from '.'

/** Every piece of text in an essay that may hold a link. */
function texts(e: Essay): string[] {
  const of = (b: Block): string[] => {
    if ('h' in b) return [b.h]
    if ('p' in b) return [b.p]
    if ('list' in b) return b.list
    if ('try' in b) return b.try
    if ('aside' in b) return [b.aside]
    if ('roll' in b) return [b.roll.caption]
    if ('keys' in b) return [b.keys.caption]
    return [b.grid.caption]
  }
  return [e.dek, ...e.body.flatMap(of)]
}

/** Why a link target doesn't open a page, if it doesn't. */
function badTarget(target: string): string | null {
  if (target.startsWith('essays/')) return findEssay(target.slice('essays/'.length)) ? null : 'no such essay'
  const [chapterId = '', section] = target.split('#')
  const chapter = findChapter(chapterId)
  if (!chapter) return 'no such chapter'
  if (section && !chapterSections(chapter.id, chapter.check.length > 0).some((s) => s.id === section)) return 'no such section'
  return null
}

const words = (e: Essay) => texts(e).join(' ').split(/\s+/).length

describe('essays', () => {
  it('have unique ids', () => {
    const ids = ESSAYS.map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('draw on chapters that exist', () => {
    const missing = ESSAYS.flatMap((e) => e.chapters.filter((c) => !findChapter(c)).map((c) => `${e.id}: ${c}`))
    expect(missing).toEqual([])
  })

  it('link only to pages that exist', () => {
    const bad = ESSAYS.flatMap((e) =>
      texts(e).flatMap((t) => [...t.matchAll(LINK)].flatMap(([, , target = '']) => (badTarget(target) ? [`${e.id}: ${target} (${badTarget(target)})`] : []))),
    )
    expect(bad).toEqual([])
  })

  it('write every link as [words](target)', () => {
    // A link with a typo in its target, such as a capital letter, isn't matched and shows as raw text.
    const raw = ESSAYS.flatMap((e) => texts(e).filter((t) => t.replace(LINK, '').includes('](')).map((t) => `${e.id}: ${t.slice(0, 60)}`))
    expect(raw).toEqual([])
  })

  it('draw only figures that parse', () => {
    const bad = ESSAYS.flatMap((e) => e.body.flatMap(blockProblems).map((p) => `${e.id}: ${p}`))
    expect(bad).toEqual([])
  })

  it('are long reads, not cards, nor chapters', () => {
    const off = ESSAYS.filter((e) => words(e) < 1200 || words(e) > 2200).map((e) => `${e.id}: ${words(e)} words`)
    expect(off).toEqual([])
  })

  it('link into at least three chapters', () => {
    // An essay is a new way through the book, so it should send the reader into more than one place.
    const linked = (e: Essay) =>
      new Set(texts(e).flatMap((t) => [...t.matchAll(LINK)].map(([, , target = '']) => target.split('#')[0]).filter((c) => !c?.startsWith('essays/'))))
    const few = ESSAYS.filter((e) => linked(e).size < 3).map((e) => `${e.id}: ${[...linked(e)].join(', ')}`)
    expect(few).toEqual([])
  })

  it('have figures to play along with', () => {
    // The essays are played, not just read: at least one figure for every 300 or so words.
    const figures = (e: Essay) => e.body.filter((b) => 'roll' in b || 'keys' in b || 'grid' in b).length
    const few = ESSAYS.filter((e) => figures(e) < Math.floor(words(e) / 300)).map((e) => `${e.id}: ${figures(e)} figures, ${words(e)} words`)
    expect(few).toEqual([])
  })

  it('fit in an email that Gmail shows whole', () => {
    // Gmail clips a message whose HTML is over about 102 KB and hides the rest behind a link.
    const big = ESSAYS.map((e) => ({ id: e.id, kb: new TextEncoder().encode(renderEmail(e, { unsubscribeUrl: 'u' }).html).length / 1024 }))
      .filter((e) => e.kb > 90)
      .map((e) => `${e.id}: ${Math.round(e.kb)} KB`)
    expect(big).toEqual([])
  })
})

describe('essay briefs', () => {
  it('have ids no essay or other brief uses', () => {
    const ids = [...ESSAYS.map((e) => e.id), ...PLANNED.map((b) => b.id)]
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([])
  })

  it('ask a question a reader would ask', () => {
    const flat = PLANNED.filter((b) => !/^(Why|How|What|When|Where|Which)\b/.test(b.title)).map((b) => b.id)
    expect(flat).toEqual([])
  })

  it('draw on at least three chapters that exist', () => {
    const bad = PLANNED.flatMap((b) => [
      ...(b.chapters.length < 3 ? [`${b.id}: only ${b.chapters.length} chapters`] : []),
      ...b.chapters.filter((c) => !findChapter(c)).map((c) => `${b.id}: no chapter ${c}`),
    ])
    expect(bad).toEqual([])
  })

  it('plan the opening, the idea, the ending and the figures', () => {
    const thin = PLANNED.filter((b) => !b.experiment.trim() || !b.idea.trim() || !b.payoff.trim() || b.figures.length < 2).map((b) => b.id)
    expect(thin).toEqual([])
  })
})
