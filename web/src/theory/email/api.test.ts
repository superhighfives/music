import { describe, expect, it } from 'vitest'
import { fakeDb } from '../../fake-db'
import { emailApi } from './api'

// Only the paths that never reach Clerk: who may do what, and what counts as a request.
const env = () => {
  const { db, calls } = fakeDb()
  const sent: unknown[] = []
  const EMAIL: SendEmail = { send: async (m) => (sent.push(m), { messageId: 'm' }) }
  return { env: { DB: db, EMAIL, CLERK_SECRET_KEY: 'unused' }, calls, sent }
}
const request = (method: string, body?: unknown) =>
  new Request('https://music.test/api/theory/email', body === undefined ? { method } : { method, body: JSON.stringify(body) })

describe('emailApi', () => {
  it('tells someone signed out that it needs an account', async () => {
    const { env: e, calls } = env()
    expect(await (await emailApi(request('GET'), e, '/api/theory/email', null)).json()).toEqual({ signedIn: false })
    expect(calls).toEqual([])
  })

  it('refuses to switch it or send a preview for someone signed out', async () => {
    const { env: e, calls, sent } = env()
    expect((await emailApi(request('POST', { on: true }), e, '/api/theory/email', null)).status).toBe(401)
    expect((await emailApi(request('POST', {}), e, '/api/theory/email/preview', null)).status).toBe(401)
    expect(calls).toEqual([])
    expect(sent).toEqual([])
  })

  it('refuses a switch that isn’t on or off', async () => {
    const { env: e, calls } = env()
    expect((await emailApi(request('POST', { on: 'yes' }), e, '/api/theory/email', 'u1')).status).toBe(400)
    expect(calls).toEqual([])
  })

  it('refuses a theme that doesn’t exist', async () => {
    const { env: e, calls } = env()
    expect((await emailApi(request('POST', { theme: 'nope' }), e, '/api/theory/email', 'u1')).status).toBe(400)
    expect((await emailApi(request('POST', { theme: 3 }), e, '/api/theory/email', 'u1')).status).toBe(400)
    expect((await emailApi(request('POST', { theme: 'inside-chords' }), e, '/api/theory/email', null)).status).toBe(401)
    expect(calls).toEqual([])
  })

  it('chooses a theme, or every essay in order', async () => {
    const { env: e, calls } = env()
    await emailApi(request('POST', { theme: 'color-and-mood' }), e, '/api/theory/email', 'u1')
    await emailApi(request('POST', { theme: null }), e, '/api/theory/email', 'u1')
    const updates = calls.filter((c) => c.sql.startsWith('UPDATE theory_email SET theme'))
    expect(updates.map((c) => c.values)).toEqual([
      ['color-and-mood', 'u1'],
      [null, 'u1'],
    ])
  })

  it('refuses a list that doesn’t exist', async () => {
    const { env: e, calls } = env()
    expect((await emailApi(request('POST', { list: 'news', on: true }), e, '/api/theory/email', 'u1')).status).toBe(400)
    expect((await emailApi(request('POST', { list: 'news' }), e, '/api/theory/email/preview', 'u1')).status).toBe(400)
    expect(calls).toEqual([])
  })

  it('checks a production theme against the course, not the essays', async () => {
    const { env: e, calls } = env()
    expect((await emailApi(request('POST', { list: 'production', theme: 'inside-chords' }), e, '/api/theory/email', 'u1')).status).toBe(400)
    expect(calls).toEqual([])
    await emailApi(request('POST', { list: 'production', theme: 'sidechain' }), e, '/api/theory/email', 'u1')
    await emailApi(request('POST', { list: 'production', theme: null }), e, '/api/theory/email', 'u1')
    const updates = calls.filter((c) => c.sql.startsWith('UPDATE theory_email SET production_theme'))
    expect(updates.map((c) => c.values)).toEqual([
      ['sidechain', 'u1'],
      [null, 'u1'],
    ])
  })

  it('turns off one list and leaves the other', async () => {
    const { env: e, calls } = env()
    await emailApi(request('POST', { list: 'production', on: false }), e, '/api/theory/email', 'u1')
    await emailApi(request('POST', { on: false }), e, '/api/theory/email', 'u1')
    const offs = calls.filter((c) => c.sql.startsWith('UPDATE theory_email SET') && c.sql.includes('= 0'))
    expect(offs.map((c) => c.sql)).toEqual(['UPDATE theory_email SET production = 0 WHERE user_id = ?', 'UPDATE theory_email SET active = 0 WHERE user_id = ?'])
  })

  it('only answers GET and POST', async () => {
    const { env: e } = env()
    expect((await emailApi(request('DELETE'), e, '/api/theory/email', 'u1')).status).toBe(405)
  })
})
