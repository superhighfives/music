import { describe, expect, it } from 'vitest'
import { newestAsset } from './releases'

const release = (tag: string, extra: object = {}) => ({
  tag_name: tag,
  draft: false,
  prerelease: false,
  assets: [{ name: `${tag.split('/')[1]}.ablx`, browser_download_url: `https://example.com/${tag}.ablx` }],
  ...extra,
})

describe('newestAsset', () => {
  it('picks the first matching release, which GitHub lists as the newest', () => {
    const releases = [release('ableton/chords-1.1.0'), release('ableton/ambient-1.0.0'), release('ableton/chords-1.0.0')]
    expect(newestAsset(releases, 'ableton/chords-', '.ablx')).toBe('https://example.com/ableton/chords-1.1.0.ablx')
  })

  it('skips drafts and prereleases', () => {
    const releases = [
      release('ableton/chords-2.0.0', { draft: true }),
      release('ableton/chords-1.2.0', { prerelease: true }),
      release('ableton/chords-1.1.0'),
    ]
    expect(newestAsset(releases, 'ableton/chords-', '.ablx')).toBe('https://example.com/ableton/chords-1.1.0.ablx')
  })

  it("doesn't match an extension whose name starts the same way", () => {
    expect(newestAsset([release('ableton/chords-extra-1.0.0')], 'ableton/chords-', '.ablx')).toBeUndefined()
    expect(newestAsset([release('ableton/reverse-midi-1.0.0')], 'ableton/reverse-', '.ablx')).toBeUndefined()
  })

  it('needs an .ablx asset', () => {
    expect(newestAsset([release('ableton/chords-1.0.0', { assets: [] })], 'ableton/chords-', '.ablx')).toBeUndefined()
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
    expect(newestAsset([chordName], 'chord-name-', '.dmg')).toBe('https://example.com/Chord-Name-1.0.0.dmg')
    expect(newestAsset([chordName], 'chord-name-', '.amxd')).toBe('https://example.com/chord-name.amxd')
  })

  it('returns nothing for an unexpected shape', () => {
    expect(newestAsset({ message: 'rate limited' }, 'ableton/chords-', '.ablx')).toBeUndefined()
    expect(newestAsset([null, { tag_name: 3 }], 'ableton/chords-', '.ablx')).toBeUndefined()
  })
})
