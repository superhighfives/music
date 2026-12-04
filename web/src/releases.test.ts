import { describe, expect, it } from 'vitest'
import { newestDownload } from './releases'

const release = (tag: string, extra: object = {}) => ({
  tag_name: tag,
  draft: false,
  prerelease: false,
  assets: [{ name: `${tag.split('/')[1]}.ablx`, browser_download_url: `https://example.com/${tag}.ablx` }],
  ...extra,
})

describe('newestDownload', () => {
  it('picks the first matching release, which GitHub lists as the newest', () => {
    const releases = [release('ableton/chords-1.1.0'), release('ableton/ambient-1.0.0'), release('ableton/chords-1.0.0')]
    expect(newestDownload(releases, 'ableton/chords-', '.ablx')?.url).toBe('https://example.com/ableton/chords-1.1.0.ablx')
  })

  it('skips drafts and prereleases', () => {
    const releases = [
      release('ableton/chords-2.0.0', { draft: true }),
      release('ableton/chords-1.2.0', { prerelease: true }),
      release('ableton/chords-1.1.0'),
    ]
    expect(newestDownload(releases, 'ableton/chords-', '.ablx')?.url).toBe('https://example.com/ableton/chords-1.1.0.ablx')
  })

  it("doesn't match an extension whose name starts the same way", () => {
    expect(newestDownload([release('ableton/chords-extra-1.0.0')], 'ableton/chords-', '.ablx')).toBeUndefined()
    expect(newestDownload([release('ableton/reverse-midi-1.0.0')], 'ableton/reverse-', '.ablx')).toBeUndefined()
  })

  it('needs an .ablx asset', () => {
    expect(newestDownload([release('ableton/chords-1.0.0', { assets: [] })], 'ableton/chords-', '.ablx')).toBeUndefined()
  })

  it('picks the asset with the extension from a release with several', () => {
    const chordName = {
      tag_name: 'chord-name-1.0.0',
      draft: false,
      prerelease: false,
      assets: [
        { name: 'Chord-Name-1.0.0.dmg', browser_download_url: 'https://example.com/Chord-Name-1.0.0.dmg' },
        { name: 'chord-name.amxd', browser_download_url: 'https://example.com/chord-name.amxd' },
      ],
    }
    expect(newestDownload([chordName], 'chord-name-', '.dmg')?.url).toBe('https://example.com/Chord-Name-1.0.0.dmg')
    expect(newestDownload([chordName], 'chord-name-', '.amxd')?.url).toBe('https://example.com/chord-name.amxd')
  })

  it('gives the version, date, size and release page', () => {
    const chords = release('ableton/chords-1.0.1', {
      published_at: '2026-12-04T18:30:00Z',
      html_url: 'https://github.com/superhighfives/music/releases/tag/ableton/chords-1.0.1',
      assets: [{ name: 'chords-1.0.1.ablx', size: 10055, browser_download_url: 'https://example.com/chords-1.0.1.ablx' }],
    })
    expect(newestDownload([chords], 'ableton/chords-', '.ablx')).toEqual({
      url: 'https://example.com/chords-1.0.1.ablx',
      version: '1.0.1',
      published: '2026-12-04T18:30:00Z',
      size: 10055,
      page: 'https://github.com/superhighfives/music/releases/tag/ableton/chords-1.0.1',
    })
  })

  it('returns nothing for an unexpected shape', () => {
    expect(newestDownload({ message: 'rate limited' }, 'ableton/chords-', '.ablx')).toBeUndefined()
    expect(newestDownload([null, { tag_name: 3 }], 'ableton/chords-', '.ablx')).toBeUndefined()
  })
})
