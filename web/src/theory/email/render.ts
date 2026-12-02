import type { Block } from '~/theory/content/lesson'
import { BOOK_SUBTITLE, BOOK_TITLE, type BookCard, chapterNumber } from '~/theory/content/book'
import { COLORS, escape, gridHtml, gridText, inline, keysHtml, keysText, plain, rollHtml, rollText } from './figures'

export const SITE = 'https://music.charliegleason.com'

const KIND_LABEL: Record<BookCard['kind'], string> = { concept: 'Concept', pattern: 'Pattern', tip: 'Tip', listen: 'Listen for' }

export type Email = { subject: string; html: string; text: string }

const SERIF = "Georgia, 'Times New Roman', serif"
const UI = "-apple-system, 'Helvetica Neue', Arial, sans-serif"

const para = (html: string) => `<p style="margin:0 0 14px;font:400 17px/1.6 ${SERIF};color:#3a3129;">${html}</p>`

function blockHtml(b: Block): string {
  if ('h' in b) return `<h2 style="margin:26px 0 10px;font:600 20px/1.3 ${SERIF};color:${COLORS.ink};">${inline(b.h)}</h2>`
  if ('p' in b) return para(inline(b.p))
  if ('list' in b)
    return `<ul style="margin:0 0 16px;padding:0 0 0 20px;">${b.list.map((t) => `<li style="margin:0 0 8px;font:400 17px/1.55 ${SERIF};color:#3a3129;">${inline(t)}</li>`).join('')}</ul>`
  if ('try' in b)
    return `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin:8px 0 20px;"><tr><td style="background:#fbf3ec;border-left:4px solid ${COLORS.lit};border-radius:0 10px 10px 0;padding:14px 18px 6px;">
<p style="margin:0 0 8px;font:700 12px/1.4 ${UI};letter-spacing:0.08em;text-transform:uppercase;color:${COLORS.lit};">Try it</p>
<ol style="margin:0 0 8px;padding:0 0 0 20px;">${b.try.map((t) => `<li style="margin:0 0 8px;font:400 16px/1.55 ${SERIF};color:#3a3129;">${inline(t)}</li>`).join('')}</ol>
</td></tr></table>`
  if ('aside' in b)
    return `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin:8px 0 20px;"><tr><td style="background:#eef3f5;border-left:4px solid ${COLORS.cool};border-radius:0 10px 10px 0;padding:14px 18px;">
<p style="margin:0 0 6px;font:700 12px/1.4 ${UI};letter-spacing:0.08em;text-transform:uppercase;color:${COLORS.cool};">${escape(b.label)}</p>
<p style="margin:0;font:400 16px/1.55 ${SERIF};color:#3a3129;">${inline(b.aside)}</p>
</td></tr></table>`
  if ('roll' in b) return rollHtml(b.roll)
  if ('keys' in b) return keysHtml(b.keys)
  return gridHtml(b.grid)
}

function blockText(b: Block): string {
  if ('h' in b) return `${plain(b.h).toUpperCase()}`
  if ('p' in b) return plain(b.p)
  if ('list' in b) return b.list.map((t) => `- ${plain(t)}`).join('\n')
  if ('try' in b) return ['Try it:', ...b.try.map((t, i) => `${i + 1}. ${plain(t)}`)].join('\n')
  if ('aside' in b) return `${b.label}: ${plain(b.aside)}`
  if ('roll' in b) return rollText(b.roll)
  if ('keys' in b) return keysText(b.keys)
  return gridText(b.grid)
}

/**
 * One day's email: a card, its lesson with figures when it has one, a link to its chapter, and the
 * unsubscribe link. `review` marks a card coming round a second time; `next` is tomorrow's card.
 * Plain tables and inline styles, since that's what email clients render.
 */
export function renderEmail(
  card: BookCard,
  { unsubscribeUrl, review = false, next }: { unsubscribeUrl: string; review?: boolean; next?: BookCard | undefined },
): Email {
  const chapterUrl = `${SITE}/theory/${card.chapter.id}#card-${card.id}`
  const n = chapterNumber(card.chapter)
  const kicker = `${review ? 'Review · ' : ''}${KIND_LABEL[card.kind]} · Chapter ${n}, ${card.chapter.title}`
  const subject = `${card.title} · ${BOOK_TITLE}`
  const lesson = card.lesson ?? []

  const text = [
    kicker,
    '',
    card.title,
    '',
    ...card.body.map(plain).flatMap((p) => [p, '']),
    ...lesson.map(blockText).flatMap((p) => [p, '']),
    `Read the chapter: ${chapterUrl}`,
    ...(next ? ['', `Tomorrow: ${next.title}`] : []),
    '',
    '—',
    `${BOOK_TITLE}: ${BOOK_SUBTITLE}. One idea a day from the book.`,
    `Stop these emails: ${unsubscribeUrl}`,
  ].join('\n')

  // With a lesson, the card reads as its summary, set off in a box above it.
  const summary = lesson.length
    ? `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin:0 0 18px;"><tr><td style="background:#f6f1e9;border-radius:10px;padding:16px 18px 4px;">
${card.body.map((p) => `<p style="margin:0 0 12px;font:400 17px/1.55 ${SERIF};color:#3a3129;">${inline(p)}</p>`).join('\n')}
</td></tr></table>`
    : card.body.map((p) => para(inline(p))).join('\n')

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>${escape(subject)}</title></head>
<body style="margin:0;padding:0;background:#f6f1e9;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f1e9;">
<tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;">
<tr><td style="padding:0 4px 16px;font:600 13px/1.4 ${UI};letter-spacing:0.08em;text-transform:uppercase;color:#7a6f64;">${escape(BOOK_TITLE)} · daily</td></tr>
<tr><td style="background:#fffdf9;border:1px solid #e6ddd0;border-radius:14px;padding:28px 22px 24px;">
<p style="margin:0 0 10px;font:600 12px/1.4 ${UI};letter-spacing:0.08em;text-transform:uppercase;color:#b4532a;">${escape(kicker)}</p>
<h1 style="margin:0 0 16px;font:600 28px/1.25 ${SERIF};color:#221c17;">${escape(card.title)}</h1>
${summary}
${lesson.map(blockHtml).join('\n')}
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:14px;"><tr><td style="background:#b4532a;border-radius:8px;">
<a href="${escape(chapterUrl)}" style="display:inline-block;padding:11px 18px;font:600 15px/1 ${UI};color:#ffffff;text-decoration:none;">Read chapter ${n} →</a>
</td></tr></table>
${next ? `<p style="margin:20px 0 0;padding-top:16px;border-top:1px solid #e6ddd0;font:400 14px/1.5 ${UI};color:#7a6f64;">Tomorrow: <b style="color:#3a3129;">${escape(next.title)}</b></p>` : ''}
</td></tr>
<tr><td style="padding:18px 4px 0;font:400 13px/1.6 ${UI};color:#7a6f64;">
${escape(BOOK_TITLE)}: ${escape(BOOK_SUBTITLE)}. One idea a day from the book, in reading order.<br>
<a href="${escape(unsubscribeUrl)}" style="color:#7a6f64;">Stop these emails</a>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`

  return { subject, html, text }
}
