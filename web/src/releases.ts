const RELEASES_API = 'https://api.github.com/repos/superhighfives/music/releases?per_page=100'

type Release = {
  tag_name: string
  draft: boolean
  prerelease: boolean
  published_at: string
  html_url: string
  assets: { name: string; size: number; browser_download_url: string }[]
}

/** A file in a release: where it is, and what the /plugins cards show about it. */
export type Download = { url: string; version: string; published: string; size: number; page: string }

/** GitHub's release list, newest first. It throws if GitHub can't be reached or answers with an error. */
export async function fetchReleases(): Promise<unknown> {
  const res = await fetch(RELEASES_API, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'music.charliegleason.com' },
    // GitHub allows 60 unauthenticated requests an hour, so keep its answer for 10 minutes.
    cf: { cacheTtl: 600, cacheEverything: true },
    // `cf` is a Workers-only fetch option that the DOM RequestInit type doesn't know.
  } as RequestInit)
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`)
  return res.json()
}

/**
 * The newest download from GitHub's release list (newest first): the first release whose tag is
 * `prefix` and then a version, with an asset ending in `extension`. It checks the shape as it goes.
 */
export function newestDownload(releases: unknown, prefix: string, extension: string): Download | undefined {
  if (!Array.isArray(releases)) return undefined
  const release = releases.find(
    (r): r is Release =>
      typeof r?.tag_name === 'string' &&
      // A version must follow, so "chords" doesn't match a "chords-extra" extension.
      r.tag_name.startsWith(prefix) &&
      /^\d/.test(r.tag_name.slice(prefix.length)) &&
      !r.draft && !r.prerelease && Array.isArray(r.assets),
  )
  const asset = release?.assets.find((a) => typeof a?.name === 'string' && a.name.endsWith(extension))
  if (!release || typeof asset?.browser_download_url !== 'string') return undefined
  return {
    url: asset.browser_download_url,
    version: release.tag_name.slice(prefix.length),
    published: typeof release.published_at === 'string' ? release.published_at : '',
    size: typeof asset.size === 'number' ? asset.size : 0,
    page: typeof release.html_url === 'string' ? release.html_url : '',
  }
}
