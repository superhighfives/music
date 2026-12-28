import type { Lesson, Theme } from '~/production/catalog'
import { DEFAULT_SETTINGS, keyName } from '~/production/lib/music'
import { DARK_STYLE } from './dark'
import { C, SITE } from './style'

export type Email = { subject: string; html: string; text: string }

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** The lesson's page on the site. */
export const lessonUrl = (theme: Theme, lesson: Lesson) => `${SITE}/production/themes/${theme.id}/${lesson.id}`

/** The key and tempo the email's values are worked out at, since an email can't follow the masthead. */
const settings = `${keyName(DEFAULT_SETTINGS)}, ${DEFAULT_SETTINGS.bpm} BPM`

/**
 * The plain-text part, from the rendered HTML. Mail apps that can't show HTML, and spam filters, read it.
 * It keeps paragraphs, list items and link targets, and drops the rest of the markup.
 */
export function htmlToText(html: string): string {
  return html
    .replace(/<a [^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, '$2 ($1)')
    .replace(/<img [^>]*alt="([^"]*)"[^>]*>/g, '[Screenshot: $1]\n')
    .replace(/<li[^>]*>/g, '\n- ')
    .replace(/<\/(p|h\d|li|tr|table|ol|ul|div)>/g, '\n')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .split('\n')
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/**
 * One day's production email: a lesson, rendered from its MDX, with a link to its page and the
 * unsubscribe link. `review` marks a lesson coming round a second time; `next` is tomorrow's.
 * Plain tables and inline styles, since that's what email clients render.
 */
export function renderLessonEmail(
  { theme, lesson, body }: { theme: Theme; lesson: Lesson; body: string },
  { unsubscribeUrl, review = false, next, note }: { unsubscribeUrl: string; review?: boolean; next?: Lesson | undefined; note?: string | undefined },
): Email {
  const url = lessonUrl(theme, lesson)
  const kicker = `${review ? 'Review · ' : ''}${theme.name}`
  const subject = `${lesson.title} · Production`
  const themes = `${SITE}/production`

  const text = [
    kicker,
    ...(note ? ['', `${note} Choose another theme: ${themes}`] : []),
    '',
    lesson.title,
    `Read it on the site: ${url}`,
    `Values are worked out at ${settings}. On the site, they follow your key and tempo.`,
    '',
    htmlToText(body),
    ...(next ? ['', `Tomorrow: ${next.title}`] : []),
    '',
    '—',
    'Production: a course in music production with Ableton Live 12. One lesson a day.',
    `Stop these emails: ${unsubscribeUrl}`,
  ].join('\n')

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><title>${escape(subject)}</title>${DARK_STYLE}</head>
<body style="margin:0;padding:0;background:${C.page};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page};">
<tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;">
<tr><td style="padding:0 4px 16px;font:600 13px/1.4 ${C.ui};letter-spacing:0.08em;text-transform:uppercase;color:${C.muted};">Production · daily <a href="${escape(url)}" style="float:right;color:${C.muted};letter-spacing:0;text-transform:none;font-weight:400;">Read on the site</a></td></tr>
<tr><td style="background:${C.paper};border:1px solid ${C.line};border-radius:14px;padding:28px 22px 24px;font:400 16px/1.6 ${C.ui};color:${C.text};">
${note ? `<p style="margin:0 0 18px;padding:10px 12px;background:${C.page};border-radius:8px;font:400 14px/1.5 ${C.ui};color:${C.text};">${escape(note)} <a href="${themes}" style="color:${C.litInk};">Choose another theme</a></p>` : ''}
<p style="margin:0 0 10px;font:600 12px/1.4 ${C.ui};letter-spacing:0.08em;text-transform:uppercase;color:${C.litInk};">${escape(kicker)}</p>
<h1 style="margin:0 0 12px;font:700 28px/1.2 ${C.ui};color:${C.ink};">${escape(lesson.title)}</h1>
<p style="margin:0 0 22px;padding-bottom:18px;border-bottom:1px solid ${C.line};font:400 13px/1.5 ${C.ui};color:${C.muted};">Values are worked out at ${escape(settings)}. On the site, they follow your key and tempo.</p>
${body}
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:16px;"><tr><td style="background:${C.lit};border-radius:8px;">
<a href="${escape(url)}" style="display:inline-block;padding:11px 18px;font:600 15px/1 ${C.ui};color:${C.onLit};text-decoration:none;">Read it on the site →</a>
</td></tr></table>
${next ? `<p style="margin:20px 0 0;padding-top:16px;border-top:1px solid ${C.line};font:400 14px/1.5 ${C.ui};color:${C.muted};">Tomorrow: <b style="color:${C.text};">${escape(next.title)}</b></p>` : ''}
</td></tr>
<tr><td style="padding:18px 4px 0;font:400 13px/1.6 ${C.ui};color:${C.muted};">
Production: a course in music production with Ableton Live 12. One lesson a day.<br>
<a href="${escape(unsubscribeUrl)}" style="color:${C.muted};">Stop these emails</a>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`

  return { subject, html, text }
}
