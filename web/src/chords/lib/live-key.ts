import { SCALES, type Scale } from '~music'
import { createKeyReader, type LiveKey } from './live-key-reader'

/** The page's scale with these intervals. When there is none, the one with the fewest notes different, and `exact` is false. */
export function matchScale(intervals: readonly number[]): { scale: Scale; exact: boolean } {
  const difference = (s: Scale) =>
    s.intervals.filter((i) => !intervals.includes(i)).length + intervals.filter((i) => !s.intervals.includes(i)).length
  const scale = SCALES.reduce((best, s) => (difference(s) < difference(best) ? s : best))
  return { scale, exact: difference(scale) === 0 }
}

type Input = Pick<MIDIInput, 'name'> & { onmidimessage: ((e: MIDIMessageEvent) => void) | null }
type Access = { readonly inputs: { values(): Iterable<Input> }; onstatechange: ((e: MIDIConnectionEvent) => void) | null }

/**
 * Listens for the Live Key device on every MIDI input but Move's, so there is no input to pick. It reports a key
 * only when it changes, because the device repeats it.
 */
export function createLiveKey(request: () => Promise<Access> = () => navigator.requestMIDIAccess()) {
  let access: Access | null = null
  let opening: Promise<void> | null = null
  let last: string | null = null
  const bound = new WeakSet<Input>()
  const listeners = new Set<(key: LiveKey) => void>()

  function bind() {
    for (const input of access?.inputs.values() ?? []) {
      if (bound.has(input) || input.name?.startsWith('Ableton Move')) continue
      bound.add(input)
      const read = createKeyReader()
      input.onmidimessage = (e) => {
        const key = e.data && read(e.data)
        if (!key || JSON.stringify(key) === last) return
        last = JSON.stringify(key)
        listeners.forEach((l) => l(key))
      }
    }
  }

  /** Call it once MIDI is allowed, so it never asks by itself. */
  function open() {
    // One request, however often this is called while it waits. After a failure, the next call tries again.
    opening ??= request().then(
      (a) => {
        access = a
        a.onstatechange = bind
        bind()
      },
      (e) => {
        console.warn("Couldn't listen for the Live Key device.", e)
        opening = null
      },
    )
    return opening
  }

  function listen(listener: (key: LiveKey) => void) {
    listeners.add(listener)
    return () => void listeners.delete(listener)
  }

  return { open, listen }
}
