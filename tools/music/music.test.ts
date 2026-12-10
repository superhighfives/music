import { describe, expect, it } from 'vitest'
import {
  CHORD_FAMILIES,
  CHORD_TYPES,
  NAMED_CHORDS,
  SCALES,
  chordMatch,
  chordType,
  closestChord,
  diatonicChords,
  guessKey,
  keyName,
  suggestNext,
  nameHeld,
  padGrid,
  scaleById,
  voicings,
} from './music'

const major = scaleById('major')

describe('chart shapes', () => {
  it('match their intervals on a +1 column / +5 row grid', () => {
    for (const type of CHORD_TYPES) {
      for (const tone of type.tones) {
        expect(tone.at[0] + 5 * tone.at[1], `${type.name} ${tone.interval}`).toBe(tone.interval)
      }
    }
  })
})

describe('CHORD_FAMILIES', () => {
  it('lists every chord type exactly once', () => {
    expect(CHORD_FAMILIES.flatMap((f) => f.ids).sort()).toEqual(CHORD_TYPES.map((c) => c.id).sort())
  })
})

describe('padGrid', () => {
  it('puts C3 on the 4th bottom pad in chromatic C (per the Move manual)', () => {
    const grid = padGrid('chromatic', 0, major, 9)
    expect(grid[0][3].midi).toBe(60)
    expect(grid[1][0].midi - grid[0][0].midi).toBe(5)
  })

  it('stacks octaves and fourths in key', () => {
    const oct = padGrid('in-key-octaves', 0, major, 9)
    expect(oct[0].map((p) => p.midi)).toEqual([48, 50, 52, 53, 55, 57, 59, 60])
    expect(oct[1][0].midi).toBe(60)
    const fourths = padGrid('in-key-4ths', 2, scaleById('dorian'), 9)
    expect(fourths[1][0].midi - fourths[0][0].midi).toBe(5)
  })
})

describe('voicings', () => {
  it('uses the chart shape in chromatic mode', () => {
    const grid = padGrid('chromatic', 0, major, 9)
    const [v] = voicings(grid, 0, CHORD_TYPES[0], 'chromatic')
    expect(v.pads.map((p) => p.midi % 12).sort()).toEqual([0, 4, 7])
  })

  it('plays every chord from every root in chromatic, preferring the chart shape', () => {
    const grid = padGrid('chromatic', 0, major, 9)
    for (const type of CHORD_TYPES) {
      for (let root = 0; root < 12; root++) {
        const [best] = voicings(grid, root, type, 'chromatic')
        expect(best?.missing, `${root} ${type.name}`).toEqual([])
      }
    }
    // G♯ dom7 has no room for the chart shape when the bottom-left pad is A.
    expect(voicings(grid, 8, CHORD_TYPES[2], 'chromatic')[0].fromChart).toBe(false)
    expect(voicings(grid, 0, CHORD_TYPES[2], 'chromatic')[0].fromChart).toBe(true)
  })

  it('finds every required tone in key when the chord is diatonic', () => {
    for (const layout of ['in-key-4ths', 'in-key-octaves'] as const) {
      for (const scale of SCALES.filter((s) => s.intervals.length === 7)) {
        const grid = padGrid(layout, 5, scale, 9)
        for (const chord of diatonicChords(5, scale, true)) {
          const [best] = voicings(grid, chord.rootPc, chord.type, layout)
          expect(best?.missing, `${layout} ${scale.name} ${chord.numeral}`).toEqual([])
        }
      }
    }
  })
})

describe('diatonicChords', () => {
  it('names C major triads and sevenths', () => {
    expect(diatonicChords(0, major, false).map((c) => c.numeral)).toEqual(['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'])
    expect(diatonicChords(0, major, true).map((c) => c.type.id)).toEqual(['M7', 'm7', 'm7', 'M7', '7', 'm7', 'm7b5'])
    expect(diatonicChords(0, scaleById('harmonic-minor'), true)).toHaveLength(7)
  })
})

describe('chordMatch', () => {
  const cMaj = chordType('maj')
  it('accepts any voicing and octave of the chord', () => {
    expect(chordMatch([], 0, cMaj)).toBe('empty')
    expect(chordMatch([60, 64], 0, cMaj)).toBe('partial')
    expect(chordMatch([64, 67, 72], 0, cMaj)).toBe('complete')
    expect(chordMatch([48, 64, 67, 72], 0, cMaj)).toBe('complete')
    expect(chordMatch([60, 63, 67], 0, cMaj)).toBe('wrong')
  })

  it('does not require optional tones', () => {
    // The 9 chord marks its fifth as optional.
    expect(chordMatch([60, 64, 70, 74], 0, chordType('9'))).toBe('complete')
  })
})

describe('closestChord', () => {
  it('names the chord that explains most of the notes, and lists the rest lowest first', () => {
    expect(closestChord([24, 28, 31, 34, 35, 37, 39])).toEqual({ name: 'C7♭9♯9', extra: ['B'] })
    expect(closestChord([60, 62, 64, 65, 67])).toEqual({ name: 'Cadd9', extra: ['F'] })
  })

  it('lists a bass note that is left over instead of writing it as a slash bass', () => {
    expect(closestChord([54, 60, 64, 67])).toEqual({ name: 'C', extra: ['F♯'] })
  })

  it('leaves clusters unnamed', () => {
    expect(closestChord([60, 61, 62, 63, 64])).toBeNull()
  })
})

describe('nameHeld', () => {
  it('names every chord in root position as itself', () => {
    for (const [suffix, intervals] of NAMED_CHORDS) {
      expect(nameHeld(intervals.map((i) => 62 + i)), suffix).toBe(`D${suffix}`)
    }
  })

  it('names the chord picker\'s chords with the picker\'s names', () => {
    // The same names as the chord heading: chordSymbol in app/view.ts. add2 is named add9.
    for (const type of CHORD_TYPES.filter((c) => c.id !== 'add2')) {
      const suffix = type.id === 'maj' ? '' : type.id === 'min' ? 'm' : type.id === '7' ? '7' : type.name
      expect(nameHeld(type.tones.map((t) => 62 + t.interval)), type.id).toBe(`D${suffix}`)
    }
    expect(nameHeld([60, 62, 64, 67])).toBe('Cadd9')
  })

  it('names inversions with the bass note', () => {
    expect(nameHeld([64, 67, 72])).toBe('C/E')
    expect(nameHeld([52, 60, 64, 67])).toBe('C/E')
  })

  it('prefers the root in the bass when notes fit two chords', () => {
    expect(nameHeld([60, 64, 67, 69])).toBe('C6')
    expect(nameHeld([57, 60, 64, 67])).toBe('Am7')
    expect(nameHeld([60, 62, 67])).toBe('Csus2')
    expect(nameHeld([55, 60, 62])).toBe('Gsus4')
  })

  it('names 7th chords without their 5th, as players often voice them', () => {
    expect(nameHeld([60, 64, 70])).toBe('C7')
    expect(nameHeld([60, 63, 70])).toBe('Cm7')
    expect(nameHeld([60, 64, 71])).toBe('Cmaj7')
  })

  it('names sus chords as sus, not as 11 chords', () => {
    expect(nameHeld([60, 65, 67, 70])).toBe('C7sus4')
    expect(nameHeld([60, 65, 67, 70, 74])).toBe('C9sus4')
    expect(nameHeld([60, 62, 65, 67])).toBe('Csus4(add9)')
  })

  it('names two notes as an interval, and a 5th as a power chord', () => {
    expect(nameHeld([60, 64])).toBe('major 3rd')
    expect(nameHeld([57, 60])).toBe('minor 3rd')
    expect(nameHeld([60, 67, 72])).toBe('C5')
    expect(nameHeld([55, 60])).toBe('perfect 4th')
  })

  it('returns nothing for one note, no notes, or notes that make no chord', () => {
    expect(nameHeld([])).toBe('')
    expect(nameHeld([60, 72])).toBe('')
    expect(nameHeld([60, 61, 62])).toBe('')
  })
})

describe('guessKey', () => {
  const C = [48, 52, 55], F = [53, 57, 60], G = [55, 59, 62], Am = [57, 60, 64], Dm = [50, 53, 57], E = [52, 56, 59]
  const name = (chords: number[][]) => {
    const key = guessKey(chords)
    return key ? keyName(key) : null
  }

  it('finds nothing without chords', () => {
    expect(name([])).toBeNull()
  })
  it('hears C major in C, F, G', () => {
    expect(name([C, F, G])).toBe('C major')
  })
  it('hears A minor when the chords start on Am, with its leading tone in E major', () => {
    expect(name([Am, Dm, E])).toBe('A minor')
    expect(name([Am, F, C, G])).toBe('A minor')
  })
  it('hears C major when the same notes start on C', () => {
    expect(name([C, Am, F, G])).toBe('C major')
  })
  it('counts a major 7th chord on the tonic as major', () => {
    expect(name([[48, 52, 55, 59], [53, 57, 60, 64]])).toBe('C major')
  })
  it('follows a change of key, because recent chords count most', () => {
    const D = [50, 54, 57], A = [57, 61, 64], Bm = [59, 62, 66]
    expect(name([C, F, G, C, D, A, Bm, G, D, A])).toBe('D major')
  })
})

describe('suggestNext', () => {
  const cMajor = { tonic: 0, scale: major }
  const aMinor = { tonic: 9, scale: scaleById('minor') }

  it('suggests IV, V and vi after I', () => {
    expect(suggestNext([48, 52, 55], cMajor).map((s) => s.name)).toEqual(['F', 'G', 'Am'])
  })
  it('suggests I after V, first', () => {
    expect(suggestNext([55, 59, 62], cMajor)[0]?.name).toBe('C')
  })
  it('suggests 7th chords after a 7th chord', () => {
    expect(suggestNext([48, 52, 55, 59], cMajor).map((s) => s.name)).toEqual(['Fmaj7', 'G7', 'Am7'])
  })
  it('suggests VI, VII and iv after i in a minor key', () => {
    expect(suggestNext([57, 60, 64], aMinor).map((s) => s.name)).toEqual(['F', 'G', 'Dm'])
  })
  it('voices each in root position with its root near the bass', () => {
    const [f, g, am] = suggestNext([48, 52, 55], cMajor)
    expect(f?.notes).toEqual([53, 57, 60])
    expect(g?.notes).toEqual([43, 47, 50])
    expect(am?.notes).toEqual([45, 48, 52])
  })
  it('starts from the tonic for a chord outside the key', () => {
    expect(suggestNext([51, 55, 58], cMajor).map((s) => s.numeral)).toEqual(['IV', 'V', 'vi'])
  })
  it('suggests nothing for nothing held', () => {
    expect(suggestNext([], cMajor)).toEqual([])
  })
  it("suggests a pentatonic scale's own chords, by root motion", () => {
    // C major pentatonic: C, Dsus4, Gsus4 and Am. From C, up a 4th has no chord, so up a step comes first.
    const next = suggestNext([48, 52, 55], { tonic: 0, scale: scaleById('major-pentatonic') })
    expect(next.map((s) => s.name)).toEqual(['Dsus4', 'Am', 'Gsus4'])
    expect(next.map((s) => s.numeral)).toEqual(['II', 'vi', 'V'])
  })
  it('suggests chords in modes, such as Dorian', () => {
    // D Dorian has a minor third, so it follows the minor table.
    expect(suggestNext([50, 53, 57], { tonic: 2, scale: scaleById('dorian') }).length).toBe(3)
  })
  it('suggests chords in every one of Live\'s scales', () => {
    for (const scale of SCALES) expect(suggestNext([60, 64, 67], { tonic: 0, scale }).length, scale.name).toBeGreaterThan(0)
  })
})
