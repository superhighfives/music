import { describe, expect, it, vi } from 'vitest'
import { createMidiOut } from './midi-out'

function fakePort(name: string) {
  const sent: number[][] = []
  return { name, state: 'connected' as MIDIPortDeviceState, sent, send: (data: Iterable<number>) => void sent.push([...data]) }
}

async function setup(...names: string[]) {
  const ports = names.map(fakePort)
  const access = { outputs: { values: () => ports }, onstatechange: null as ((e: MIDIConnectionEvent) => void) | null }
  const out = createMidiOut(async () => access)
  const lists: string[][] = []
  out.listen((n) => lists.push(n))
  await out.open()
  return { out, ports, lists, changed: () => access.onstatechange?.({} as MIDIConnectionEvent) }
}

describe('MIDI output', () => {
  it("lists outputs without Move's own ports, and sends nothing until one is chosen", async () => {
    const { out, ports, lists } = await setup('Ableton Move Live Port', 'IAC Driver Bus 1')
    expect(lists).toEqual([['IAC Driver Bus 1']])
    expect(out.ready()).toBe(false)
    out.choose('Ableton Move Live Port')
    expect(out.ready()).toBe(false)
    out.noteOn('a', 60, 1)
    expect(ports.flatMap((p) => p.sent)).toEqual([])
  })

  it('sends note-ons with velocity, never 0, and note-offs', async () => {
    const { out, ports } = await setup('IAC')
    out.choose('IAC')
    out.noteOn('a', 60, 1)
    out.noteOff('a')
    out.noteOn('b', 62, 0)
    expect(ports[0].sent).toEqual([[0x90, 60, 127], [0x80, 60, 0], [0x90, 62, 1]])
  })

  it('keeps a note on until every pad that holds it is let go', async () => {
    const { out, ports } = await setup('IAC')
    out.choose('IAC')
    out.noteOn('a', 60, 1)
    out.noteOn('b', 60, 1)
    ports[0].sent.length = 0
    out.noteOff('a')
    expect(ports[0].sent).toEqual([])
    out.noteOff('b')
    expect(ports[0].sent).toEqual([[0x80, 60, 0]])
  })

  it('lets go of notes and the pedal on the old port when the port changes', async () => {
    const { out, ports } = await setup('IAC', 'Network')
    out.choose('IAC')
    out.setSustain(true)
    out.noteOn('a', 60, 1)
    ports[0].sent.length = 0
    out.choose('Network')
    expect(ports[0].sent).toEqual([[0x80, 60, 0], [0xb0, 64, 0]])
    expect(ports[1].sent).toEqual([[0xb0, 64, 127]])
  })

  it('plays a chord again before the first one ends, and keeps the second for its full time', async () => {
    const { out, ports } = await setup('IAC')
    out.choose('IAC')
    vi.useFakeTimers()
    try {
      out.play([64, 60], true)
      vi.advanceTimersByTime(1000)
      expect(ports[0].sent).toEqual([[0x90, 60, 83], [0x90, 64, 83]])
      out.play([64, 60], true)
      vi.advanceTimersByTime(100)
      ports[0].sent.length = 0
      // The first play's notes end at 1400 and 1435 ms, while the second play still holds them.
      vi.advanceTimersByTime(1200)
      expect(ports[0].sent).toEqual([])
      vi.advanceTimersByTime(200)
      expect(ports[0].sent).toEqual([[0x80, 60, 0], [0x80, 64, 0]])
    } finally {
      vi.useRealTimers()
    }
  })

  it('asks once for calls close together, and tries again after a failure', async () => {
    const access = { outputs: { values: () => [fakePort('IAC')] }, onstatechange: null }
    const request = vi.fn(async () => access)
    request.mockRejectedValueOnce(new Error('denied'))
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const out = createMidiOut(request)
    await Promise.all([out.open(), out.open()])
    expect(request).toHaveBeenCalledTimes(1)
    expect(warn).toHaveBeenCalledTimes(1)
    warn.mockRestore()
    out.choose('IAC')
    await Promise.all([out.open(), out.open()])
    await out.open()
    expect(request).toHaveBeenCalledTimes(2)
    expect(out.ready()).toBe(true)
  })

  it('stops when the port goes away, and uses it again when it comes back', async () => {
    const { out, ports, changed, lists } = await setup('Network')
    out.choose('Network')
    ports[0].state = 'disconnected'
    changed()
    expect(out.ready()).toBe(false)
    ports[0].state = 'connected'
    changed()
    expect(out.ready()).toBe(true)
    expect(lists).toEqual([['Network'], [], ['Network']])
  })
})
