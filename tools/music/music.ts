export const NOTE_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'] as const

export const COLS = 8
export const ROWS = 4

export type Scale = { id: string; name: string; intervals: number[] }

// Live 12's Scale menu, in its order and with its names, so a key chosen here matches one chosen in Live.
// Move shares Live's scales.
export const SCALES: Scale[] = [
  { id: 'major', name: 'Major', intervals: [0, 2, 4, 5, 7, 9, 11] },
  { id: 'minor', name: 'Minor', intervals: [0, 2, 3, 5, 7, 8, 10] },
  { id: 'dorian', name: 'Dorian', intervals: [0, 2, 3, 5, 7, 9, 10] },
  { id: 'mixolydian', name: 'Mixolydian', intervals: [0, 2, 4, 5, 7, 9, 10] },
  { id: 'lydian', name: 'Lydian', intervals: [0, 2, 4, 6, 7, 9, 11] },
  { id: 'phrygian', name: 'Phrygian', intervals: [0, 1, 3, 5, 7, 8, 10] },
  { id: 'locrian', name: 'Locrian', intervals: [0, 1, 3, 5, 6, 8, 10] },
  { id: 'whole-tone', name: 'Whole Tone', intervals: [0, 2, 4, 6, 8, 10] },
  { id: 'half-whole-dim', name: 'Half-whole Dim.', intervals: [0, 1, 3, 4, 6, 7, 9, 10] },
  { id: 'whole-half-dim', name: 'Whole-half Dim.', intervals: [0, 2, 3, 5, 6, 8, 9, 11] },
  { id: 'minor-blues', name: 'Minor Blues', intervals: [0, 3, 5, 6, 7, 10] },
  { id: 'minor-pentatonic', name: 'Minor Pentatonic', intervals: [0, 3, 5, 7, 10] },
  { id: 'major-pentatonic', name: 'Major Pentatonic', intervals: [0, 2, 4, 7, 9] },
  { id: 'harmonic-minor', name: 'Harmonic Minor', intervals: [0, 2, 3, 5, 7, 8, 11] },
  { id: 'harmonic-major', name: 'Harmonic Major', intervals: [0, 2, 4, 5, 7, 8, 11] },
  { id: 'dorian-sharp-4', name: 'Dorian #4', intervals: [0, 2, 3, 6, 7, 9, 10] },
  { id: 'phrygian-dominant', name: 'Phrygian Dominant', intervals: [0, 1, 4, 5, 7, 8, 10] },
  { id: 'melodic-minor', name: 'Melodic Minor', intervals: [0, 2, 3, 5, 7, 9, 11] },
  { id: 'lydian-augmented', name: 'Lydian Augmented', intervals: [0, 2, 4, 6, 8, 9, 11] },
  { id: 'lydian-dominant', name: 'Lydian Dominant', intervals: [0, 2, 4, 6, 7, 9, 10] },
  { id: 'super-locrian', name: 'Super Locrian', intervals: [0, 1, 3, 4, 6, 8, 10] },
  { id: 'spanish-8-tone', name: '8-Tone Spanish', intervals: [0, 1, 3, 4, 5, 6, 8, 10] },
  { id: 'bhairav', name: 'Bhairav', intervals: [0, 1, 4, 5, 7, 8, 11] },
  { id: 'hungarian-minor', name: 'Hungarian Minor', intervals: [0, 2, 3, 6, 7, 8, 11] },
  { id: 'hirajoshi', name: 'Hirajoshi', intervals: [0, 2, 3, 7, 8] },
  { id: 'in-sen', name: 'In-Sen', intervals: [0, 1, 5, 7, 10] },
  { id: 'iwato', name: 'Iwato', intervals: [0, 1, 5, 6, 10] },
  { id: 'kumoi', name: 'Kumoi', intervals: [0, 2, 3, 7, 9] },
  { id: 'pelog-selisir', name: 'Pelog Selisir', intervals: [0, 1, 3, 7, 8] },
  { id: 'pelog-tembung', name: 'Pelog Tembung', intervals: [0, 1, 5, 7, 8] },
  { id: 'messiaen-3', name: 'Messiaen 3', intervals: [0, 2, 3, 4, 6, 7, 8, 10, 11] },
  { id: 'messiaen-4', name: 'Messiaen 4', intervals: [0, 1, 2, 5, 6, 7, 8, 11] },
  { id: 'messiaen-5', name: 'Messiaen 5', intervals: [0, 1, 5, 6, 7, 11] },
  { id: 'messiaen-6', name: 'Messiaen 6', intervals: [0, 2, 4, 5, 6, 8, 10, 11] },
  { id: 'messiaen-7', name: 'Messiaen 7', intervals: [0, 1, 2, 3, 5, 6, 7, 8, 9, 11] },
]

export type Layout = 'chromatic' | 'in-key-4ths' | 'in-key-octaves'

export const LAYOUTS: { id: Layout; name: string }[] = [
  { id: 'chromatic', name: 'Chromatic' },
  { id: 'in-key-4ths', name: 'In-Key 4ths' },
  { id: 'in-key-octaves', name: 'In-Key Octaves' },
]

/** A chord tone: semitones above the root, and an optional pad position relative to the root pad. */
type Tone = { interval: number; at: [col: number, row: number]; optional?: boolean }

export type ChordType = { id: string; name: string; tones: Tone[] }

const R: Tone = { interval: 0, at: [0, 0] }
const t = (interval: number, col: number, row: number, optional = false): Tone => ({
  interval,
  at: [col, row],
  optional,
})

/**
 * Shapes from the "Chords in Isomorphic Note Layout" chart (Push, Chromatic + Fixed On).
 * Move's Chromatic mode uses the same grid: +1 semitone per column, +5 per row.
 */
export const CHORD_TYPES: ChordType[] = [
  { id: 'maj', name: 'Major', tones: [R, t(4, 4, 0), t(7, 2, 1)] },
  { id: 'min', name: 'minor', tones: [R, t(3, 3, 0), t(7, 2, 1)] },
  { id: '7', name: 'dom7', tones: [R, t(4, 4, 0), t(7, 2, 1), t(10, 0, 2)] },
  { id: 'm7', name: 'm7', tones: [R, t(3, 3, 0), t(7, 2, 1), t(10, 0, 2)] },
  { id: 'M7', name: 'maj7', tones: [R, t(4, 4, 0), t(7, 2, 1), t(11, 1, 2)] },
  { id: 'mM7', name: 'm(maj7)', tones: [R, t(3, 3, 0), t(7, 2, 1), t(11, 1, 2)] },
  { id: '6', name: '6', tones: [R, t(4, 4, 0), t(7, 2, 1), t(9, 4, 1)] },
  { id: 'm6', name: 'm6', tones: [R, t(3, 3, 0), t(7, 2, 1), t(9, 4, 1)] },
  { id: '6add9', name: '6add9', tones: [R, t(4, 4, 0), t(7, 2, 1, true), t(9, 4, 1), t(14, 4, 2)] },
  { id: '9', name: '9', tones: [R, t(4, 4, 0), t(7, 2, 1, true), t(10, 0, 2), t(14, 4, 2)] },
  { id: 'm9', name: 'm9', tones: [R, t(3, 3, 0), t(7, 2, 1), t(10, 0, 2), t(14, 4, 2)] },
  { id: 'maj9', name: 'maj9', tones: [R, t(4, 4, 0), t(7, 2, 1), t(11, 1, 2), t(14, 4, 2)] },
  { id: 'add2', name: 'add2', tones: [R, t(2, 2, 0), t(4, 4, 0), t(7, 2, 1)] },
  { id: 'add9', name: 'add9', tones: [R, t(4, 4, 0), t(7, 2, 1), t(14, 4, 2)] },
  { id: 'sus2', name: 'sus2', tones: [R, t(2, 2, 0), t(7, 2, 1)] },
  { id: 'sus4', name: 'sus4', tones: [R, t(5, 0, 1), t(7, 2, 1)] },
  { id: 'dim', name: 'dim', tones: [R, t(3, 3, 0), t(6, 1, 1)] },
  { id: 'dim7', name: 'dim7', tones: [R, t(3, 3, 0), t(6, 1, 1), t(9, 4, 1)] },
  { id: 'm7b5', name: 'm7♭5', tones: [R, t(3, 3, 0), t(6, 1, 1), t(10, 0, 2)] },
  { id: 'aug', name: 'aug', tones: [R, t(4, 4, 0), t(8, 3, 1)] },
  { id: 'aug7', name: 'aug7', tones: [R, t(4, 4, 0), t(8, 3, 1), t(10, 0, 2)] },
  { id: '7b5', name: '7♭5', tones: [R, t(4, 4, 0), t(6, 1, 1), t(10, 0, 2)] },
  // Not on the chart. Added for the harmonic and melodic minor III chord.
  { id: 'augM7', name: 'maj7♯5', tones: [R, t(4, 4, 0), t(8, 3, 1), t(11, 1, 2)] },
  { id: '11', name: '11', tones: [R, t(4, 4, 0, true), t(7, 2, 1), t(10, 0, 2), t(14, 4, 2), t(17, 2, 3)] },
  { id: 'm11', name: 'm11', tones: [R, t(3, 3, 0, true), t(7, 2, 1), t(10, 0, 2), t(14, 4, 2, true), t(17, 2, 3)] },
]

/** Groups for the chord picker. Every chord type is in exactly one group. */
export const CHORD_FAMILIES: { name: string; ids: string[] }[] = [
  { name: 'Triads', ids: ['maj', 'min', 'dim', 'aug', 'sus2', 'sus4'] },
  { name: '7ths', ids: ['7', 'm7', 'M7', 'mM7', 'm7b5', 'dim7', 'aug7', 'augM7', '7b5'] },
  { name: 'Color', ids: ['6', 'm6', 'add2', 'add9', '6add9', '9', 'm9', 'maj9', '11', 'm11'] },
]

export const chordType = (id: string) => CHORD_TYPES.find((c) => c.id === id) ?? CHORD_TYPES[0]
export const scaleById = (id: string) => SCALES.find((s) => s.id === id) ?? SCALES[0]

export type Pad = { col: number; row: number; midi: number }

// Ableton numbers octaves so that MIDI 60 is C3.
const C3 = 60

/**
 * Pitch of every pad, indexed [row][col] with row 0 at the bottom.
 * Chromatic: per the Move manual, C3 is the 4th pad of the bottom row in C, so the
 * bottom-left pad defaults to A2. `chromaticBase` lets the user match their device.
 * In-Key: the bottom-left pad is the key root. Each pad to the right is the next degree.
 * A row up is one octave (Octaves) or a perfect fourth (4ths).
 */
export function padGrid(layout: Layout, key: number, scale: Scale, chromaticBase: number): Pad[][] {
  const n = scale.intervals.length
  const rowStep = layout === 'in-key-octaves' ? n : fourthStep(scale)
  return Array.from({ length: ROWS }, (_, row) =>
    Array.from({ length: COLS }, (_, col) => {
      if (layout === 'chromatic') {
        return { col, row, midi: C3 - 12 + chromaticBase + col + 5 * row }
      }
      const degree = col + rowStep * row
      const midi = C3 - 12 + key + 12 * Math.floor(degree / n) + scale.intervals[degree % n]
      return { col, row, midi }
    }),
  )
}

/**
 * Scale degrees per row in the In-Key 4ths layout. For seven-note scales this is
 * three degrees. For other scales it is the first degree at or above a perfect
 * fourth. The manual does not describe non-heptatonic 4ths rows, so this is a guess.
 */
export function fourthStep(scale: Scale) {
  if (scale.intervals.length === 7) return 3
  const i = scale.intervals.findIndex((iv) => iv >= 5)
  return i === -1 ? scale.intervals.length : i
}

export type Voicing = {
  /** Pads to press, one per tone that the grid can play. */
  pads: { col: number; row: number; midi: number; interval: number; optional: boolean }[]
  /** Required tones that no pad in range can play. */
  missing: number[]
  /** True when the pads follow the isomorphic chord chart exactly. */
  fromChart: boolean
}

/**
 * All root-position voicings of a chord on the grid, one per root pad.
 * Chromatic uses the chart shape where it fits. Otherwise, and in In-Key layouts,
 * it searches for the most compact pads that give each tone in some octave above the root.
 */
export function voicings(grid: Pad[][], rootPc: number, type: ChordType, layout: Layout): Voicing[] {
  const pads = grid.flat()
  const roots = pads.filter((p) => mod(p.midi, 12) === rootPc)
  const result: Voicing[] = []
  for (const root of roots) {
    // Chromatic falls back to a searched shape when the chart shape runs off the grid.
    const v = (layout === 'chromatic' && chartVoicing(grid, root, type)) || searchVoicing(pads, root, type)
    if (v) result.push(v)
  }
  // Complete voicings first, then chart shapes, then the most compact.
  return result.sort(
    (a, b) =>
      a.missing.length - b.missing.length || Number(b.fromChart) - Number(a.fromChart) || spread(a) - spread(b),
  )
}

function chartVoicing(grid: Pad[][], root: Pad, type: ChordType): Voicing | null {
  const pads: Voicing['pads'] = []
  for (const tone of type.tones) {
    const pad = grid[root.row + tone.at[1]]?.[root.col + tone.at[0]]
    if (!pad) return null
    pads.push({ ...pad, interval: tone.interval, optional: !!tone.optional })
  }
  return { pads, missing: [], fromChart: true }
}

function searchVoicing(pads: Pad[], root: Pad, type: ChordType): Voicing | null {
  const chosen: Voicing['pads'] = [{ ...root, interval: 0, optional: false }]
  const missing: number[] = []
  for (const tone of type.tones.slice(1)) {
    const candidates = pads.filter(
      (p) => p.midi > root.midi && mod(p.midi - root.midi, 12) === mod(tone.interval, 12),
    )
    if (candidates.length === 0) {
      if (!tone.optional) missing.push(tone.interval)
      continue
    }
    // Prefer the closest pad to the root, then the lowest pitch.
    candidates.sort((a, b) => dist(a, root) - dist(b, root) || a.midi - b.midi)
    const best = candidates[0]
    chosen.push({ ...best, interval: tone.interval, optional: !!tone.optional })
  }
  if (chosen.length === 1) return null
  return { pads: chosen, missing, fromChart: false }
}

const dist = (a: { col: number; row: number }, b: { col: number; row: number }) =>
  Math.hypot(a.col - b.col, a.row - b.row)

function spread(v: Voicing) {
  const cols = v.pads.map((p) => p.col)
  const rows = v.pads.map((p) => p.row)
  return Math.max(...cols) - Math.min(...cols) + Math.max(...rows) - Math.min(...rows)
}

export const mod = (n: number, m: number) => ((n % m) + m) % m

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

export type DiatonicChord = { degree: number; numeral: string; rootPc: number; type: ChordType }

/** Chords built in stacked thirds on each degree of a seven-note scale. */
export function diatonicChords(key: number, scale: Scale, sevenths: boolean): DiatonicChord[] {
  const iv = scale.intervals
  if (iv.length !== 7) return []
  return iv.flatMap((_, d) => {
    const at = (step: number) => iv[(d + step) % 7] + 12 * Math.floor((d + step) / 7) - iv[d]
    const stack = sevenths ? [0, at(2), at(4), at(6)] : [0, at(2), at(4)]
    const type = CHORD_TYPES.find(
      (c) => c.tones.length === stack.length && c.tones.every((tone, i) => tone.interval === stack[i]),
    )
    if (!type) return []
    const minorish = stack[1] === 3
    const numeral =
      (minorish ? ROMAN[d].toLowerCase() : ROMAN[d]) +
      (type.id === 'dim' || type.id === 'dim7' ? '°' : type.id === 'm7b5' ? 'ø' : type.id === 'aug' ? '+' : '')
    return [{ degree: d, numeral, rootPc: mod(key + iv[d], 12), type }]
  })
}

/**
 * Checks held notes against a chord in any voicing or octave.
 * `wrong`: a held note is not in the chord. `complete`: every required tone is held.
 */
export function chordMatch(held: number[], rootPc: number, type: ChordType): 'empty' | 'partial' | 'wrong' | 'complete' {
  if (held.length === 0) return 'empty'
  const chordPcs = new Set(type.tones.map((t) => mod(rootPc + t.interval, 12)))
  const heldPcs = new Set(held.map((m) => mod(m, 12)))
  if ([...heldPcs].some((p) => !chordPcs.has(p))) return 'wrong'
  const required = type.tones.filter((t) => !t.optional).map((t) => mod(rootPc + t.interval, 12))
  return required.every((p) => heldPcs.has(p)) ? 'complete' : 'partial'
}

/**
 * Chords that held notes can be named as: [suffix, intervals, optional intervals]. More than CHORD_TYPES,
 * which only lists chords with a pad shape. The suffixes match the chord picker's names.
 * The 5th is optional in most 7th and larger chords, because players often leave it out.
 * tools/max/chord-name/chord-name.js has a copy of this list. Its test.mjs checks that both name chords the same way.
 */
export const NAMED_CHORDS: ReadonlyArray<readonly [suffix: string, intervals: readonly number[], optional?: readonly number[]]> = [
  ['', [0, 4, 7]],
  ['m', [0, 3, 7]],
  ['7', [0, 4, 7, 10], [7]],
  ['m7', [0, 3, 7, 10], [7]],
  ['maj7', [0, 4, 7, 11], [7]],
  ['m(maj7)', [0, 3, 7, 11], [7]],
  ['6', [0, 4, 7, 9]],
  ['m6', [0, 3, 7, 9]],
  ['6add9', [0, 4, 7, 9, 14], [7]],
  ['9', [0, 4, 7, 10, 14], [7]],
  ['m9', [0, 3, 7, 10, 14], [7]],
  ['maj9', [0, 4, 7, 11, 14], [7]],
  // add2 has the same notes as add9. add9 is the more common name.
  ['add9', [0, 4, 7, 14]],
  ['sus2', [0, 2, 7]],
  ['sus4', [0, 5, 7]],
  ['dim', [0, 3, 6]],
  ['dim7', [0, 3, 6, 9]],
  ['m7♭5', [0, 3, 6, 10]],
  ['aug', [0, 4, 8]],
  ['aug7', [0, 4, 8, 10]],
  ['7♭5', [0, 4, 6, 10]],
  ['maj7♯5', [0, 4, 8, 11]],
  ['11', [0, 4, 7, 10, 14, 17], [4]],
  ['m11', [0, 3, 7, 10, 14, 17], [3, 14]],
  // Not in the chord picker.
  ['7sus4', [0, 5, 7, 10], [7]],
  ['9sus4', [0, 5, 7, 10, 14], [7]],
  ['sus4(add9)', [0, 5, 7, 14]],
  ['m(add9)', [0, 3, 7, 14]],
  ['add11', [0, 4, 7, 17]],
  ['m(add11)', [0, 3, 7, 17]],
  ['m6/9', [0, 3, 7, 9, 14], [7]],
  ['13', [0, 4, 7, 10, 14, 21], [7, 14]],
  ['m13', [0, 3, 7, 10, 14, 21], [7, 14]],
  ['maj13', [0, 4, 7, 11, 14, 21], [7, 14]],
  ['7♭9', [0, 4, 7, 10, 13], [7]],
  ['7♯9', [0, 4, 7, 10, 15], [7]],
  ['7♯11', [0, 4, 7, 10, 18], [7]],
  ['maj7♯11', [0, 4, 7, 11, 18], [7]],
  ['maj7♭9', [0, 4, 7, 11, 13], [7]],
  ['7♭9♯9', [0, 4, 7, 10, 13, 15], [7]],
  // 7th chords without their 3rd, as guitarists often voice them.
  ['maj7(no3)', [0, 7, 11]],
  ['7(no3)', [0, 7, 10]],
]

const INTERVAL_NAMES = ['unison', 'minor 2nd', 'major 2nd', 'minor 3rd', 'major 3rd', 'perfect 4th', 'tritone', 'perfect 5th', 'minor 6th', 'major 6th', 'minor 7th', 'major 7th']

/**
 * Names held notes in any voicing or octave: a chord such as "Am7/E", or for two different notes,
 * an interval such as "major 3rd" ("C5" for a 5th above the bass). Returns "" when nothing fits.
 * Some notes fit more than one chord, as C6 and Am7 do. Then a root in the bass wins,
 * then a chord with every tone held, then the first in NAMED_CHORDS.
 */
export function nameHeld(held: number[]): string {
  if (held.length === 0) return ''
  const bassPc = mod(Math.min(...held), 12)
  const heldPcs = new Set(held.map((m) => mod(m, 12)))
  if (heldPcs.size === 2) {
    const [a, b] = [...heldPcs]
    const interval = mod((a === bassPc ? b : a) - bassPc, 12)
    return interval === 7 ? `${NOTE_NAMES[bassPc]}5` : INTERVAL_NAMES[interval]
  }
  let best: { name: string; score: number } | null = null
  for (const rootPc of heldPcs) {
    for (const [index, [suffix, intervals, optional = []]] of NAMED_CHORDS.entries()) {
      const tones = intervals.map((i) => mod(rootPc + i, 12))
      const required = intervals.filter((i) => !optional.includes(i)).map((i) => mod(rootPc + i, 12))
      if (![...heldPcs].every((p) => tones.includes(p)) || !required.every((p) => heldPcs.has(p))) continue
      const score = (rootPc === bassPc ? 0 : 2000) + (tones.every((p) => heldPcs.has(p)) ? 0 : 1000) + index
      if (!best || score < best.score) best = { score, name: NOTE_NAMES[rootPc] + suffix + (rootPc === bassPc ? '' : `/${NOTE_NAMES[bassPc]}`) }
    }
  }
  return best?.name ?? ''
}

/**
 * For notes that nameHeld can't name: the chord in NAMED_CHORDS that explains the most of them, and the notes
 * left over, lowest first, such as "C7♭9♯9" and ["B"]. Every required tone of the chord must be held. It must
 * explain at least two more held notes than it leaves over, and leave at most two, so a cluster or a handful of
 * random notes stays unnamed: null.
 * Ties go as in nameHeld. A bass note that is left over is listed, not written as a slash bass.
 */
export function closestChord(held: number[]): { name: string; extra: string[] } | null {
  if (held.length === 0) return null
  const sorted = [...held].sort((a, b) => a - b)
  const bassPc = mod(sorted[0] ?? 0, 12)
  const heldPcs = new Set(sorted.map((m) => mod(m, 12)))
  let best: { name: string; extra: number[]; score: number } | null = null
  for (const rootPc of heldPcs) {
    for (const [index, [suffix, intervals, optional = []]] of NAMED_CHORDS.entries()) {
      const tones = intervals.map((i) => mod(rootPc + i, 12))
      const required = intervals.filter((i) => !optional.includes(i)).map((i) => mod(rootPc + i, 12))
      if (!required.every((p) => heldPcs.has(p))) continue
      const extra = [...heldPcs].filter((p) => !tones.includes(p))
      if (heldPcs.size - extra.length < extra.length + 2 || extra.length > 2) continue
      const score =
        extra.length * 10000 + (rootPc === bassPc ? 0 : 2000) + (tones.every((p) => heldPcs.has(p)) ? 0 : 1000) + index
      if (best && score >= best.score) continue
      const slash = rootPc === bassPc || extra.includes(bassPc) ? '' : `/${NOTE_NAMES[bassPc]}`
      best = { score, name: NOTE_NAMES[rootPc] + suffix + slash, extra }
    }
  }
  if (!best) return null
  // Lowest first, by each note's lowest held pitch.
  const lowest = (pc: number) => sorted.find((m) => mod(m, 12) === pc) ?? 0
  return { name: best.name, extra: [...best.extra].sort((a, b) => lowest(a) - lowest(b)).map((pc) => NOTE_NAMES[pc]) }
}

export const noteName = (midi: number) => NOTE_NAMES[mod(midi, 12)]
export const noteWithOctave = (midi: number) => `${noteName(midi)}${Math.floor(midi / 12) - 2}`

/** A key: its tonic as a pitch class, and its scale. */
export type Key = { tonic: number; scale: Scale }

export const keyName = (key: Key) => `${NOTE_NAMES[key.tonic]} ${key.scale.name.toLowerCase()}`

/** The 24 major and minor keys, which guessKey chooses from: C major, C minor, C♯ major and so on. */
export const MAJOR_MINOR_KEYS: Key[] = NOTE_NAMES.flatMap((_, tonic) => [
  { tonic, scale: scaleById('major') },
  { tonic, scale: scaleById('minor') },
])

/** The root and suffix of the chord nameHeld finds, such as { rootPc: 9, suffix: 'm7' }, or null. */
export function chordOf(held: number[]): { rootPc: number; suffix: string } | null {
  const parts = /^([A-G]♯?)(.*?)(\/[A-G]♯?)?$/.exec(nameHeld(held))
  if (!parts) return null
  const rootPc = NOTE_NAMES.indexOf(parts[1] as (typeof NOTE_NAMES)[number])
  return rootPc < 0 ? null : { rootPc, suffix: parts[2] ?? '' }
}

/**
 * Guesses the major or minor key of a run of chords, oldest first, or null with none. Each key scores the
 * chords' notes that fit its scale, less twice those that don't, with recent chords counting most. A minor key
 * also accepts its raised 7th, the leading tone that its V chord uses. A relative major and minor share their
 * notes, so the tonic chord decides between them: each chord on a key's tonic, with the key's quality, adds
 * to its score, and the first chord adds more, because music often starts at home.
 */
export function guessKey(chords: number[][]): Key | null {
  const named = chords.filter((c) => c.length > 0)
  if (named.length === 0) return null
  let best: { key: Key; score: number } | null = null
  for (const key of MAJOR_MINOR_KEYS) {
    const minor = key.scale.id === 'minor'
    const fits = new Set(key.scale.intervals.map((i) => mod(key.tonic + i, 12)))
    if (minor) fits.add(mod(key.tonic + 11, 12))
    let score = 0
    for (const [index, chord] of named.entries()) {
      const weight = 0.75 ** (named.length - 1 - index)
      const pcs = new Set(chord.map((m) => mod(m, 12)))
      const inKey = [...pcs].filter((p) => fits.has(p)).length
      score += (weight * (inKey - 2 * (pcs.size - inKey))) / pcs.size
      const found = chordOf(chord)
      const minorChord = !!found && found.suffix.startsWith('m') && !found.suffix.startsWith('maj')
      const stable = !!found && !/^(dim|aug|sus|7♭5)/.test(found.suffix)
      if (found?.rootPc === key.tonic && stable && minorChord === minor) {
        score += (index === 0 ? 0.6 : 0.3) * (index === 0 ? 1 : weight)
      }
    }
    if (!best || score > best.score) best = { key, score }
  }
  return best?.key ?? null
}

// Where chords in a key tend to go next, by scale degree (0 is the tonic), most likely first: common moves in
// pop, folk and film music rather than strict rules.
const NEXT_IN_MAJOR = [[3, 4, 5], [4, 0, 5], [5, 3, 1], [4, 0, 1], [0, 5, 3], [3, 1, 4], [0, 2, 5]]
const NEXT_IN_MINOR = [[5, 6, 3], [4, 0, 6], [5, 3, 6], [0, 6, 4], [0, 5, 3], [6, 2, 3], [0, 2, 5]]

export type Suggestion = { name: string; numeral: string; notes: number[] }

// Numerals by semitones above the tonic, for scales without seven notes, where the degrees aren't the usual ones.
const CHROMATIC_NUMERALS = ['I', '♭II', 'II', '♭III', 'III', 'IV', '♯IV', 'V', '♭VI', 'VI', '♭VII', 'VII']
// Root moves, by semitones up, in order of how strongly they lead on: up a 4th, up a step, down a 3rd, up a
// 5th, down a step, up a 3rd, then the rest.
const ROOT_MOVES = [5, 2, 9, 7, 10, 3, 4, 8, 1, 11, 6]

type InKey = { rootPc: number; numeral: string; intervals: number[] }

// Triads to look for on each degree of scales without seven notes, most wanted first: major, minor, sus4,
// sus2, diminished, augmented.
const TRIADS = [[0, 4, 7], [0, 3, 7], [0, 5, 7], [0, 2, 7], [0, 3, 6], [0, 4, 8]]

// The chords in a key: stacked thirds on each degree of a seven-note scale, named as diatonicChords names them,
// or for other scales, the first triad on each degree whose notes are all in the scale.
function chordsInKey(key: Key, sevenths: boolean): (InKey | null)[] {
  const iv = key.scale.intervals
  if (iv.length === 7) {
    const chords = diatonicChords(key.tonic, key.scale, sevenths)
    return iv.map((_, d) => {
      const chord = chords.find((c) => c.degree === d)
      return chord ? { rootPc: chord.rootPc, numeral: chord.numeral, intervals: chord.type.tones.map((t) => t.interval) } : null
    })
  }
  return iv.map((_, d) => {
    const intervals = TRIADS.find((triad) => triad.every((i) => iv.includes(mod(iv[d] + i, 12))))
    if (!intervals) return null
    const numeral = CHROMATIC_NUMERALS[iv[d]]
    const minorChord = intervals[1] === 3
    const mark = intervals[2] === 6 ? '°' : intervals[2] === 8 ? '+' : ''
    return { rootPc: mod(key.tonic + iv[d], 12), numeral: (minorChord ? numeral.toLowerCase() : numeral) + mark, intervals }
  })
}

/**
 * Up to three chords that could follow `current` (MIDI notes) in `key`, most likely first. In a seven-note
 * scale they are triads, or 7th chords when `current` has four or more notes, and follow the common moves from
 * each degree; a chord outside the key gets the moves from the tonic. In other scales, such as pentatonics or
 * whole tone, they are the scale's own chords, by how strongly their root moves on from the current one. Each
 * is voiced in root position, with its root as close as it gets to the current bass, so a drone glides as
 * little as it can.
 */
export function suggestNext(current: number[], key: Key): Suggestion[] {
  if (current.length === 0) return []
  const sorted = [...current].sort((a, b) => a - b)
  const bass = sorted[0] ?? 60
  const pcs = new Set(sorted.map((m) => mod(m, 12)))
  const chords = chordsInKey(key, pcs.size >= 4)
  const found = chordOf(sorted)
  const degree = found ? chords.findIndex((c) => c?.rootPc === found.rootPc) : -1
  const from = found?.rootPc ?? mod(bass, 12)
  const byMove = chords
    .map((_, d) => d)
    .filter((d) => chords[d] && d !== degree)
    .sort((a, b) => ROOT_MOVES.indexOf(mod((chords[a]?.rootPc ?? 0) - from, 12)) - ROOT_MOVES.indexOf(mod((chords[b]?.rootPc ?? 0) - from, 12)))
  let order = byMove
  if (key.scale.intervals.length === 7) {
    const table = key.scale.intervals[2] === 3 ? NEXT_IN_MINOR : NEXT_IN_MAJOR
    const common = (table[degree < 0 ? 0 : degree] ?? []).filter((d) => d !== degree && chords[d])
    order = [...common, ...byMove.filter((d) => !common.includes(d))]
  }
  return order.slice(0, 3).flatMap((d) => {
    const chord = chords[d]
    if (!chord) return []
    // The root nearest the bass, ties going down, then the other tones stacked above it.
    const up = mod(chord.rootPc - bass, 12)
    const root = up <= 6 ? bass + up : bass + up - 12
    const notes = chord.intervals.map((i) => root + i).filter((m) => m >= 0 && m < 128)
    return [{ name: nameHeld(notes), numeral: chord.numeral, notes }]
  })
}
