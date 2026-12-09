import { createPiano } from '~/chords/lib/piano'
import { hit, type Sound } from './drums'

/** One step of a sequence: notes sounding together (none for a rest) for some beats. */
export type Step = { notes: number[]; beats: number }

/**
 * One piano for the whole book, so every figure shares one audio context (browsers limit how many a
 * page may open). It's chords' sampled piano; the client entry loads its samples when the book opens.
 */
export const piano = createPiano()

/** What's playing now: its pending timers, anything else to cancel, and who to tell when it stops. */
type Run = { timers: number[]; halt?: () => void; onStep: (i: number | null) => void }
let active: Run | null = null

function end() {
  if (!active) return
  const { timers, halt, onStep } = active
  active = null
  timers.forEach(clearTimeout)
  halt?.()
  onStep(null)
}

/**
 * Plays steps in time and reports the one sounding, then null once finished or stopped. Starting a
 * sequence stops any other, so only one figure plays at a time. `click` adds a metronome on each beat,
 * accented every `click` beats. Returns a cancel that does nothing once another sequence has started.
 */
export function sequence(steps: Step[], opts: { bpm: number; click?: number | undefined; onStep: (i: number | null) => void }): () => void {
  end()
  const beat = 60_000 / opts.bpm
  if (opts.click) {
    // The clicks run on the audio clock, so they stay steady even if a timer is late.
    const { now } = piano.clock()
    const total = steps.reduce((n, s) => n + s.beats, 0)
    for (let b = 0; b < Math.ceil(total); b++) piano.click(now + 0.05 + (b * beat) / 1000, b % opts.click === 0)
  }
  const run: Run = { timers: [], onStep: opts.onStep }
  active = run
  let at = 50
  steps.forEach((s, i) => {
    const length = s.beats * beat
    run.timers.push(
      window.setTimeout(() => {
        opts.onStep(i)
        s.notes.forEach((m) => piano.noteOn(`seq-${i}-${m}`, m, 0.65))
      }, at),
      window.setTimeout(() => s.notes.forEach((m) => piano.noteOff(`seq-${i}-${m}`)), at + length * 0.92),
    )
    at += length
  })
  run.timers.push(window.setTimeout(end, at))
  return () => {
    if (active === run) end()
  }
}

/** A row of a drum loop: its sound, its hits ("x" a hit, "o" a softer one, "." none), and whether it's muted now. */
export type Track = { sound: Sound; hits: string; muted: () => boolean }

/** How far ahead, in seconds, hits are put on the audio clock, and how often, in ms, to look. */
const AHEAD = 0.12
const LOOK = 25

/**
 * Plays a step grid as drums, round and round, `passes` times, and reports the step sounding, then null
 * once finished or stopped. Hits go on the audio clock a little ahead of time, so they stay in time even
 * when the page is busy; a row's mute is read as each hit is scheduled, so muting takes effect at once.
 * Like `sequence`, it stops anything else playing. Returns a cancel.
 */
export function loop(tracks: Track[], opts: { bpm: number; perBeat: number; passes: number; onStep: (i: number | null) => void }): () => void {
  end()
  const { ac, out } = piano.context()
  const steps = Math.max(1, ...tracks.map((t) => t.hits.length))
  const step = 60 / opts.bpm / opts.perBeat
  const total = steps * opts.passes
  const start = ac.currentTime + 0.06
  let next = 0
  const run: Run = { timers: [], onStep: opts.onStep }
  const schedule = () => {
    while (next < total && start + next * step < ac.currentTime + AHEAD) {
      const at = start + next * step
      const i = next % steps
      for (const t of tracks) {
        const h = t.hits[i]
        if (h && h !== '.' && !t.muted()) hit(ac, out, t.sound, at, h === 'o' ? 0.45 : 1)
      }
      run.timers.push(window.setTimeout(() => opts.onStep(i), Math.max(0, (at - ac.currentTime) * 1000)))
      next++
    }
    if (next >= total) {
      window.clearInterval(timer)
      run.timers.push(window.setTimeout(end, Math.max(0, (start + total * step - ac.currentTime) * 1000)))
    }
  }
  const timer = window.setInterval(schedule, LOOK)
  run.halt = () => window.clearInterval(timer)
  active = run
  schedule()
  return () => {
    if (active === run) end()
  }
}
