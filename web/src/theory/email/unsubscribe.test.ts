import { describe, expect, it } from 'vitest'
import { fakeDb } from '../../fake-db'
import { unsubscribePage } from './unsubscribe'

const url = (token?: string, list?: string) => new URL(`https://music.test/theory/unsubscribe${token ? `?t=${token}` : ''}${list ? `&list=${list}` : ''}`)
const form = (fields: Record<string, string>) => {
  const body = new FormData()
  for (const [k, v] of Object.entries(fields)) body.set(k, v)
  return body
}

describe('unsubscribePage', () => {
  it('only asks when the link is opened, so a mail scanner can’t unsubscribe anyone', async () => {
    const { db, calls } = fakeDb(1)
    const res = await unsubscribePage(new Request(url('abc')), url('abc'), { DB: db })
    expect(res.status).toBe(200)
    const html = await res.text()
    expect(html).toContain('<form method="post">')
    expect(html).toContain('Stop the theory email?')
    expect(calls).toEqual([])
  })

  it('unsubscribes the link’s token on POST', async () => {
    const { db, calls } = fakeDb(1)
    const res = await unsubscribePage(new Request(url('abc'), { method: 'POST' }), url('abc'), { DB: db })
    expect(await res.text()).toContain('Unsubscribed')
    expect(calls.map((c) => c.values)).toEqual([['abc']])
  })

  it('stops only the list the link came from, as a mail app’s one-click POST does', async () => {
    const { db, calls } = fakeDb(1)
    const link = url('abc', 'production')
    const res = await unsubscribePage(new Request(link, { method: 'POST', body: form({ 'List-Unsubscribe': 'One-Click' }) }), link, { DB: db })
    expect(await res.text()).toContain('No more of the production email')
    expect(calls.map((c) => c.sql)).toEqual(['UPDATE theory_email SET production = 0 WHERE token = ?'])
  })

  it('stops every email from the page’s second button', async () => {
    const { db, calls } = fakeDb(1)
    const link = url('abc', 'production')
    await unsubscribePage(new Request(link, { method: 'POST', body: form({ list: 'all' }) }), link, { DB: db })
    expect(calls.map((c) => c.sql)).toEqual(['UPDATE theory_email SET active = 0, production = 0 WHERE token = ?'])
  })

  it('says so when the token matches nothing, or is missing', async () => {
    const { db } = fakeDb(0)
    expect((await unsubscribePage(new Request(url('abc'), { method: 'POST' }), url('abc'), { DB: db })).status).toBe(404)
    expect((await unsubscribePage(new Request(url()), url(), { DB: db })).status).toBe(400)
  })
})
