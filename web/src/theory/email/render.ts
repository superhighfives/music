import { BOOK_SUBTITLE, BOOK_TITLE, chapterNumber, findChapter } from '~/theory/content/book'
import type { Block, Essay } from '~/theory/content/lesson'
import { chapterPath, essayPath } from '~/theory/paths'
import { DARK_STYLE } from './dark'
import { COLORS, escape, gridHtml, gridText, inline, keysHtml, keysText, plain, rollHtml, rollText, SITE } from './figures'

export { SITE }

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

/** The essay's page on the site. */
export const essayUrl = (essay: Essay) => `${SITE}${essayPath(essay.id)}`

/** The chapters an essay draws on, with their numbers, for "Go deeper". */
const deeper = (essay: Essay) =>
  essay.chapters.flatMap((id) => {
    const chapter = findChapter(id)
    return chapter ? [{ chapter, n: chapterNumber(chapter), url: `${SITE}${chapterPath(chapter.id)}` }] : []
  })

/**
 * One day's email: an essay, with its figures, "Go deeper" links to the chapters it draws on, and the
 * unsubscribe link. `review` marks an essay coming round a second time; `next` is tomorrow's.
 * Plain tables and inline styles, since that's what email clients render.
 */
export function renderEmail(
  essay: Essay,
  {
    unsubscribeUrl,
    review = false,
    next,
    theme,
    note,
  }: { unsubscribeUrl: string; review?: boolean; next?: Essay | undefined; theme?: string | undefined; note?: string | undefined },
): Email {
  const url = essayUrl(essay)
  const kicker = `${review ? 'Review · ' : ''}${theme ?? 'Essay'} · ${essay.minutes} minute read`
  const themes = `${SITE}/theory/essays`
  const subject = `${essay.title} · ${BOOK_TITLE}`
  const links = deeper(essay)

  const text = [
    kicker,
    ...(note ? ['', `${plain(note)} Choose another theme: ${themes}`] : []),
    '',
    essay.title,
    plain(essay.dek),
    `Read it on the web: ${url}`,
    '',
    ...essay.body.map(blockText).flatMap((p) => [p, '']),
    'GO DEEPER',
    ...links.map((l) => `- Chapter ${l.n}, ${l.chapter.title}: ${l.url}`),
    ...(next ? ['', `Tomorrow: ${next.title}`] : []),
    '',
    '—',
    `${BOOK_TITLE}: ${BOOK_SUBTITLE}. A long read each day, with links into the book.`,
    `Stop these emails: ${unsubscribeUrl}`,
  ].join('\n')

  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><title>${escape(subject)}</title>${DARK_STYLE}</head>
<body style="margin:0;padding:0;background:#f6f1e9;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f1e9;">
<tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;">
<tr><td style="padding:0 4px 16px;font:600 13px/1.4 ${UI};letter-spacing:0.08em;text-transform:uppercase;color:#7a6f64;">${escape(BOOK_TITLE)} · daily <a href="${escape(url)}" style="float:right;color:#7a6f64;letter-spacing:0;text-transform:none;font-weight:400;">Read on the web</a></td></tr>
<tr><td style="background:#fffdf9;border:1px solid #e6ddd0;border-radius:14px;padding:28px 22px 24px;">
${note ? `<p style="margin:0 0 18px;padding:10px 12px;background:#f6f1e9;border-radius:8px;font:400 14px/1.5 ${UI};color:#3a3129;">${inline(note)} <a href="${themes}" style="color:${COLORS.lit};">Choose another theme</a></p>` : ''}
<p style="margin:0 0 10px;font:600 12px/1.4 ${UI};letter-spacing:0.08em;text-transform:uppercase;color:#b4532a;">${escape(kicker)}</p>
<h1 style="margin:0 0 12px;font:600 30px/1.2 ${SERIF};color:#221c17;">${escape(essay.title)}</h1>
<p style="margin:0 0 24px;padding-bottom:20px;border-bottom:1px solid #e6ddd0;font:400 20px/1.5 ${SERIF};color:#7a6f64;">${inline(essay.dek)}</p>
${essay.body.map(blockHtml).join('\n')}
<h2 style="margin:30px 0 10px;font:600 13px/1.4 ${UI};letter-spacing:0.08em;text-transform:uppercase;color:#7a6f64;">Go deeper</h2>
<ul style="margin:0 0 18px;padding:0 0 0 20px;">${links.map((l) => `<li style="margin:0 0 6px;font:400 16px/1.5 ${SERIF};color:#3a3129;"><a href="${escape(l.url)}" style="color:${COLORS.lit};">Chapter ${l.n}, ${escape(l.chapter.title)}</a></li>`).join('')}</ul>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:6px;"><tr><td style="background:#b4532a;border-radius:8px;">
<a href="${escape(url)}" style="display:inline-block;padding:11px 18px;font:600 15px/1 ${UI};color:#ffffff;text-decoration:none;">Read it on the web →</a>
</td></tr></table>
${next ? `<p style="margin:20px 0 0;padding-top:16px;border-top:1px solid #e6ddd0;font:400 14px/1.5 ${UI};color:#7a6f64;">Tomorrow: <b style="color:#3a3129;">${escape(next.title)}</b></p>` : ''}
</td></tr>
<tr><td style="padding:18px 4px 0;font:400 13px/1.6 ${UI};color:#7a6f64;">
${escape(BOOK_TITLE)}: ${escape(BOOK_SUBTITLE)}. A long read each day, with links into the book.<br>
<a href="${escape(unsubscribeUrl)}" style="color:#7a6f64;">Stop these emails</a>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`

  return { subject, html, text }
}
