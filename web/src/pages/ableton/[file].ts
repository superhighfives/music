import type { APIRoute } from 'astro'
import { DEVICES, EXTENSIONS, PLUGINS } from '~/extensions'
import { newestAsset } from '~/releases'

const RELEASES = 'https://github.com/superhighfives/music/releases'

// The tag prefix for each download. Extensions are tagged ableton/<id>-<version>. Chord Name's plugin
// and Max device share one release, tagged chord-name-<version>.
const DOWNLOADS = new Map<string, string>([
  ...EXTENSIONS.map((x) => [`${x.id}.ablx`, `ableton/${x.id}-`] as const),
  ...DEVICES.map((x) => [`${x.id}.amxd`, `${x.id}-`] as const),
  ...PLUGINS.map((x) => [`${x.id}.dmg`, `${x.id}-`] as const),
])

export const GET: APIRoute = ({ params }) => {
  const file = params.file ?? ''
  const prefix = DOWNLOADS.get(file)
  return prefix ? latestRelease(file, prefix) : new Response('Not found', { status: 404 })
}

/**
 * Redirects to the file in the newest release, so /ableton links never need a version bump.
 * If GitHub can't be reached, it falls back to the release list filtered to that tag prefix.
 */
async function latestRelease(file: string, prefix: string): Promise<Response> {
  const fallback = `${RELEASES}?q=${encodeURIComponent(prefix)}`
  try {
    const res = await fetch('https://api.github.com/repos/superhighfives/music/releases?per_page=100', {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'music.charliegleason.com' },
      // GitHub allows 60 unauthenticated requests an hour, so keep its answer for 10 minutes.
      cf: { cacheTtl: 600, cacheEverything: true },
      // `cf` is a Workers-only fetch option that the DOM RequestInit type doesn't know.
    } as RequestInit)
    if (!res.ok) {
      console.warn(`ableton/${file}: GitHub answered ${res.status}, sending the release list`)
      return Response.redirect(fallback, 302)
    }
    const url = newestAsset(await res.json(), prefix, file.slice(file.lastIndexOf('.')))
    if (!url) console.warn(`ableton/${file}: no release has it, sending the release list`)
    return Response.redirect(url ?? fallback, 302)
  } catch (e) {
    console.warn(`ableton/${file}: ${e}, sending the release list`)
    return Response.redirect(fallback, 302)
  }
}
