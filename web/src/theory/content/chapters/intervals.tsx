import { Staff } from '~/theory/components/Staff'
import type { Chapter } from '~/theory/content/types'

export const intervals: Chapter = {
  id: 'intervals',
  title: 'Intervals',
  summary: 'Naming the distance between any two notes, and hearing it.',
  minutes: 20,
  cards: [
    {
      id: 'number',
      kind: 'concept',
      title: 'Count the letters',
      body: [
        'An interval’s *number* comes from counting letters, including both ends. C to E is a 3rd: C, D, E. C to G is a 5th.',
        'Sharps and flats don’t change the number. C to E♭ is still a 3rd.',
      ],
    },
    {
      id: 'quality',
      kind: 'concept',
      title: 'Perfect, major and minor',
      body: [
        'Unisons, 4ths, 5ths and octaves are *perfect*. 2nds, 3rds, 6ths and 7ths are *major* or *minor*, and minor is a half step smaller.',
        'Stretch any interval by a half step and it becomes *augmented*; shrink it and it becomes *diminished*.',
      ],
    },
    {
      id: 'semitones',
      kind: 'pattern',
      title: 'Intervals in half steps',
      body: [
        'm2 1, M2 2, m3 3, M3 4, P4 5, tritone 6, P5 7, m6 8, M6 9, m7 10, M7 11, octave 12.',
        'The *tritone*, six half steps, splits the octave exactly in half.',
      ],
    },
    {
      id: 'major-scale',
      kind: 'tip',
      title: 'Measure from a major scale',
      body: [
        'From the tonic of a major scale, every note is a *major or perfect* interval: C to A is a major 6th, C to F a perfect 4th.',
        'If the top note is a half step lower than the scale note, a major interval becomes minor. C to A♭ is a minor 6th.',
      ],
    },
    {
      id: 'inversion',
      kind: 'pattern',
      title: 'Turning intervals upside down',
      body: ['Move the bottom note up an octave and the interval *inverts*. The numbers add up to 9: a 3rd becomes a 6th. Major becomes minor, minor becomes major, and perfect stays perfect.'],
    },
    {
      id: 'songs',
      kind: 'listen',
      title: 'Songs that start with an interval',
      body: [
        'Many tunes open with a leap you can borrow to hear an interval. “Twinkle, Twinkle” leaps a *perfect 5th*. “My Bonnie Lies Over the Ocean” leaps a *major 6th*. “Somewhere Over the Rainbow” leaps an *octave*. The Jaws theme rocks back and forth a *minor 2nd*.',
      ],
    },
  ],
  check: [
    {
      prompt: 'What is the interval from C up to G?',
      options: ['Perfect 4th', 'Perfect 5th', 'Major 6th', 'Major 3rd'],
      answer: 1,
      why: 'C D E F G is five letters, and G is in the C major scale, so it’s a perfect 5th: seven half steps.',
    },
    {
      prompt: 'What is the interval from E up to G?',
      figure: <Staff items="E4+G4" label="E and G played together on the treble staff" />,
      options: ['Major 3rd', 'Minor 3rd', 'Major 2nd', 'Perfect 4th'],
      answer: 1,
      why: 'E F G is three letters, so it’s a 3rd. E to G is three half steps, so it’s a minor 3rd.',
    },
    {
      prompt: 'How many half steps are in a major 6th?',
      options: ['7', '8', '9', '10'],
      answer: 2,
      why: 'A major 6th is nine half steps, like C up to A.',
    },
    {
      prompt: 'C up to F♯ is six half steps. What is it called?',
      options: ['Perfect 4th', 'Tritone', 'Perfect 5th', 'Minor 6th'],
      answer: 1,
      why: 'Six half steps is a tritone. Spelled C to F♯ it’s an augmented 4th; spelled C to G♭, a diminished 5th.',
    },
    {
      prompt: 'Invert a major 3rd. What do you get?',
      options: ['Minor 3rd', 'Major 6th', 'Minor 6th', 'Perfect 5th'],
      answer: 2,
      why: '3 + 6 = 9, and major becomes minor: a minor 6th. C up to E inverts to E up to C.',
    },
  ],
}
