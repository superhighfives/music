import { describe, expect, it } from 'vitest'
import { LESSON_THEMES } from './daily'
import { renderLessonBody } from './render'
import { renderLessonEmail } from './shell'

describe('renderLessonBody', () => {
  it('draws a lesson with email components: tables and inline styles, no islands, scripts or style sheets', async () => {
    const html = await renderLessonBody('sidechain', 'duck')
    expect(html).toContain('Compressor on the bass')
    expect(html).toContain('<table')
    // V, at the email's default tempo: an eighth at 70 BPM.
    expect(html).toContain('429')
    // DuckChart has no email version, so it points at the site.
    expect(html).toContain('interactive part here, on the site')
    for (const bad of ['astro-island', '<script', '<style', 'class="gf']) expect(html).not.toContain(bad)
  })

  it('renders every lesson, with absolute links and screenshots, small enough for Gmail', async () => {
    const problems: string[] = []
    for (const theme of LESSON_THEMES)
      for (const lesson of theme.lessons) {
        const body = await renderLessonBody(theme.id, lesson.id)
        const { html } = renderLessonEmail({ theme, lesson, body }, { unsubscribeUrl: 'https://u' })
        const id = `${theme.id}/${lesson.id}`
        if (body.includes('astro-island') || body.includes('<script')) problems.push(`${id}: island or script`)
        if (/(href|src)="\//.test(body)) problems.push(`${id}: relative link or image`)
        // Gmail clips a message whose HTML is over about 102 KB.
        const kb = new TextEncoder().encode(html).length / 1024
        if (kb > 90) problems.push(`${id}: ${Math.round(kb)} KB`)
      }
    expect(problems).toEqual([])
  })
})

describe('dark mode', () => {
  it('has a dark color for every color a lesson email uses, or keeps it on purpose', async () => {
    const { DARK_STYLE, KEEP } = await import('./dark')
    const missing = new Set<string>()
    for (const theme of LESSON_THEMES)
      for (const lesson of theme.lessons) {
        const body = await renderLessonBody(theme.id, lesson.id)
        const { html } = renderLessonEmail({ theme, lesson, body }, { unsubscribeUrl: 'u', next: lesson, note: 'n' })
        for (const [declaration] of html.slice(html.indexOf('<body')).matchAll(/[a-z-]+:[^;"`]*#[0-9a-f]{6}/g))
          if (!KEEP.includes(declaration) && !DARK_STYLE.includes(`[style*="${declaration}"]`)) missing.add(declaration)
      }
    expect([...missing]).toEqual([])
  })
})
