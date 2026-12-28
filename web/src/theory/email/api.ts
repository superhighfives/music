import { createClerkClient } from '@clerk/backend'
import { findTheme } from '~/theory/content/essays'
import { lessonTheme, nextLesson, sendLesson, sentLessonKeys } from '~/production/email/daily'
import { type DailyEnv, type List, nextEssay, sendEssay, sentEssayIds, sentTimes } from './daily'

type Env = DailyEnv & { CLERK_SECRET_KEY: string }

/** How long someone waits between previews, so "Send one now" can't send in a loop. */
const PREVIEW_COOLDOWN = 10 * 60_000

/**
 * Where someone's daily emails are. At the top level, the theory list: `theme` is the essay theme they
 * chose (null: every essay, in order), `sent` the ids of the essays they've had, and `next` the id of the
 * essay they'll get next. `production` is the same for the production list, with lessons as
 * "<theme>.<lesson>".
 */
export type ListStatus = { subscribed: boolean; theme: string | null; sent: string[]; next: string | null }
export type EmailStatus = { signedIn: false } | ({ signedIn: true; email: string | null; production: ListStatus } & ListStatus)
export type PreviewResult = { title: string | null } | { waitMinutes: number }

/** The signed-in person's verified primary email, from Clerk rather than the browser. */
async function primaryEmail(env: Env, userId: string) {
  const user = await createClerkClient({ secretKey: env.CLERK_SECRET_KEY }).users.getUser(userId)
  return user.primaryEmailAddress?.emailAddress ?? null
}

type Row = { email: string; active: number; theme: string | null; production: number; production_theme: string | null }

async function status(env: Env, userId: string): Promise<EmailStatus> {
  const row = await env.DB.prepare('SELECT email, active, theme, production, production_theme FROM theory_email WHERE user_id = ?')
    .bind(userId)
    .first<Row>()
  const sent = await sentTimes(env.DB, userId)
  const theme = findTheme(row?.theme) ? (row?.theme ?? null) : null
  const lessons = lessonTheme(row?.production_theme) ? (row?.production_theme ?? null) : null
  const next = nextLesson(sent, lessons)
  const production: ListStatus = {
    subscribed: !!row?.production,
    theme: lessons,
    sent: sentLessonKeys(sent),
    next: next ? `${next.theme.id}.${next.lesson.id}` : null,
  }
  const theory: ListStatus = { subscribed: !!row?.active, theme, sent: sentEssayIds(sent), next: nextEssay(sent, theme)?.essay.id ?? null }
  // The address emails go to once someone is on a list; before that, the one they'd go to.
  const email = row && (row.active || row.production) ? row.email : await primaryEmail(env, userId)
  return { signedIn: true, email, ...theory, production }
}

/** A list's switch and theme columns in theory_email. */
const COLUMNS: Record<List, { on: string; theme: string }> = {
  theory: { on: 'active', theme: 'theme' },
  production: { on: 'production', theme: 'production_theme' },
}

/** Chooses the theme a list sends from, or null for everything in order. */
async function setTheme(env: Env, userId: string, list: List, theme: string | null): Promise<EmailStatus> {
  await env.DB.prepare(`UPDATE theory_email SET ${COLUMNS[list].theme} = ? WHERE user_id = ?`).bind(theme, userId).run()
  return status(env, userId)
}

/** Turns one list on or off. Turning it on keeps what they've already been sent, and leaves the other list as it was. */
async function setDaily(env: Env, userId: string, list: List, on: boolean): Promise<EmailStatus> {
  const column = COLUMNS[list].on
  if (!on) {
    await env.DB.prepare(`UPDATE theory_email SET ${column} = 0 WHERE user_id = ?`).bind(userId).run()
    return status(env, userId)
  }
  const email = await primaryEmail(env, userId)
  if (!email) throw new Error('No email address on this account')
  // A new row starts with only this list on.
  await env.DB.prepare(
    `INSERT INTO theory_email (user_id, email, token, active, production, created_at) VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT (user_id) DO UPDATE SET email = excluded.email, ${column} = 1`,
  )
    .bind(userId, email, crypto.randomUUID(), list === 'theory' ? 1 : 0, list === 'production' ? 1 : 0, Date.now())
    .run()
  return status(env, userId)
}

/**
 * Sends the subscriber their next essay or lesson now, as a preview: it doesn't count as sent. One every ten
 * minutes at most, across both lists; sooner, it says how long to wait instead of sending.
 */
async function sendPreview(env: Env, userId: string, list: List): Promise<PreviewResult> {
  const now = Date.now()
  const column = COLUMNS[list].on
  // Claims the preview before sending: only a row whose last preview is old enough updates.
  const { meta } = await env.DB.prepare(
    `UPDATE theory_email SET last_preview_at = ? WHERE user_id = ? AND ${column} = 1 AND (last_preview_at IS NULL OR last_preview_at <= ?)`,
  )
    .bind(now, userId, now - PREVIEW_COOLDOWN)
    .run()
  const sub = await env.DB.prepare(
    `SELECT user_id, email, token, theme, production_theme, last_preview_at FROM theory_email WHERE user_id = ? AND ${column} = 1`,
  )
    .bind(userId)
    .first<{ user_id: string; email: string; token: string; theme: string | null; production_theme: string | null; last_preview_at: number | null }>()
  if (!sub) throw new Error('Turn on the daily email first')
  if (meta.changes === 0) return { waitMinutes: Math.max(1, Math.ceil(((sub.last_preview_at ?? 0) + PREVIEW_COOLDOWN - now) / 60_000)) }
  if (list === 'theory') return { title: (await sendEssay(env, sub, new Date(now), false))?.title ?? null }
  // Rendering a lesson needs Astro, so it's loaded only here, and unit tests of this file don't load it.
  const { renderLessonBody } = await import('~/production/email/render')
  return { title: (await sendLesson(env, sub, new Date(now), renderLessonBody, false))?.title ?? null }
}

const json = (body: unknown, status = 200) => Response.json(body, { status })

/**
 * The daily email switches, for the signed-in person only (`userId`, from Clerk's middleware). GET /api/theory/email reads them,
 * POST with `{ on }` sets one, POST with `{ theme }` (an id, or null) chooses its theme, and POST /api/theory/email/preview sends
 * one now. Each POST may name its `list`, "theory" or "production"; without one it's theory, as before production existed.
 */
export async function emailApi(request: Request, env: Env, path: string, userId: string | null): Promise<Response> {
  try {
    if (path === '/api/theory/email' && request.method === 'GET') return json(userId ? await status(env, userId) : { signedIn: false })
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405)
    if (!userId) return json({ error: 'Not signed in' }, 401)
    const body: unknown = await request.json().catch(() => null)
    const named = body && typeof body === 'object' && 'list' in body ? body.list : 'theory'
    if (named !== 'theory' && named !== 'production') return json({ error: 'No such list' }, 400)
    const list: List = named
    if (path === '/api/theory/email/preview') return json(await sendPreview(env, userId, list))
    if (body && typeof body === 'object' && 'theme' in body) {
      const theme = body.theme
      const exists = list === 'theory' ? findTheme : lessonTheme
      if (theme !== null && (typeof theme !== 'string' || !exists(theme))) return json({ error: 'No such theme' }, 400)
      return json(await setTheme(env, userId, list, theme))
    }
    const on = body && typeof body === 'object' && 'on' in body ? body.on : undefined
    if (typeof on !== 'boolean') return json({ error: 'Bad input' }, 400)
    return json(await setDaily(env, userId, list, on))
  } catch (e) {
    console.error('Theory email request failed', e)
    return json({ error: e instanceof Error ? e.message : 'Failed' }, 500)
  }
}
