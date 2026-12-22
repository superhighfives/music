import { describe, expect, it, vi } from 'vitest'
import { SCALES } from '~music'
import { createLiveKey, matchScale } from './live-key'
import { createKeyReader } from './live-key-reader'

// D minor: root 2, intervals 0 2 3 5 | 7 8 10.
const D_MINOR = [[0xb0, 20, 2], [0xb0, 21, 0b101101], [0xb0, 22, 0b010110]]

describe('Live Key', () => {
  it('reads a key on any channel, and ignores other messages in between', () => {
    const read = createKeyReader()
    const [root, low, high] = D_MINOR.map(([, cc, v]) => [0xb5, cc, v])
    expect([root, [0x90, 60, 100], low, [0xb5, 64, 127]].map((m) => read(m))).toEqual([null, null, null, null])
    expect(read(high)).toEqual({ root: 2, intervals: [0, 2, 3, 5, 7, 8, 10] })
  })

  it('ignores part of a key and values that no key has', () => {
    const read = createKeyReader()
    expect(D_MINOR.slice(1).map((m) => read(m))).toEqual([null, null])
    expect([[0xb0, 20, 64], ...D_MINOR.slice(1)].map((m) => read(m))).toEqual([null, null, null])
  })

  it('matches every scale by its intervals, and the closest for one the page lacks', () => {
    for (const s of SCALES) expect(matchScale(s.intervals)).toEqual({ scale: s, exact: true })
    const { scale, exact } = matchScale([0, 2, 4, 5, 7, 9, 10, 11])
    expect(scale.id).toBe('major')
    expect(exact).toBe(false)
  })

  it("reports a key once however often it repeats, and never listens to Move's ports", async () => {
    const input = (name: string) => ({ name, onmidimessage: null as ((e: MIDIMessageEvent) => void) | null })
    const inputs = [input('Ableton Move Live Port'), input('Network Session 1')]
    const live = createLiveKey(async () => ({ inputs: { values: () => inputs }, onstatechange: null }))
    const roots: number[] = []
    live.listen((k) => roots.push(k.root))
    await live.open()
    expect(inputs[0].onmidimessage).toBeNull()
    const play = (messages: number[][]) => messages.forEach((m) => inputs[1].onmidimessage?.({ data: new Uint8Array(m) } as MIDIMessageEvent))
    play([...D_MINOR, ...D_MINOR])
    expect(roots).toEqual([2])
  })

  it('asks once for calls close together, and tries again after a failure', async () => {
    const input = { name: 'Network Session 1', onmidimessage: null }
    const request = vi.fn(async () => ({ inputs: { values: () => [input] }, onstatechange: null }))
    request.mockRejectedValueOnce(new Error('denied'))
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const live = createLiveKey(request)
    await Promise.all([live.open(), live.open()])
    expect(request).toHaveBeenCalledTimes(1)
    expect(warn).toHaveBeenCalledTimes(1)
    warn.mockRestore()
    await Promise.all([live.open(), live.open()])
    await live.open()
    expect(request).toHaveBeenCalledTimes(2)
    expect(input.onmidimessage).not.toBeNull()
  })
})
