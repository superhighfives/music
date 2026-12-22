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
  async function open() {
    if (access) return
    try {
      access = await request()
    } catch {
      return
    }
    access.onstatechange = refresh
    refresh()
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
  return { open, choose, noteOn, noteOff, setSustain, release, listen, ready: () => port !== null }
}
