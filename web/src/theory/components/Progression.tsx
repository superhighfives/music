import type { ComponentChildren as ReactNode } from 'preact'
import { usePlayer } from '~/theory/lib/hooks'
import { type Clef, midiOf, parseNote } from '~/theory/lib/theory'
import { Staff, type StaffItem } from './Staff'
import { PlayButton } from './ui'

interface Props {
  /** One chord per column, as "C4+E4+G4". A single note plays as a melody note; "|" is a barline. */
  chords: string[]
  /** Written under each chord, such as its Roman numeral or name. Barlines take none. */
  names?: string[]
  /** Beats each chord lasts, one for all or one per chord. */
  beats?: number | number[]
  bpm?: number
  clef?: Clef | 'grand'
  keySig?: number
  time?: [number, number]
  /** Play each chord's notes one by one, low to high, before the next. */
  arpeggio?: boolean
  caption?: ReactNode
  label: string
}

/** A row of chords on the staff. Play them in time, each one lighting as it sounds, or click one to hear it alone. */
export function Progression({ chords, names, beats = 2, bpm = 80, clef = 'treble', keySig = 0, time, arpeggio, caption, label }: Props) {
  const player = usePlayer()
  const columns = chords.map((c) => (c === '|' ? null : c.split('+')))
  // The player counts chords, not columns, so map its step back to the column that sounds.
  const chordColumns = columns.flatMap((c, i) => (c ? [i] : []))
  const beatsOf = (n: number) => (Array.isArray(beats) ? (beats[n] ?? 2) : beats)
  const steps = chordColumns.flatMap((col, n) => {
    const midis = (columns[col] ?? []).map((s) => midiOf(parseNote(s)))
    if (!arpeggio || midis.length < 2) return [{ notes: midis, beats: beatsOf(n), col }]
    const each = beatsOf(n) / (midis.length + 1)
    return [...[...midis].sort((a, b) => a - b).map((m) => ({ notes: [m], beats: each, col })), { notes: midis, beats: each, col }]
  })
  let nameIndex = 0
  const items: StaffItem[] = columns.map((c, i) =>
    c
      ? { notes: c, label: names?.[nameIndex++], tone: player.current !== null && steps[player.current]?.col === i ? ('lit' as const) : undefined }
      : { bar: true as const },
  )
  return (
    <div className="progression">
      <div className="figbar">
        <PlayButton
          playing={player.playing}
          onClick={() => (player.playing ? player.stop() : player.start(steps.map(({ notes, beats }) => ({ notes, beats })), { bpm }))}
        />
        <span className="lab">{bpm} bpm</span>
      </div>
      <Staff clef={clef} keySig={keySig} time={time} items={items} label={label} caption={caption} />
    </div>
  )
}
