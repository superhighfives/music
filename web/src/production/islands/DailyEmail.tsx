import { $authStore } from '@clerk/astro/client'
import { useEffect, useState } from 'preact/hooks'
import { THEMES } from '~/production/catalog'
import type { EmailStatus, PreviewResult } from '~/theory/email/api'

/** The themes with lessons: the ones the email sends. Matches LESSON_THEMES in production/email/daily.ts. */
const SENT_THEMES = THEMES.filter((t) => t.lessons.length > 0)

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const r = await fetch(path, init)
  if (!r.ok) throw new Error(`${path}: ${r.status}`)
  return r.json() as Promise<T>
}
const post = (body: object): RequestInit => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ list: 'production', ...body }),
})

type Signed = Extract<EmailStatus, { signedIn: true }>

/**
 * The production list's daily email: one lesson a day, from every theme in order or one theme. It shares
 * the theory email's account row and API (theory/email/api.ts), with `list: 'production'`.
 */
export default function DailyEmail() {
  const [userId, setUserId] = useState<string | null | undefined>(undefined)
  const [status, setStatus] = useState<EmailStatus | null>(null)
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState<string | null>(null)
  useEffect(() => $authStore.subscribe((a) => setUserId(a.userId)), [])
  useEffect(() => {
    if (userId === undefined) return
    if (userId === null) return setStatus({ signedIn: false })
    call<EmailStatus>('/api/theory/email')
      .then(setStatus)
      .catch(() => setNote("Couldn't check your email setting. Try reloading."))
  }, [userId])
  const save = async (body: object) => {
    setBusy(true)
    setNote(null)
    try {
      setStatus(await call<EmailStatus>('/api/theory/email', post(body)))
    } catch {
      setNote("That didn't save. Try again in a moment.")
    } finally {
      setBusy(false)
    }
  }
  const preview = async () => {
    setBusy(true)
    try {
      const result = await call<PreviewResult>('/api/theory/email/preview', post({}))
      if ('waitMinutes' in result) setNote(`You just sent one. Try again in ${result.waitMinutes} ${result.waitMinutes === 1 ? 'minute' : 'minutes'}.`)
      else setNote(result.title ? `Sent “${result.title}”. It doesn't count as today's.` : 'Nothing to send yet.')
    } catch {
      setNote("Couldn't send it. The email service may not be set up yet.")
    } finally {
      setBusy(false)
    }
  }
  const list = status?.signedIn ? status.production : null
  return (
    <section className="daily" aria-labelledby="daily-h">
      <p>
        One lesson each morning, with its settings and screenshots, and a link to the full page. Take every theme in order, or choose one; when a
        theme runs out, the email moves on to the next. It's separate from the <a href="/theory">theory</a> email, so you can get either or both.
      </p>
      {!status ? (
        <p className="dim">Loading…</p>
      ) : !status.signedIn ? (
        <p className="dim">Sign in (top right) to get it. Your progress follows you to other devices too.</p>
      ) : list?.subscribed ? (
        <>
          <ThemePicker status={status} busy={busy} choose={(theme) => save({ theme })} />
          <div className="row">
            <button type="button" className="btn" disabled={busy} onClick={() => save({ on: false })}>
              Turn off
            </button>
            <button type="button" className="btn" disabled={busy} onClick={preview}>
              Send one now
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="row">
            <button type="button" className="btn primary" disabled={busy || !status.email} onClick={() => save({ on: true })}>
              Send me one a day
            </button>
          </div>
          {status.email ? <p className="dim small">To {status.email}.</p> : <p className="dim small">Your account needs an email address.</p>}
        </>
      )}
      {note ? (
        <p className="small" role="status">
          {note}
        </p>
      ) : null}
    </section>
  )
}

/**
 * The subscription as a spec sheet, like a lesson's (production/mdx/Sheet.astro): where it goes, which
 * lessons it sends, and the next one. Send is a select, since the course has many themes; each option shows
 * how far through that theme they are.
 */
function ThemePicker({ status, busy, choose }: { status: Signed; busy: boolean; choose: (theme: string | null) => void }) {
  const { theme, sent, next } = status.production
  const had = new Set(sent)
  const chosen = SENT_THEMES.find((t) => t.id === theme)
  const [nextTheme, nextLesson] = (next ?? '').split('.')
  const upcoming = SENT_THEMES.find((t) => t.id === nextTheme)
  const lesson = upcoming?.lessons.find((l) => l.id === nextLesson)
  return (
    <div className="gf">
      <div className="gf-h">
        Subscription <span>On · one a day</span>
      </div>
      <div className="gf-r" style={{ '--cols': 2 }}>
        <div className="f">
          <span className="lab">To</span>
          <span className="v">{status.email}</span>
        </div>
        <label className="f">
          <span className="lab">Send</span>
          <select value={chosen?.id ?? ''} disabled={busy} onChange={(e) => choose(e.currentTarget.value || null)}>
            <option value="">Everything, in order</option>
            {SENT_THEMES.map((t) => {
              const done = t.lessons.filter((l) => had.has(`${t.id}.${l.id}`)).length
              return (
                <option key={t.id} value={t.id}>
                  {t.name} ({done === t.lessons.length ? 'done' : `${done} of ${t.lessons.length}`})
                </option>
              )
            })}
          </select>
        </label>
      </div>
      <div className="gf-r" style={{ '--cols': 1 }}>
        <div className="f lit">
          <span className="lab">Next</span>
          <span className="v">
            {upcoming && lesson ? <a href={`/production/themes/${upcoming.id}/${lesson.id}`}>{lesson.title}</a> : null}
            {chosen && upcoming && chosen !== upcoming ? <span className="dim"> · You've had all of {chosen.name}, so the email moves on.</span> : null}
          </span>
        </div>
      </div>
    </div>
  )
}
