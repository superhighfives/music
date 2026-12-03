// Names the chord held on the track's MIDI input, like the Playing row on the Chords page.
// chord-name.maxpat runs this in a [v8] object, and the built device in a [v8.codebox].
// Inlet: "pitch velocity" lists from [midiparse]. A velocity of 0 is a note-off.
// Outlet 0: the chord name, for a [comment]. Outlet 1: the held notes, for a [comment].

inlets = 1
outlets = 2

const NOTE_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B']

// A copy of NAMED_CHORDS in web/src/chords/lib/music.ts. Keep the two lists the same: test.mjs compares them.
// [suffix, intervals, optional intervals]
const NAMED_CHORDS = [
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

const mod = (n, m) => ((n % m) + m) % m

/** The same as nameHeld in music.ts: a chord such as "Am7/E", an interval for two notes, or "". */
function chordName(held) {
  if (held.length === 0) return ''
  const bass = mod(Math.min(...held), 12)
  const pcs = new Set(held.map((m) => mod(m, 12)))
  if (pcs.size === 2) {
    const [a, b] = [...pcs]
    const interval = mod((a === bass ? b : a) - bass, 12)
    return interval === 7 ? `${NOTE_NAMES[bass]}5` : INTERVAL_NAMES[interval]
  }
  let best = null
  for (const root of pcs) {
    NAMED_CHORDS.forEach(([suffix, intervals, optional = []], index) => {
      const tones = intervals.map((i) => mod(root + i, 12))
      const required = intervals.filter((i) => !optional.includes(i)).map((i) => mod(root + i, 12))
      if (![...pcs].every((p) => tones.includes(p)) || !required.every((p) => pcs.has(p))) return
      const score = (root === bass ? 0 : 2000) + (tones.every((p) => pcs.has(p)) ? 0 : 1000) + index
      if (!best || score < best.score) best = { score, name: NOTE_NAMES[root] + suffix + (root === bass ? '' : `/${NOTE_NAMES[bass]}`) }
    })
  }
  return best ? best.name : ''
}

/** The same as closestChord in music.ts: when chordName finds nothing, the closest chord and the notes left over. */
function closestChord(held) {
  if (held.length === 0) return null
  const sorted = [...held].sort((a, b) => a - b)
  const bass = mod(sorted[0], 12)
  const pcs = new Set(sorted.map((m) => mod(m, 12)))
  let best = null
  for (const root of pcs) {
    NAMED_CHORDS.forEach(([suffix, intervals, optional = []], index) => {
      const tones = intervals.map((i) => mod(root + i, 12))
      const required = intervals.filter((i) => !optional.includes(i)).map((i) => mod(root + i, 12))
      if (!required.every((p) => pcs.has(p))) return
      const extra = [...pcs].filter((p) => !tones.includes(p))
      if (pcs.size - extra.length < extra.length + 2 || extra.length > 2) return
      const score = extra.length * 10000 + (root === bass ? 0 : 2000) + (tones.every((p) => pcs.has(p)) ? 0 : 1000) + index
      if (best && score >= best.score) return
      const slash = root === bass || extra.includes(bass) ? '' : `/${NOTE_NAMES[bass]}`
      best = { score, name: NOTE_NAMES[root] + suffix + slash, extra }
    })
  }
  if (!best) return null
  const lowest = (pc) => sorted.find((m) => mod(m, 12) === pc)
  return { name: best.name, extra: [...best.extra].sort((a, b) => lowest(a) - lowest(b)).map((pc) => NOTE_NAMES[pc]) }
}

const held = new Set()

// The Chords page's colors (dark theme), as Max RGBA: text, and the muted gray for "Hold pads".
const INK = [0.927, 0.921, 0.907, 1]
const MUTED = [0.536, 0.55, 0.574, 1]

/** The held notes, lowest first, then their name when there is one. Nothing moves when a name appears. */
function show() {
  const notes = [...held].sort((a, b) => a - b)
  const names = [...new Set(notes.map((m) => NOTE_NAMES[m % 12]))].join(' · ')
  outlet(1, 'textcolor', ...(notes.length ? INK : MUTED))
  outlet(1, 'set', names || 'Hold pads')
  // When no chord fits, the closest one and the notes left over, such as "C7♭9♯9 + B".
  const closest = chordName(notes) ? null : closestChord(notes)
  const name = closest ? `${closest.name} + ${closest.extra.join(', ')}` : chordName(notes)
  // "set" with no text empties the comment.
  outlet(0, name ? ['set', name] : ['set'])
}

function list(pitch, velocity) {
  if (velocity > 0) held.add(pitch)
  else held.delete(pitch)
  show()
}

/** Forgets every held note, for when a note-off was lost. */
function clear() {
  held.clear()
  show()
}

function loadbang() {
  show()
}

// Lets test.mjs load this file in Node. Max does not define `module`.
if (typeof module !== 'undefined') module.exports = { chordName, closestChord }
