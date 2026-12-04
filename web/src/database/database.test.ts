import { describe, expect, it } from 'vitest'
import { lessonLink, TOOL_GROUPS } from '~/studio'
import { ENTRIES } from '.'
import { index, search } from './search'

const ids = new Set(ENTRIES.map((e) => e.id))
const tools = new Set(TOOL_GROUPS.flatMap((g) => g.tools.map((t) => t.name)))

describe('ENTRIES', () => {
  it('has unique, URL-safe ids', () => {
    expect(ids.size).toBe(ENTRIES.length)
    expect(ENTRIES.filter((e) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.id)).map((e) => e.id)).toEqual([])
  })

  it('names only tools on /studio, so the database never lists gear that is not in the studio', () => {
    expect(ENTRIES.flatMap((e) => e.tools.filter((t) => !tools.has(t)).map((t) => `${e.id}: ${t}`))).toEqual([])
  })

  it('links only to entries and lessons that exist', () => {
    expect(ENTRIES.flatMap((e) => e.related.filter((id) => !ids.has(id) || id === e.id).map((id) => `${e.id} → ${id}`))).toEqual([])
    expect(ENTRIES.flatMap((e) => (e.lessons ?? []).filter((key) => lessonLink(key) === null).map((key) => `${e.id} → ${key}`))).toEqual([])
  })

  it('cites an https source for every entry', () => {
    expect(ENTRIES.filter((e) => !e.source.href.startsWith('https://')).map((e) => e.id)).toEqual([])
  })
})

describe('search', () => {
  const indexed = ENTRIES.map(index)
  const top = (query: string, n = 3) => search(indexed, query).slice(0, n)

  it('finds a plugin by name despite a misspelling', () => {
    expect(top('crystalizer', 1)).toEqual(['crystallizer'])
    expect(top('decapitater', 1)).toEqual(['decapitator'])
  })

  it('finds the sound you describe', () => {
    expect(top('grimy delay')).toContain('grimy-delay')
    expect(top('pop drums', 1)).toEqual(['pop-drums'])
  })

  it('lists full matches before partial ones, and everything for an empty query', () => {
    const results = search(indexed, 'grimy delay')
    expect(results.indexOf('grimy-delay')).toBeLessThan(results.indexOf('echoboy'))
    expect(results).toContain('decapitator')
    expect(search(indexed, 'zzzzqq qqzzzz')).toEqual([])
    expect(search(indexed, '  ')).toHaveLength(ENTRIES.length)
  })
})
