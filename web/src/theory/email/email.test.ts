import { describe, expect, it } from 'vitest'
import { CARDS } from '~/theory/content/book'
import { pickCard, utcDay } from './pick'
import { renderEmail } from './render'

describe('pickCard', () => {
  const cards = [{ key: 'a' }, { key: 'b' }, { key: 'c' }]

  it('sends the first unsent card in reading order', () => {
    expect(pickCard(cards, new Map([['a', 1]]))).toEqual({ card: { key: 'b' }, review: false })
  })

  it('picks up a card added before ones already sent', () => {
    expect(pickCard(cards, new Map([['a', 1], ['c', 2]]))?.card.key).toBe('b')
  })

  it('once every card is sent, reviews the one sent longest ago', () => {
    expect(pickCard(cards, new Map([['a', 5], ['b', 2], ['c', 9]]))).toEqual({ card: { key: 'b' }, review: true })
  })

  it('has nothing to send from an empty book', () => {
    expect(pickCard([], new Map())).toBeNull()
  })
})

describe('renderEmail', () => {
  const card = CARDS[0]
  const email = renderEmail(card, { unsubscribeUrl: 'https://example.com/u?t=x' })

  it('links to the card in its chapter, and to unsubscribe', () => {
    expect(email.html).toContain(`/theory/${card.chapter.id}#card-${card.id}`)
    expect(email.html).toContain('https://example.com/u?t=x')
    expect(email.text).toContain('Stop these emails: https://example.com/u?t=x')
  })

  it('bolds starred words in HTML and drops the stars in text', () => {
    const starred = CARDS.find((c) => c.body.some((p) => p.includes('*')))!
    const e = renderEmail(starred, { unsubscribeUrl: 'u' })
    expect(e.html).toMatch(/<b>[^<]+<\/b>/)
    expect(e.text).not.toContain('*')
  })

  it('marks a card coming round again', () => {
    expect(renderEmail(card, { unsubscribeUrl: 'u', review: true }).text.startsWith('Review · ')).toBe(true)
  })
})

describe('renderEmail with a lesson', () => {
  const card = CARDS.find((c) => c.key === 'modes.major-modes')!
  const next = CARDS.find((c) => c.key === 'modes.minor-modes')!
  const email = renderEmail(card, { unsubscribeUrl: 'u', next })

  it('draws its figures as tables, with no SVG for mail clients to drop', () => {
    expect(email.html).not.toContain('<svg')
    expect(email.html).toContain('D/C')
    expect(email.html).toContain('C drone')
  })

  it('writes the figures out in the text version', () => {
    expect(email.text).toContain('[Piano roll]')
    expect(email.text).toContain('Cmaj7: C E G B')
    expect(email.text).toContain('Held underneath: C')
    expect(email.text).toContain('Try it:')
  })

  it('says what comes tomorrow', () => {
    expect(email.text).toContain(`Tomorrow: ${next.title}`)
    expect(email.html).toContain(next.title)
  })
})

describe('every lesson', () => {
  it('renders without throwing, so no day’s email fails to send', () => {
    const failed = CARDS.filter((c) => c.lesson).flatMap((c) => {
      try {
        renderEmail(c, { unsubscribeUrl: 'u' })
        return []
      } catch (e) {
        return [`${c.key}: ${(e as Error).message}`]
      }
    })
    expect(failed).toEqual([])
  })
})

describe('utcDay', () => {
  it('uses the UTC date', () => {
    expect(utcDay(new Date('2026-11-26T23:30:00-05:00'))).toBe('2026-11-27')
  })
})
