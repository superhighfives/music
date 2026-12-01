import type { Chapter } from '~/theory/content/types'

export const modes: Chapter = {
  id: 'modes',
  title: 'Modes for songwriting',
  summary: 'Dorian, Mixolydian, Lydian: the color of each.',
  minutes: 20,
  cards: [
    {
      id: 'what',
      kind: 'concept',
      title: 'A mode is a new home',
      body: [
        'Play the white keys from D to D and you get *D Dorian*: the notes of C major, with D as home. Each starting note gives a different *mode*.',
        'Ionian is the major scale and Aeolian is natural minor. The other five each have their own color.',
      ],
    },
    {
      id: 'bright-dark',
      kind: 'pattern',
      title: 'From brightest to darkest',
      body: ['*Lydian, Ionian, Mixolydian, Dorian, Aeolian, Phrygian, Locrian.* Each step lowers one note by a half step. Lydian sounds brightest and Locrian darkest.'],
    },
    {
      id: 'major-modes',
      kind: 'pattern',
      title: 'The major-sounding modes',
      body: [
        '*Lydian* is major with a raised 4th: dreamy, floating. In C: F♯.',
        '*Mixolydian* is major with a lowered 7th: bluesy, rock. In C: B♭.',
      ],
    },
    {
      id: 'minor-modes',
      kind: 'pattern',
      title: 'The minor-sounding modes',
      body: [
        '*Dorian* is natural minor with a raised 6th: minor, but hopeful. In D: B instead of B♭.',
        '*Phrygian* is natural minor with a lowered 2nd: dark and Spanish-sounding. In E: F.',
      ],
    },
    {
      id: 'chords',
      kind: 'tip',
      title: 'One chord shows the mode',
      body: ['Each mode has a chord that gives it away. Dorian: a major *IV* in a minor key (Dm G). Mixolydian: *♭VII* (C B♭). Lydian: a major *II* (C D). Phrygian: *♭II* (Em F).'],
    },
    {
      id: 'stay',
      kind: 'tip',
      title: 'Keeping it modal',
      body: ['To keep a mode from sliding back into plain major or minor, keep returning to its tonic chord, lean on its special note, and avoid the V–I pull of the major key that shares its notes.'],
    },
  ],
  check: [
    {
      prompt: 'Which mode do you get playing the white keys from D to D?',
      options: ['Ionian', 'Dorian', 'Phrygian', 'Mixolydian'],
      answer: 1,
      why: 'C major’s notes, starting on D: D Dorian.',
    },
    {
      prompt: 'How does Lydian differ from the major scale?',
      options: ['Lowered 7th', 'Raised 4th', 'Lowered 3rd', 'Raised 5th'],
      answer: 1,
      why: 'Lydian is major with a raised 4th. C Lydian has F♯.',
    },
    {
      prompt: 'How does Mixolydian differ from the major scale?',
      options: ['Lowered 7th', 'Raised 4th', 'Lowered 6th', 'Lowered 2nd'],
      answer: 0,
      why: 'Mixolydian is major with a lowered 7th. C Mixolydian has B♭.',
    },
    {
      prompt: 'How does Dorian differ from natural minor?',
      options: ['Lowered 2nd', 'Raised 6th', 'Raised 7th', 'Lowered 5th'],
      answer: 1,
      why: 'Dorian is natural minor with a raised 6th. D Dorian has B, where D natural minor has B♭.',
    },
    {
      prompt: 'In C, which chord most clearly signals Mixolydian?',
      options: ['G', 'F', 'B♭', 'D'],
      answer: 2,
      why: 'B♭ major is the ♭VII chord, built on the lowered 7th that defines Mixolydian.',
    },
  ],
}
