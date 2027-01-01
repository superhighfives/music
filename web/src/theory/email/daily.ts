import { ESSAY_THEMES, findTheme } from '~/theory/content/essays'
import type { Essay } from '~/theory/content/lesson'
import { pickThemed, utcDay } from './pick'
import { renderEmail, SITE } from './render'

/** Who the daily email comes from. Its domain must be onboarded to Cloudflare Email Service. */
export const FROM = { email: 'theory@charliegleason.com', name: 'Charlie Gleason' }

/** The Worker bindings the daily email uses. */
export type DailyEnv = { DB: D1Database; EMAIL: SendEmail }

/** The lists someone can be on: theory essays and production lessons. `active` is theory's switch. */
export type List = 'theory' | 'production'

/** A list's unsubscribe link. It stops that list; the page it opens also offers to stop every email. */
export const unsubscribeUrl = (token: string, list: List = 'theory') =>
  `${SITE}/theory/unsubscribe?t=${encodeURIComponent(token)}${list === 'theory' ? '' : `&list=${list}`}`

type Subscriber = { user_id: string; email: string; token: string; theme: string | null }

/**
 * The essays in sending order, each with its theme. Sends are recorded by key in theory_email_sent's `card`
 * column, which also holds the cards sent before essays. "essay." keeps the two apart, since a card key is
 * "<chapter>.<card>".
 */
const SENDABLE = ESSAY_THEMES.flatMap((t) => t.essays.map((essay) => ({ key: `essay.${essay.id}`, essay, theme: t.id })))
const THEME_IDS = ESSAY_THEMES.map((t) => t.id)

/** When someone was sent each essay or card, by key. */
export async function sentTimes(db: D1Database, userId: string) {
  const { results } = await db.prepare('SELECT card, sent_at FROM theory_email_sent WHERE user_id = ?').bind(userId).all<{ card: string; sent_at: number }>()
  return new Map(results.map((r) => [r.card, r.sent_at]))
}

/** The essay someone gets next, given their theme and what they've had: also whether it's a review, and the theme it moves them to. */
export function nextEssay(sent: Map<string, number>, theme: string | null) {
  const picked = pickThemed(SENDABLE, THEME_IDS, findTheme(theme) ? theme : null, sent)
  return picked && { essay: picked.item.essay, key: picked.item.key, review: picked.review, theme: picked.theme }
}

/** Ids of the essays someone has been sent. */
export const sentEssayIds = (sent: Map<string, number>) => SENDABLE.filter((s) => sent.has(s.key)).map((s) => s.essay.id)

/** The line that tells someone their theme ran out and the email moved on, if it did. */
function movedOnNote(from: string | null, to: string | null) {
  const a = findTheme(from)
  const b = findTheme(to)
  if (!a || !b || a === b) return undefined
  return `That’s every essay in *${a.title}*, so today starts *${b.title}*.`
}

/** Sends one person their next essay, and records it. `record: false` sends a preview without counting it. */
export async function sendEssay(env: DailyEnv, sub: Subscriber, now: Date, record = true): Promise<Essay | null> {
  const sent = await sentTimes(env.DB, sub.user_id)
  const picked = nextEssay(sent, sub.theme)
  if (!picked) return null
  const url = unsubscribeUrl(sub.token)
  // Tomorrow's essay is the one picked once today's counts as sent, in the theme today's moved them to.
  const next = nextEssay(sent.set(picked.key, now.getTime()), picked.theme)
  const email = renderEmail(picked.essay, {
    unsubscribeUrl: url,
    review: picked.review,
    next: next?.essay,
    theme: findTheme(picked.theme)?.title,
    note: movedOnNote(sub.theme, picked.theme),
  })
  // Sent before it's recorded, on purpose: if a write fails afterwards, the worst case is an extra email on
  // the next hourly run. Recording first would risk the opposite, an essay counted as sent that never arrived.
  await env.EMAIL.send({
    to: sub.email,
    from: FROM,
    subject: email.subject,
    html: email.html,
    text: email.text,
    headers: { 'List-Unsubscribe': `<${url}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  })
  if (record) {
    await env.DB.prepare(
      'INSERT INTO theory_email_sent (user_id, card, sent_at) VALUES (?, ?, ?) ON CONFLICT (user_id, card) DO UPDATE SET sent_at = excluded.sent_at',
    )
      .bind(sub.user_id, picked.key, now.getTime())
      .run()
    await env.DB.prepare('UPDATE theory_email SET last_sent_on = ? WHERE user_id = ?').bind(utcDay(now), sub.user_id).run()
    // Their theme ran out, so the next one becomes their choice.
    if (picked.theme !== sub.theme && findTheme(sub.theme)) {
      await env.DB.prepare('UPDATE theory_email SET theme = ? WHERE user_id = ?').bind(picked.theme, sub.user_id).run()
    }
  }
  return picked.essay
}

/**
 * The cron's job: everyone subscribed who hasn't had today's email gets one. The cron runs hourly
 * through the day (alchemy.run.ts); the first run sends, and later ones only pick up anyone a
 * failure skipped, since a failed send isn't marked sent.
 *
 * It sends one person at a time, about four subrequests each, which suits a small list. Workers cap
 * subrequests per run, so a much larger list would need batching or a queue.
 */
export async function sendDaily(env: DailyEnv, now = new Date()) {
  const today = utcDay(now)
  const { results } = await env.DB.prepare(
    'SELECT user_id, email, token, theme FROM theory_email WHERE active = 1 AND (last_sent_on IS NULL OR last_sent_on <> ?)',
  )
    .bind(today)
    .all<Subscriber>()
  let sent = 0
  for (const sub of results) {
    try {
      if (await sendEssay(env, sub, now)) sent++
    } catch (e) {
      console.error(`theory daily: couldn't send to ${sub.user_id}`, e)
    }
  }
  console.log(`theory daily: sent ${sent} of ${results.length} on ${today}`)
}

/** Turns off one list, or every list, for whoever holds this unsubscribe token. True if it matched someone. */
export async function unsubscribe(env: { DB: D1Database }, token: string, list: List | 'all' = 'theory') {
  const set = list === 'theory' ? 'active = 0' : list === 'production' ? 'production = 0' : 'active = 0, production = 0'
  const { meta } = await env.DB.prepare(`UPDATE theory_email SET ${set} WHERE token = ?`).bind(token).run()
  return meta.changes > 0
}
