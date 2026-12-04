import type { APIRoute } from 'astro'
import { DOWNLOADS } from '~/extensions'
import { fetchReleases, newestDownload } from '~/releases'

const RELEASES = 'https://github.com/superhighfives/music/releases'

export const GET: APIRoute = ({ params }) => {
  const file = params.file ?? ''
  const prefix = DOWNLOADS.get(file)
  return prefix ? latestRelease(file, prefix) : new Response('Not found', { status: 404 })
}

/**
 * Redirects to the file in the newest release, so /plugins links never need a version bump.
 * If GitHub can't be reached, it falls back to the release list filtered to that tag prefix.
 */
async function latestRelease(file: string, prefix: string): Promise<Response> {
  const fallback = `${RELEASES}?q=${encodeURIComponent(prefix)}`
  try {
    const url = newestDownload(await fetchReleases(), prefix, file.slice(file.lastIndexOf('.')))?.url
    if (!url) console.warn(`plugins/${file}: no release has it, sending the release list`)
    return Response.redirect(url ?? fallback, 302)
  } catch (e) {
    console.warn(`plugins/${file}: ${e}, sending the release list`)
    return Response.redirect(fallback, 302)
  }
}
