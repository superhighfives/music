import { ARTURIA } from './arturia'
import { EXTENSIONS_DB } from './extensions'
import { FABFILTER } from './fabfilter'
import { GEAR } from './gear'
import { GENERATIVE } from './generative'
import { IZOTOPE } from './izotope'
import { LIVE_INSTRUMENTS } from './live-instruments'
import { LIVE_MIDI } from './live-midi'
import { LIVE_FX_SPACE } from './live-space'
import { LIVE_FX_TONE } from './live-tone'
import { SAMPLES } from './samples'
import { SOUNDTOYS } from './soundtoys'
import { STYLES } from './styles'
import type { Entry } from './types'
import { USES } from './uses'
import { VOCAL_AND_SYNTH } from './vocal'

/** Every entry, in the order /database lists them before a search: sounds you want first, then the tools. */
export const ENTRIES: Entry[] = [
  ...USES,
  ...STYLES,
  ...SOUNDTOYS,
  ...FABFILTER,
  ...ARTURIA,
  ...LIVE_INSTRUMENTS,
  ...LIVE_FX_SPACE,
  ...LIVE_FX_TONE,
  ...LIVE_MIDI,
  ...VOCAL_AND_SYNTH,
  ...IZOTOPE,
  ...GENERATIVE,
  ...SAMPLES,
  ...GEAR,
  ...EXTENSIONS_DB,
]

export function findEntry(id: string): Entry | undefined {
  return ENTRIES.find((e) => e.id === id)
}
