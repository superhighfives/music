import { describe, expect, it } from 'vitest'
import { findChapter } from '~/theory/content/book'
import { ESSAYS } from '~/theory/content/essays'
import { DARK_STYLE, KEEP } from './dark'
import { pickNext, utcDay } from './pick'
import { renderEmail, SITE } from './render'

describe('pickNext', () => {
  const items = [{ key: 'a' }, { key: 'b' }, { key: 'c' }]

  it('sends the first unsent item in order', () => {
    expect(pickNext(items, new Map([['a', 1]]))).toEqual({ item: { key: 'b' }, review: false })
  })

  it('picks up an item added before ones already sent', () => {
    expect(pickNext(items, new Map([['a', 1], ['c', 2]]))?.item.key).toBe('b')
  })

  it('once every item is sent, reviews the one sent longest ago', () => {
    expect(pickNext(items, new Map([['a', 5], ['b', 2], ['c', 9]]))).toEqual({ item: { key: 'b' }, review: true })
  })

  it('has nothing to send from an empty list', () => {
    expect(pickNext([], new Map())).toBeNull()
  })
})

describe('renderEmail', () => {
  const essay = ESSAYS.find((e) => e.id === 'modes-and-mood')!
  const next = ESSAYS[0]
  const email = renderEmail(essay, { unsubscribeUrl: 'https://example.com/u?t=x', next })

  it('links to the essay on the web, and to unsubscribe', () => {
    expect(email.html).toContain(`${SITE}/theory/essays/modes-and-mood`)
    expect(email.text).toContain(`Read it on the web: ${SITE}/theory/essays/modes-and-mood`)
    expect(email.html).toContain('https://example.com/u?t=x')
    expect(email.text).toContain('Stop these emails: https://example.com/u?t=x')
  })

  it('writes links into the book as whole URLs, and as their words in text', () => {
    expect(email.html).toContain(`<a href="${SITE}/theory/lessons/modes#keep-modal"`)
    expect(email.text).not.toMatch(/\]\(/)
  })

  it('lists the chapters to go deeper', () => {
    for (const id of essay.chapters) {
      expect(email.html).toContain(`${SITE}/theory/lessons/${id}"`)
      expect(email.text).toContain(findChapter(id)!.title)
    }
  })

  it('bolds starred words in HTML and drops the stars in text', () => {
    expect(email.html).toMatch(/<b>[^<]+<\/b>/)
    expect(email.text).not.toContain('*')
  })

  it('draws its figures as tables, with no SVG for mail clients to drop', () => {
    expect(email.html).not.toContain('<svg')
    expect(email.html).toContain('C drone')
    expect(email.text).toContain('[Piano roll]')
    expect(email.text).toContain('Held underneath: C')
    expect(email.text).toContain('Try it:')
  })

  it('says what comes tomorrow, and marks an essay coming round again', () => {
    expect(email.text).toContain(`Tomorrow: ${next.title}`)
    expect(renderEmail(essay, { unsubscribeUrl: 'u', review: true }).text.startsWith('Review · ')).toBe(true)
  })
})

describe('every essay', () => {
  it('renders without throwing, so no day’s email fails to send', () => {
    const failed = ESSAYS.flatMap((e) => {
      try {
        renderEmail(e, { unsubscribeUrl: 'u' })
        return []
      } catch (err) {
        return [`${e.id}: ${(err as Error).message}`]
      }
    })
    expect(failed).toEqual([])
  })
})

describe('dark mode', () => {
  it('has a dark color for every color an essay uses, or keeps it on purpose', () => {
    const missing = new Set<string>()
    for (const e of ESSAYS) {
      const { html } = renderEmail(e, { unsubscribeUrl: 'u', next: ESSAYS[0], note: 'n' })
      for (const [declaration] of html.slice(html.indexOf('<body')).matchAll(/[a-z-]+:[^;"]*#[0-9a-f]{6}/g))
        if (!KEEP.includes(declaration) && !DARK_STYLE.includes(`[style*="${declaration}"]`)) missing.add(declaration)
    }
    expect([...missing]).toEqual([])
  })

  it('keeps every essay under the 102 KB where Gmail clips an email', () => {
    const big = ESSAYS.filter((e) => new TextEncoder().encode(renderEmail(e, { unsubscribeUrl: 'u'.repeat(120), next: ESSAYS[0] }).html).length > 100_000)
    expect(big.map((e) => e.id)).toEqual([])
  })
})

describe('utcDay', () => {
  it('uses the UTC date', () => {
    expect(utcDay(new Date('2026-11-26T23:30:00-05:00'))).toBe('2026-11-27')
  })
})
