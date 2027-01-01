import { type Lesson, type Theme, THEMES } from '~/production/catalog'
import { type DailyEnv, sentTimes, unsubscribeUrl } from '~/theory/email/daily'
import { pickThemed, utcDay } from '~/theory/email/pick'
import { renderLessonEmail } from './shell'

/** Who the production email comes from. alchemy.run.ts must allow it. */
export const FROM = { email: 'production@charliegleason.com', name: 'Charlie Gleason' }

/**
 * A lesson's body as email HTML. The cron passes render.ts's, which needs Astro; tests pass a stand-in,
 * so this file stays free of Astro and runs in unit tests.
 */
export type RenderBody = (theme: string, lesson: string) => Promise<string>

type Subscriber = { user_id: string; email: string; token: string; production_theme: string | null }

/** The themes with lessons, in course order: the ones offered and sent. */
export const LESSON_THEMES: Theme[] = THEMES.filter((t) => t.lessons.length > 0)

/**
 * Every lesson in sending order, with its theme. Sends share theory_email_sent with the essays; the
 * "production." prefix keeps their keys apart.
 */
const SENDABLE = LESSON_THEMES.flatMap((t) => t.lessons.map((lesson) => ({ key: `production.${t.id}.${lesson.id}`, lesson, theme: t.id })))
const THEME_IDS = LESSON_THEMES.map((t) => t.id)

export const lessonTheme = (id: string | null | undefined) => LESSON_THEMES.find((t) => t.id === id)

/**
 * The lesson someone gets next, given their theme and what they've had: also whether it's a review, and
 * the theme it moves them to.
 */
export function nextLesson(sent: Map<string, number>, theme: string | null) {
  const picked = pickThemed(SENDABLE, THEME_IDS, lessonTheme(theme) ? theme : null, sent)
  const t = picked && lessonTheme(picked.item.theme)
  if (!picked || !t) return null
  return { key: picked.item.key, lesson: picked.item.lesson, theme: t, review: picked.review, themeId: picked.theme }
}

/** Keys ("<theme>.<lesson>") of the lessons someone has been sent. */
export const sentLessonKeys = (sent: Map<string, number>) => SENDABLE.filter((s) => sent.has(s.key)).map((s) => `${s.theme}.${s.lesson.id}`)

function movedOnNote(from: string | null, to: string | null) {
  const a = lessonTheme(from)
  const b = lessonTheme(to)
  if (!a || !b || a === b) return undefined
  return `That’s every lesson in ${a.name}, so today starts ${b.name}.`
}

/** Sends one person their next lesson, and records it. `record: false` sends a preview without counting it. */
export async function sendLesson(env: DailyEnv, sub: Subscriber, now: Date, render: RenderBody, record = true): Promise<Lesson | null> {
  const sent = await sentTimes(env.DB, sub.user_id)
  const picked = nextLesson(sent, sub.production_theme)
  if (!picked) return null
  const url = unsubscribeUrl(sub.token, 'production')
  const next = nextLesson(new Map(sent).set(picked.key, now.getTime()), picked.themeId)
  const body = await render(picked.theme.id, picked.lesson.id)
  const email = renderLessonEmail(
    { theme: picked.theme, lesson: picked.lesson, body },
    { unsubscribeUrl: url, review: picked.review, next: next?.lesson, note: movedOnNote(sub.production_theme, picked.themeId) },
  )
  // Sent before it's recorded, as with the essays: if a write fails, the worst case is an extra email on
  // the next hourly run, not a lesson counted as sent that never arrived.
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
    await env.DB.prepare('UPDATE theory_email SET production_last_sent_on = ? WHERE user_id = ?').bind(utcDay(now), sub.user_id).run()
    // Their theme ran out, so the next one becomes their choice.
    if (picked.themeId !== sub.production_theme && lessonTheme(sub.production_theme)) {
      await env.DB.prepare('UPDATE theory_email SET production_theme = ? WHERE user_id = ?').bind(picked.themeId, sub.user_id).run()
    }
  }
  return picked.lesson
}

/**
 * The cron's job for the production list: everyone on it who hasn't had today's lesson gets one. Like the
 * essays, the first run of the day sends and later runs retry anyone a failure skipped.
 */
export async function sendProductionDaily(env: DailyEnv, render: RenderBody, now = new Date()) {
  const today = utcDay(now)
  const { results } = await env.DB.prepare(
    'SELECT user_id, email, token, production_theme FROM theory_email WHERE production = 1 AND (production_last_sent_on IS NULL OR production_last_sent_on <> ?)',
  )
    .bind(today)
    .all<Subscriber>()
  let sent = 0
  for (const sub of results) {
    try {
      if (await sendLesson(env, sub, now, render)) sent++
    } catch (e) {
      console.error(`production daily: couldn't send to ${sub.user_id}`, e)
    }
  }
  console.log(`production daily: sent ${sent} of ${results.length} on ${today}`)
}
