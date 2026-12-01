import { Staff } from '~/theory/components/Staff'
import type { Chapter } from '~/theory/content/types'

export const triads: Chapter = {
  id: 'triads',
  title: 'Triads',
  summary: 'Major, minor, diminished and augmented: stacking thirds.',
  minutes: 20,
  cards: [
    {
      id: 'stack',
      kind: 'concept',
      title: 'A triad is two stacked 3rds',
      body: [
        'Take a note, add the note a 3rd above it, then the note a 3rd above that. Those three notes are a *triad*: the *root*, the *3rd* and the *5th*.',
        'On the staff a triad in root position sits on three lines or three spaces in a row, like a snowman.',
      ],
    },
    {
      id: 'major-minor',
      kind: 'pattern',
      title: 'Major and minor',
      body: [
        'A *major* triad is a major 3rd with a minor 3rd on top: 4 + 3 half steps. C E G.',
        'A *minor* triad swaps them: a minor 3rd, then a major 3rd, 3 + 4. C E♭ G. The outer notes are a perfect 5th in both.',
      ],
    },
    {
      id: 'dim-aug',
      kind: 'pattern',
      title: 'Diminished and augmented',
      body: [
        'Stack two *minor* 3rds and you get a *diminished* triad, C E♭ G♭: tense and unstable.',
        'Stack two *major* 3rds and you get an *augmented* triad, C E G♯: dreamy and unsettled.',
      ],
    },
    {
      id: 'symbols',
      kind: 'tip',
      title: 'Reading chord symbols',
      body: ['A letter on its own is a major triad: *C*. Add m for minor, *Cm*. A small circle or dim means diminished, *C°*. A plus sign or aug means augmented, *C+*.'],
    },
    {
      id: 'sus',
      kind: 'concept',
      title: 'Suspended chords',
      body: ['Replace the 3rd with the 2nd or the 4th and you get a *sus* chord: Csus2 is C D G, Csus4 is C F G. Without a 3rd, it’s neither major nor minor, and it sounds open, waiting to move.'],
    },
    {
      id: 'hear',
      kind: 'listen',
      title: 'Four colors',
      body: ['Play C major, C minor, C diminished and C augmented in a row. Major sounds bright and settled, minor darker, diminished tense, augmented floating. Only the 3rd and 5th move.'],
    },
  ],
  check: [
    {
      prompt: 'Which notes make a D major triad?',
      options: ['D F A', 'D F♯ A', 'D F♯ A♯', 'D E A'],
      answer: 1,
      why: 'Stack 3rds on D: D, F, A. A major triad needs a major 3rd on the bottom, so F becomes F♯.',
    },
    {
      prompt: 'What quality is the triad A C E?',
      options: ['Major', 'Minor', 'Diminished', 'Augmented'],
      answer: 1,
      why: 'A to C is a minor 3rd (3 half steps), and C to E is a major 3rd (4). Minor, then major: a minor triad.',
    },
    {
      prompt: 'What quality is this triad?',
      figure: <Staff items="B4+D5+F5" label="The notes B, D and F stacked on the treble staff" />,
      options: ['Major', 'Minor', 'Diminished', 'Augmented'],
      answer: 2,
      why: 'B to D is a minor 3rd and D to F is a minor 3rd. Two minor 3rds make a diminished triad.',
    },
    {
      prompt: 'What does the chord symbol Fm mean?',
      options: ['F major', 'F minor', 'F diminished', 'F with an added note'],
      answer: 1,
      why: 'The m stands for minor: F A♭ C.',
    },
    {
      prompt: 'What makes a sus4 chord?',
      options: ['A 4th added on top', 'The 3rd replaced by the 4th', 'The 5th replaced by the 4th', 'The root replaced by the 4th'],
      answer: 1,
      why: 'A suspended chord swaps out its 3rd. Csus4 is C F G.',
    },
  ],
}
