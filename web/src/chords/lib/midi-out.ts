/*
 * Sends the notes you play to another app over Web MIDI, such as Live through macOS's IAC Driver or a
 * network session. All messages use MIDI channel 1.
 */

const NOTE_OFF = 0x80
const NOTE_ON = 0x90
const CONTROL = 0xb0
const SUSTAIN_CC = 64

/** Move's own ports are left out: a note sent to its Live port sets a pad's color instead of playing. */
const isMove = (name: string) => name.startsWith('Ableton Move')

type Output = Pick<MIDIOutput, 'name' | 'state' | 'send'>
type Access = { readonly outputs: { values(): Iterable<Output> }; onstatechange: ((e: MIDIConnectionEvent) => void) | null }

/**
 * One MIDI output for the page. Notes are keyed by an id, such as a pad, as on the piano. The chosen port is
 * kept by name, so it is used again when it comes back, for example when a network session reconnects.
 */
export function createMidiOut(request: () => Promise<Access> = () => navigator.requestMIDIAccess()) {
  let access: Access | null = null
  let opening: Promise<void> | null = null
  let plays = 0
  let chosen: string | null = null
  let port: Output | null = null
  let sustain = false
  let names: string[] = []
  const held = new Map<string, number>()
  const listeners = new Set<(names: string[]) => void>()

  const isHeld = (midi: number) => [...held.values()].includes(midi)

  /** Lets go of everything on the current port, so changing port or closing the page never leaves a note stuck. */
  function release() {
    for (const midi of new Set(held.values())) port?.send([NOTE_OFF, midi, 0])
    held.clear()
    if (sustain) port?.send([CONTROL, SUSTAIN_CC, 0])
  }

  function refresh() {
    const outputs = [...(access?.outputs.values() ?? [])].filter((o) => o.state === 'connected' && o.name && !isMove(o.name))
    const found = outputs.find((o) => o.name === chosen) ?? null
    if (found !== port) {
      // A port that is gone can't take the note-offs.
      if (port?.state === 'connected') release()
      held.clear()
      port = found
      if (sustain) port?.send([CONTROL, SUSTAIN_CC, 127])
    }
    const now = [...new Set(outputs.map((o) => o.name ?? ''))]
    if (now.join('\n') === names.join('\n')) return
    names = now
    listeners.forEach((l) => l(names))
  }

  /** Lists the outputs. Call it once MIDI is allowed, so it never asks by itself. */
  function open() {
    // One request, however often this is called while it waits. After a failure, the next call tries again.
    opening ??= request().then(
      (a) => {
        access = a
        a.onstatechange = refresh
        refresh()
      },
      (e) => {
        console.warn("Couldn't list the MIDI outputs, so notes play on the page's piano.", e)
        opening = null
      },
    )
    return opening
  }

  function choose(name: string | null) {
    chosen = name
    refresh()
  }

  function noteOn(id: string, midi: number, velocity = 0.7) {
    noteOff(id)
    // Two pads can hold the same note. End it first, so the second press sounds.
    if (isHeld(midi)) port?.send([NOTE_OFF, midi, 0])
    held.set(id, midi)
    // A note-on with velocity 0 means note-off.
    port?.send([NOTE_ON, midi, Math.min(127, Math.max(1, Math.round(velocity * 127)))])
  }

  function noteOff(id: string) {
    const midi = held.get(id)
    if (midi === undefined) return
    held.delete(id)
    if (!isHeld(midi)) port?.send([NOTE_OFF, midi, 0])
  }

  /**
   * Plays notes for a fixed time, as the piano's play does. Each play has its own ids, so playing a chord again
   * soon doesn't let the first play's timers end the second one's notes.
   */
  function play(notes: readonly number[], strum = false) {
    const n = ++plays
    const sorted = [...notes].sort((a, b) => a - b)
    sorted.forEach((midi, i) => {
      const at = strum ? i * 35 : 0
      setTimeout(() => noteOn(`play-${n}-${midi}`, midi, 0.65), at)
      setTimeout(() => noteOff(`play-${n}-${midi}`), at + 1400)
    })
  }

  /** Sent as the pedal, so the instrument that gets the notes sustains them. */
  function setSustain(on: boolean) {
    if (on === sustain) return
    sustain = on
    port?.send([CONTROL, SUSTAIN_CC, on ? 127 : 0])
  }

  function listen(listener: (names: string[]) => void) {
    listeners.add(listener)
    return () => void listeners.delete(listener)
  }

  /** `ready` is true while the chosen port is connected. Otherwise the page's piano plays. */
  return { open, choose, noteOn, noteOff, play, setSustain, release, listen, ready: () => port !== null }
}
