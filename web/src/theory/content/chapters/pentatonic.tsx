import type { Chapter } from '~/theory/content/types'

export const pentatonic: Chapter = {
  id: 'pentatonic',
  title: 'Pentatonic and blues scales',
  summary: 'Five notes that never clash, and the blue note.',
  minutes: 15,
  cards: [
    {
      id: 'major-pentatonic',
      kind: 'pattern',
      title: 'Major pentatonic',
      body: [
        'Take a major scale and leave out the *4th and 7th*. What’s left, *1 2 3 5 6*, is the major pentatonic scale. In C: C D E G A.',
        'Those two notes are the ones a half step from a neighbor, so without them nothing rubs.',
      ],
    },
    {
      id: 'minor-pentatonic',
      kind: 'pattern',
      title: 'Minor pentatonic',
      body: ['Take natural minor and leave out the *2nd and 6th*. What’s left, *1 ♭3 4 5 ♭7*, is the minor pentatonic scale. In A: A C D E G. It’s the scale behind countless rock and blues solos.'],
    },
    {
      id: 'relative',
      kind: 'concept',
      title: 'Same five notes, two homes',
      body: ['C major pentatonic and A minor pentatonic use the same five notes: C D E G A. As with major and minor keys, which one you hear depends on where the music comes to rest.'],
    },
    {
      id: 'blues',
      kind: 'pattern',
      title: 'The blues scale',
      body: [
        'Add one note to minor pentatonic, the *♭5*, and you have the blues scale. In A: A C D E♭ E G.',
        'The ♭5 is the *blue note*. It works best in passing, sliding into the 5th or away from it.',
      ],
    },
    {
      id: 'black-keys',
      kind: 'tip',
      title: 'The black keys are pentatonic',
      body: ['The five black keys make a pentatonic scale on their own: G♭ major pentatonic, or E♭ minor pentatonic. Play any of them in any order and it will sound like a tune.'],
    },
  ],
  check: [
    {
      prompt: 'How many notes does a pentatonic scale have in each octave?',
      options: ['4', '5', '6', '7'],
      answer: 1,
      why: '“Penta” means five. It’s a seven-note scale with two notes left out.',
    },
    {
      prompt: 'Which notes of the major scale does major pentatonic leave out?',
      options: ['2nd and 6th', '3rd and 7th', '4th and 7th', '4th and 5th'],
      answer: 2,
      why: 'The 4th and 7th each sit a half step from a neighbor. Leaving them out removes every half step.',
    },
    {
      prompt: 'Which notes are in C major pentatonic?',
      options: ['C D E F G', 'C D E G A', 'C E F G B', 'C D F G A'],
      answer: 1,
      why: 'Degrees 1 2 3 5 6 of C major: C D E G A.',
    },
    {
      prompt: 'Which minor pentatonic scale has the same notes as C major pentatonic?',
      options: ['C minor', 'E minor', 'A minor', 'D minor'],
      answer: 2,
      why: 'A is the relative minor of C, so A minor pentatonic, A C D E G, has the same five notes.',
    },
    {
      prompt: 'Which note turns A minor pentatonic into the A blues scale?',
      options: ['B', 'F', 'E♭', 'G♯'],
      answer: 2,
      why: 'The blues scale adds the ♭5. The 5th of A is E, so the blue note is E♭.',
    },
  ],
}
