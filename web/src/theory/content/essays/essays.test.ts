import { describe, expect, it } from 'vitest'
import { chapterSections } from '~/theory/chapters'
import { findChapter } from '~/theory/content/book'
import { blockProblems } from '~/theory/content/check'
import type { Block, Essay } from '~/theory/content/lesson'
import { LINK } from '~/theory/email/figures'
import { renderEmail } from '~/theory/email/render'
import { ESSAYS, findEssay } from '.'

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

  it('are long reads, not cards', () => {
    const short = ESSAYS.filter((e) => words(e) < 1200).map((e) => `${e.id}: ${words(e)} words`)
    expect(short).toEqual([])
  })

  it('fit in an email that Gmail shows whole', () => {
    // Gmail clips a message whose HTML is over about 102 KB and hides the rest behind a link.
    const big = ESSAYS.map((e) => ({ id: e.id, kb: new TextEncoder().encode(renderEmail(e, { unsubscribeUrl: 'u' }).html).length / 1024 }))
      .filter((e) => e.kb > 90)
      .map((e) => `${e.id}: ${Math.round(e.kb)} KB`)
    expect(big).toEqual([])
  })
})
