import type { Chapter } from '~/theory/content/types'

export const seventhChords: Chapter = {
  id: 'seventh-chords',
  title: 'Seventh chords',
  summary: 'Adding a fourth note: maj7, 7, m7 and half-diminished.',
  minutes: 20,
  cards: [
    {
      id: 'four-notes',
      kind: 'concept',
      title: 'One more 3rd',
      body: ['Stack one more 3rd on a triad and you get a *seventh chord*: root, 3rd, 5th and 7th. The new note is a 7th above the root, which gives the chord its name.'],
    },
    {
      id: 'five-types',
      kind: 'pattern',
      title: 'The five seventh chords',
      body: [
        '*maj7*: major triad + major 7th. C E G B.',
        '*7* (dominant): major triad + minor 7th. C E G B♭.',
        '*m7*: minor triad + minor 7th. C E♭ G B♭.',
        '*ø7* (half-diminished): diminished triad + minor 7th. C E♭ G♭ B♭.',
        '*°7* (diminished): diminished triad + diminished 7th. C E♭ G♭ B𝄫.',
      ],
    },
    {
      id: 'c7',
      kind: 'tip',
      title: 'C7 is not Cmaj7',
      body: ['A plain *7* after a letter means the dominant 7th, with a *minor* 7th: C7 is C E G B♭. For the major 7th, the symbol has to say so: *Cmaj7*, C E G B.'],
    },
    {
      id: 'dominant',
      kind: 'concept',
      title: 'The dominant 7th wants to move',
      body: [
        'The 7th chord on V, like G7 in C, holds a *tritone* between its 3rd and 7th: B and F.',
        'That tritone resolves inward, B up to C and F down to E, which is why V7 pulls so strongly to I.',
      ],
    },
    {
      id: 'in-a-key',
      kind: 'pattern',
      title: 'Sevenths in a major key',
      body: ['Add the next 3rd up in the key to every triad and the pattern is *Imaj7 ii7 iii7 IVmaj7 V7 vi7 viiø7*. Only one of them, V7, is a dominant 7th.'],
    },
    {
      id: 'colors',
      kind: 'listen',
      title: 'Four moods',
      body: ['Play Cmaj7, C7, Cm7 and Cø7. Major 7th sounds dreamy, dominant 7th bluesy and restless, minor 7th mellow and smooth, half-diminished dark and searching.'],
    },
  ],
  check: [
    {
      prompt: 'Which notes are in C7?',
      options: ['C E G B', 'C E G B♭', 'C E♭ G B♭', 'C E♭ G♭ B♭'],
      answer: 1,
      why: 'A plain 7 means a dominant 7th: a major triad plus a minor 7th. C E G B♭.',
    },
    {
      prompt: 'Which notes are in Cmaj7?',
      options: ['C E G B', 'C E G B♭', 'C E♭ G B', 'C E G A'],
      answer: 0,
      why: 'A major triad plus a major 7th, a half step below the octave: C E G B.',
    },
    {
      prompt: 'In a major key, which degree has the dominant 7th chord?',
      options: ['I', 'ii', 'IV', 'V'],
      answer: 3,
      why: 'Only V gets a major triad with a minor 7th: G7 in C major.',
    },
    {
      prompt: 'In C major, which chord is ii7?',
      options: ['Dmaj7', 'D7', 'Dm7', 'Dø7'],
      answer: 2,
      why: 'Stack four notes from D in C major: D F A C. A minor triad with a minor 7th: Dm7.',
    },
    {
      prompt: 'In G7, which two notes form the tritone that pulls toward C?',
      options: ['G and D', 'B and F', 'G and B', 'D and F'],
      answer: 1,
      why: 'B to F is six half steps. B rises to C and F falls to E, landing on the C chord.',
    },
  ],
}
