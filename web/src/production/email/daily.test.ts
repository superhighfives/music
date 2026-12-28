import { describe, expect, it } from 'vitest'
import type { DailyEnv } from '~/theory/email/daily'
import { LESSON_THEMES, sendProductionDaily } from './daily'

type Sub = { user_id: string; email: string; token: string; production: number; production_last_sent_on: string | null; production_theme: string | null }

/** Just enough of D1 and Email Service for the production email's queries, kept in memory. */
function fakeEnv(subs: Sub[], { failSendTo = new Set<string>() } = {}) {
  const sent = new Map<string, Map<string, number>>()
  const mail: { to: string; from: string; subject: string; html: string; text: string; headers: Record<string, string> }[] = []
  const DB = {
    prepare(sql: string) {
      let args: unknown[] = []
      const stmt = {
        bind: (...a: unknown[]) => ((args = a), stmt),
        async all<T>() {
          if (sql.startsWith('SELECT user_id, email, token, production_theme FROM theory_email'))
            return { results: subs.filter((s) => s.production === 1 && s.production_last_sent_on !== args[0]) as T[] }
          if (sql.startsWith('SELECT card, sent_at FROM theory_email_sent'))
            return { results: [...(sent.get(args[0] as string) ?? new Map())].map(([card, sent_at]) => ({ card, sent_at })) as T[] }
          throw new Error(`Unexpected query: ${sql}`)
        },
        async run() {
          if (sql.startsWith('INSERT INTO theory_email_sent')) {
            const [user, card, at] = args as [string, string, number]
            sent.set(user, (sent.get(user) ?? new Map()).set(card, at))
            return { meta: { changes: 1 } }
          }
          if (sql.startsWith('UPDATE theory_email SET production_theme')) {
            subs.filter((s) => s.user_id === args[1]).forEach((s) => (s.production_theme = args[0] as string | null))
            return { meta: { changes: 1 } }
          }
          if (sql.startsWith('UPDATE theory_email SET production_last_sent_on')) {
            subs.filter((s) => s.user_id === args[1]).forEach((s) => (s.production_last_sent_on = args[0] as string))
            return { meta: { changes: 1 } }
          }
          throw new Error(`Unexpected query: ${sql}`)
        },
      }
      return stmt
    },
  }
  const EMAIL = {
    async send(m: { to: string; from: { email: string }; subject: string; html: string; text: string; headers: Record<string, string> }) {
      if (failSendTo.has(m.to)) throw new Error('send failed')
      mail.push({ ...m, from: m.from.email })
      return { messageId: String(mail.length) }
    },
  }
  return { env: { DB, EMAIL } as unknown as DailyEnv, sent, mail }
}

// The lesson body, as render.ts would draw it. Its tests (render.astro.test.ts) cover the real one.
const render = async (theme: string, lesson: string) => `<p>Body of ${theme}/${lesson}</p>`

const sub = (id: string, over: Partial<Sub> = {}): Sub => ({
  user_id: id,
  email: `${id}@example.com`,
  token: `t-${id}`,
  production: 1,
  production_last_sent_on: null,
  production_theme: null,
  ...over,
})
const day = (n: number) => new Date(Date.UTC(2026, 11, 27 + n, 7))
const [first, second] = LESSON_THEMES

describe('sendProductionDaily', () => {
  it('sends each subscriber the first lesson, from Production, once a day', async () => {
    const { env, mail } = fakeEnv([sub('a'), sub('b', { production: 0 })])
    await sendProductionDaily(env, render, day(0))
    await sendProductionDaily(env, render, new Date(day(0).getTime() + 3_600_000))
    expect(mail.map((m) => m.to)).toEqual(['a@example.com'])
    expect(mail[0]?.from).toBe('production@charliegleason.com')
    expect(mail[0]?.subject).toBe(`${first?.lessons[0]?.title} · Production`)
    expect(mail[0]?.html).toContain(`Body of ${first?.id}/${first?.lessons[0]?.id}`)
    expect(mail[0]?.text).toContain(`Body of ${first?.id}/${first?.lessons[0]?.id}`)
  })

  it('sends the next lesson the next day, and says what comes tomorrow', async () => {
    const { env, mail } = fakeEnv([sub('a')])
    await sendProductionDaily(env, render, day(0))
    await sendProductionDaily(env, render, day(1))
    expect(mail[0]?.text).toContain(`Tomorrow: ${first?.lessons[1]?.title}`)
    expect(mail[1]?.subject).toContain(first?.lessons[1]?.title)
  })

  it('keeps its sends apart from the essays someone has had', async () => {
    const { env, sent, mail } = fakeEnv([sub('a')])
    sent.set('a', new Map([['essay.the-third', 1]]))
    await sendProductionDaily(env, render, day(0))
    expect(mail[0]?.subject).toContain(first?.lessons[0]?.title)
    expect([...(sent.get('a')?.keys() ?? [])]).toEqual(['essay.the-third', `production.${first?.id}.${first?.lessons[0]?.id}`])
  })

  it('links each email to unsubscribe from production only', async () => {
    const { env, mail } = fakeEnv([sub('a')])
    await sendProductionDaily(env, render, day(0))
    expect(mail[0]?.headers['List-Unsubscribe']).toBe('<https://music.charliegleason.com/theory/unsubscribe?t=t-a&list=production>')
  })

  it('skips a failed send without stopping the rest, and retries it on a later run', async () => {
    const failSendTo = new Set(['a@example.com'])
    const { env, mail } = fakeEnv([sub('a'), sub('b')], { failSendTo })
    await sendProductionDaily(env, render, day(0))
    failSendTo.clear()
    await sendProductionDaily(env, render, new Date(day(0).getTime() + 3_600_000))
    expect(mail.map((m) => m.to)).toEqual(['b@example.com', 'a@example.com'])
  })

  it('moves on to the next theme when the chosen one runs out, and stores it', async () => {
    const subs = [sub('a', { production_theme: first?.id ?? null })]
    const { env, sent, mail } = fakeEnv(subs)
    sent.set('a', new Map(first?.lessons.map((l, i) => [`production.${first.id}.${l.id}`, i + 1])))
    await sendProductionDaily(env, render, day(0))
    expect(mail[0]?.subject).toContain(second?.lessons[0]?.title)
    expect(mail[0]?.text).toContain(`every lesson in ${first?.name}, so today starts ${second?.name}`)
    expect(subs[0]?.production_theme).toBe(second?.id)
  })
})
