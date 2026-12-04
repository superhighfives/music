import { describe, expect, it } from 'vitest'
import { CHORD_TYPES, chordType, padGrid, scaleById, voicings } from '~music'
import { SONGS, parseChordName, parseSheet, songEvents, songKey, unknownChords, type SongChord } from './songs'
import { TUTORIALS } from './tutorials'

const major = scaleById('major')

describe('TUTORIALS', () => {
  it('only asks for chords that have a full shape in the tutorial layout', () => {
    for (const t of TUTORIALS) {
      const grid = padGrid(t.layout, t.key, scaleById(t.scale), 9)
      for (const step of t.steps) {
        if (step.kind !== 'chord') continue
        expect(CHORD_TYPES.some((c) => c.id === step.chord), `${t.id} ${step.chord}`).toBe(true)
        const [best] = voicings(grid, step.root, chordType(step.chord), t.layout)
        expect(best?.missing, `${t.id} ${step.root} ${step.chord}`).toEqual([])
      }
    }
  })
})

describe('chord sheets', () => {
  it('read chord names, including accidentals, slash chords and unknown names', () => {
    expect(parseChordName('F#m7')).toEqual({ name: 'F#m7', root: 6, chord: 'm7', bass: undefined })
    expect(parseChordName('Bb/D')).toMatchObject({ root: 10, chord: 'maj', bass: 2 })
    expect(parseChordName('C6/9')).toMatchObject({ root: 0, chord: '6add9', bass: undefined })
    expect(parseChordName('E♭maj7')).toMatchObject({ root: 3, chord: 'M7' })
    expect(parseChordName('C7sus4')).toBeNull()
    expect(parseChordName('Verse')).toBeNull()
  })

  it('read ChordPro and chords-above-lyrics sheets the same way', () => {
    const pro = parseSheet('{title: Test}\n[Chorus]\n[G]Hello [C]there')
    const above = parseSheet('[Chorus]\nG     C\nHello there', 'Test')
    expect(pro).toEqual(above)
    const unknown = parseSheet('Am   G7sus4\nA day in the sun')
    expect(unknown.lines[0].lyric).toBe('A day in the sun')
    expect(unknown.lines[0].chords.map((c) => [c.name, !!c.parsed])).toEqual([
      ['Am', true],
      ['G7sus4', false],
    ])
    expect(pro.lines).toEqual([
      {
        lyric: 'Hello there',
        chords: [
          { at: 0, name: 'G', parsed: { name: 'G', root: 7, chord: 'maj', bass: undefined } },
          { at: 6, name: 'C', parsed: { name: 'C', root: 0, chord: 'maj', bass: undefined } },
        ],
      },
    ])
  })

  it('pick the key of the song', () => {
    const tones = (c: SongChord) => chordType(c.chord).tones.map((t) => (c.root + t.interval) % 12)
    const amazing = songEvents(SONGS.find((s) => s.id === 'amazing-grace')!)
    expect(songKey(amazing, tones)).toEqual({ key: 7, scale: 'major' })
    const scarborough = songEvents(SONGS.find((s) => s.id === 'scarborough-fair')!)
    // Am G C D is A Dorian, so G major holds every tone. A minor does not, because of D major's F♯.
    expect(songKey(scarborough, tones)).toEqual({ key: 7, scale: 'major' })
  })

  it('built-in songs have only chords we can read, and each fits on the grid', () => {
    for (const song of SONGS) {
      expect(unknownChords(song), song.id).toEqual([])
      const events = songEvents(song)
      const tones = (c: SongChord) => chordType(c.chord).tones.map((t) => (c.root + t.interval) % 12)
      const { key, scale } = songKey(events, tones)
      const grid = padGrid('chromatic', key, scaleById(scale), 9)
      for (const e of events) {
        const full = voicings(grid, e.chord.root, chordType(e.chord.chord), 'chromatic').some((v) => v.missing.length === 0)
        expect(full, `${song.id} ${e.chord.name}`).toBe(true)
      }
    }
  })
})

describe('Ultimate Guitar sheets', () => {
  it('read chords, skip section labels and guitar tab lines', () => {
    // The shape of a sheet from an Ultimate Guitar page, with our own words.
    const sheet = parseSheet(
      '[tab][Intro] x2\r\n   [ch]C[/ch]      [ch]Em[/ch]\r\ne|------0-----|\r\nB|-0h1------1--|[/tab]\r\n\r\n[Verse 1]\r\n[tab][ch]C[/ch]            [ch]Em[/ch]\r\nWords for a test line[/tab]',
    )
    expect(sheet.lines.map((l) => [l.lyric, l.chords.map((c) => `${c.name}@${c.at}`)])).toEqual([
      ['', ['C@3', 'Em@10']],
      ['Words for a test line', ['C@0', 'Em@13']],
    ])
    const notes = parseSheet('C (hold)  Em  x2\nSome words here')
    expect(notes.lines[0].chords.map((c) => c.name)).toEqual(['C', 'Em'])
  })
})
