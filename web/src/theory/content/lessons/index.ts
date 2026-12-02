import { borrowedChords } from './borrowed-chords'
import { cadences } from './cadences'
import { chordsInAKey } from './chords-in-a-key'
import { counterpoint } from './counterpoint'
import { extendedChords } from './extended-chords'
import { intervals } from './intervals'
import { inversions } from './inversions'
import { keySignatures } from './key-signatures'
import { keyboard } from './keyboard'
import { majorScale } from './major-scale'
import { melody } from './melody'
import { meter } from './meter'
import { minorScales } from './minor-scales'
import { modes } from './modes'
import { modulation } from './modulation'
import { pentatonic } from './pentatonic'
import { progressions } from './progressions'
import { reharmonization } from './reharmonization'
import { rhythm } from './rhythm'
import { secondaryDominants } from './secondary-dominants'
import { seventhChords } from './seventh-chords'
import { songForm } from './song-form'
import { staff } from './staff'
import { steps } from './steps'
import { syncopation } from './syncopation'
import { triads } from './triads'
import type { Lessons } from '~/theory/content/lesson'

/** Every chapter's lessons, by chapter id. */
export const LESSONS: Record<string, Lessons> = {
  'borrowed-chords': borrowedChords,
  'cadences': cadences,
  'chords-in-a-key': chordsInAKey,
  'counterpoint': counterpoint,
  'extended-chords': extendedChords,
  'intervals': intervals,
  'inversions': inversions,
  'key-signatures': keySignatures,
  'keyboard': keyboard,
  'major-scale': majorScale,
  'melody': melody,
  'meter': meter,
  'minor-scales': minorScales,
  'modes': modes,
  'modulation': modulation,
  'pentatonic': pentatonic,
  'progressions': progressions,
  'reharmonization': reharmonization,
  'rhythm': rhythm,
  'secondary-dominants': secondaryDominants,
  'seventh-chords': seventhChords,
  'song-form': songForm,
  'staff': staff,
  'steps': steps,
  'syncopation': syncopation,
  'triads': triads,
}
