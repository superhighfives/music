import mdxRenderer from '@astrojs/mdx/server.js'
import { experimental_AstroContainer as AstroContainer } from 'astro/container'
import Lesson from './Lesson.astro'
import { C, SITE } from './style'

// One container for the Worker's life. The MDX renderer is imported, not loaded by name with
// `loadRenderers`, so the bundler puts it in the Worker; without it, rendering MDX fails.
let container: Promise<AstroContainer> | undefined
async function getContainer() {
  container ??= AstroContainer.create().then((c) => {
    c.addServerRenderer({ name: 'astro:jsx', renderer: mdxRenderer })
    return c
  })
  // A rejected create must not stay cached, or every later call fails until the isolate recycles.
  container.catch(() => {
    container = undefined
  })
  return container
}

/**
 * A production lesson's body as email HTML: tables and inline styles, with no islands or scripts. Lessons
 * link and load images relative to the site, often in raw <a> tags that MDX doesn't pass through its
 * components, so every root-relative href and src is made absolute here, and every link gets a color.
 */
export async function renderLessonBody(theme: string, lesson: string): Promise<string> {
  const html = await (await getContainer()).renderToString(Lesson, { props: { theme, lesson } })
  // Links without a style of their own get the email's link color, not the mail app's blue.
  return html.replace(/(href|src)="\//g, `$1="${SITE}/`).replace(/<a (?![^>]*style=)/g, `<a style="color:${C.litInk};" `)
}
