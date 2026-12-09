import { useEffect, useRef, useState } from 'preact/hooks'
import { loop, piano, sequence, type Step, type Track } from './audio'

/** Starts loading the piano's samples once a figure is on screen; later calls do nothing. */
const useSamples = () => useEffect(() => piano.load(), [])

/** Plays notes once, together or strummed. Every figure on the page shares one piano. */
export function useAudio() {
  useSamples()
  return { play: (notes: number[], strum?: boolean) => piano.play(notes, strum) }
}

/**
 * A sequence a figure can start and stop, and which step is sounding now. Only one figure plays at a
 * time; starting another stops this one.
 */
export function usePlayer() {
  useSamples()
  const [current, setCurrent] = useState<number | null>(null)
  const cancel = useRef<(() => void) | null>(null)
  useEffect(() => () => cancel.current?.(), [])
  return {
    current,
    playing: current !== null,
    start: (steps: Step[], opts: { bpm: number; click?: number }) => {
      cancel.current = sequence(steps, { bpm: opts.bpm, click: opts.click, onStep: setCurrent })
    },
    /** Plays a step grid as drums, looping; see `loop`. */
    loop: (tracks: Track[], opts: { bpm: number; perBeat: number; passes: number }) => {
      cancel.current = loop(tracks, { ...opts, onStep: setCurrent })
    },
    stop: () => cancel.current?.(),
    play: (notes: number[], strum?: boolean) => piano.play(notes, strum),
  }
}

/**
 * Which part of a figure is held down, by a pointer or by Enter or Space, so it can light up while it
 * plays. CSS `:active` can't do this: the figures cancel the pointer's default action, and touch screens
 * apply `:active` unreliably.
 */
export function usePressed<K>() {
  const [down, setDown] = useState<K | null>(null)
  const current = useRef<K | null>(null)
  const pressedAt = useRef(0)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  // Each part releases only itself: clicking a second part moves focus off the first, and the first's blur
  // mustn't clear the press that just started. A quick click would light a part for a frame or two, too
  // short to see, so it stays lit at least MIN_PRESS.
  const release = (part: K) => {
    if (current.current !== part) return
    const clear = () => {
      current.current = null
      setDown(null)
    }
    window.clearTimeout(timer.current)
    const left = MIN_PRESS - (performance.now() - pressedAt.current)
    if (left > 0) timer.current = window.setTimeout(clear, left)
    else clear()
  }
  return {
    down,
    /** Event handlers for one part: it's down from press to release (and at least MIN_PRESS), or until the pointer leaves it. */
    handlers: (part: K) => ({
      onPointerUp: () => release(part),
      onPointerLeave: () => release(part),
      onPointerCancel: () => release(part),
      onKeyUp: () => release(part),
      onBlur: () => release(part),
      press: () => {
        window.clearTimeout(timer.current)
        pressedAt.current = performance.now()
        current.current = part
        setDown(part)
      },
    }),
  }
}

/** The shortest time a pressed part stays lit, in ms. */
const MIN_PRESS = 220
