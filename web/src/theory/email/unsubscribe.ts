import { type List, unsubscribe } from './daily'

const NAMES: Record<List, { title: string; what: string; home: string }> = {
  theory: { title: 'the theory email', what: 'one essay a day from the book', home: '/theory' },
  production: { title: 'the production email', what: 'one lesson a day from the course', home: '/production' },
}

/**
 * A daily email's unsubscribe link. `list` in the link says which email it came from (theory when it's
 * missing, as in links sent before production existed). Opening it shows a button, so a mail scanner
 * following links can't unsubscribe anyone; the button, and mail apps' one-click unsubscribe, POST here.
 * A second button stops every email at once.
 */
export async function unsubscribePage(request: Request, url: URL, env: { DB: D1Database }): Promise<Response> {
  const token = url.searchParams.get('t') ?? ''
  const list: List = url.searchParams.get('list') === 'production' ? 'production' : 'theory'
  const name = NAMES[list]
  const page = (body: string, status = 200) =>
    new Response(
      `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Daily email · Unsubscribe</title><style>body{margin:0;font:18px/1.6 Georgia,serif;background:#f6f1e9;color:#221c17}main{max-width:32rem;margin:15vh auto;padding:0 16px}form{display:flex;flex-wrap:wrap;gap:8px}button{font:600 15px -apple-system,sans-serif;padding:11px 18px;border:0;border-radius:8px;background:#b4532a;color:#fff;cursor:pointer}button[value=all]{background:transparent;color:#b4532a;box-shadow:inset 0 0 0 1px #b4532a}a{color:#b4532a}@media(prefers-color-scheme:dark){body{background:#1b1714;color:#efe7dc}}</style></head><body><main>${body}</main></body></html>`,
      { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    )
  if (!token) return page(`<p>This unsubscribe link is missing its code. Turn the email off from <a href="${name.home}">the site</a> instead.</p>`, 400)
  if (request.method === 'POST') {
    // The page's second button sends list=all. A mail app's one-click POST has no such field, so it stops
    // only the list in the link.
    const form = await request.formData().catch(() => null)
    const all = form?.get('list') === 'all'
    const ok = await unsubscribe(env, token, all ? 'all' : list)
    if (!ok) return page(`<p>That link doesn’t match a subscription. It may already be off; check from <a href="${name.home}">the site</a>.</p>`, 404)
    return all
      ? page('<h1>Unsubscribed</h1><p>No more daily emails, theory or production. You can turn them back on from <a href="/theory">the book</a> or <a href="/production">the course</a>.</p>')
      : page(`<h1>Unsubscribed</h1><p>No more of ${name.title}. You can turn it back on from <a href="${name.home}">the site</a>.</p>`)
  }
  return page(
    `<h1>Stop ${name.title}?</h1><p>You’ll stop getting ${name.what}.</p><form method="post"><button type="submit" name="list" value="${list}">Unsubscribe</button><button type="submit" name="list" value="all">Stop every email</button></form>`,
  )
}
