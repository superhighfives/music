import { describe, expect, it } from 'vitest'
import { soundsFor } from './drums'

const rows = (...names: string[]) => names.map((name) => ({ name }))

describe('soundsFor', () => {
  it('knows a kit by name', () => {
    expect(soundsFor(rows('Kick', 'Snare', 'Clap', 'Hi-hat', 'Hi-hat, off', 'Open hat', 'Ride', 'Crash', 'Shaker', 'Bass'))).toEqual([
      'kick',
      'snare',
      'clap',
      'hat',
      'hat',
      'open-hat',
      'ride',
      'crash',
      'shaker',
      'bass',
    ])
  })

  it('counts with a tick', () => {
    expect(soundsFor(rows('Beat', 'Count', 'Click', '1 2 3 4'))).toEqual(['tick', 'tick', 'tick', 'tick'])
  })

  it('gives other rows wood blocks, high and low in turn', () => {
    expect(soundsFor(rows('Kick', 'Tresillo', 'Charleston', 'Vocal'))).toEqual(['kick', 'block', 'block-low', 'block'])
  })

  it('lets a row choose its sound', () => {
    expect(soundsFor([{ name: 'Busy', sound: 'bass' }, { name: 'Bar', sound: 'tick' }])).toEqual(['bass', 'tick'])
  })
})
