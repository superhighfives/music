import { Effect } from 'effect'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { PlayNotes, SetSustain, StartNote, StopNote, midiOut, piano } from './effects'

/** Watches both sounds, with the MIDI output connected or not. */
function watch(ready: boolean) {
  vi.spyOn(midiOut, 'ready').mockReturnValue(ready)
  const spy = (sound: typeof piano | typeof midiOut) => ({
    play: vi.spyOn(sound, 'play').mockImplementation(() => {}),
    noteOn: vi.spyOn(sound, 'noteOn').mockImplementation(() => {}),
    noteOff: vi.spyOn(sound, 'noteOff').mockImplementation(() => {}),
    setSustain: vi.spyOn(sound, 'setSustain').mockImplementation(() => {}),
  })
  return { midi: spy(midiOut), keys: spy(piano) }
}

const run = (command: { readonly effect: Effect.Effect<unknown, never, never> }) => Effect.runSync(command.effect)

afterEach(() => vi.restoreAllMocks())

describe('Where notes go', () => {
  it.each([true, false])('sends notes to one place only, with the MIDI output connected: %s', (ready) => {
    const { midi, keys } = watch(ready)
    const [used, unused] = ready ? [midi, keys] : [keys, midi]
    run(StartNote.make({ id: 'pad-0-0', midi: 60, velocity: 0.5 }))
    run(PlayNotes.make({ notes: [60, 64], strum: true }))
    expect(used.noteOn).toHaveBeenCalledWith('pad-0-0', 60, 0.5)
    expect(used.play).toHaveBeenCalledWith([60, 64], true)
    expect(unused.noteOn).not.toHaveBeenCalled()
    expect(unused.play).not.toHaveBeenCalled()
  })

  it('lets go and sustains in both, because the output can change while a pad is held', () => {
    const { midi, keys } = watch(true)
    run(StopNote.make({ id: 'pad-0-0' }))
    run(SetSustain.make({ on: true }))
    for (const sound of [midi, keys]) {
      expect(sound.noteOff).toHaveBeenCalledWith('pad-0-0')
      expect(sound.setSustain).toHaveBeenCalledWith(true)
    }
  })
})
