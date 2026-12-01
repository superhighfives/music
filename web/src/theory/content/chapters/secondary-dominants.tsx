import type { Chapter } from '~/theory/content/types'

export const secondaryDominants: Chapter = {
  id: 'secondary-dominants',
  title: 'Secondary dominants',
  summary: 'V of V, and borrowing the pull of a dominant for any chord.',
  minutes: 20,
  cards: [
    {
      id: 'idea',
      kind: 'concept',
      title: 'A dominant for any chord',
      body: [
        'V7 pulls to I. A *secondary dominant* gives that pull to another chord in the key: it’s the V7 of that chord, played just before it.',
        'For a moment, the target chord sounds like a temporary home.',
      ],
    },
    {
      id: 'five-of-five',
      kind: 'pattern',
      title: 'V of V',
      body: ['In C, V is G. The V of G is *D7*: D F♯ A C. Play C D7 G C and the F♯, G’s leading tone, pulls up into the G chord. It’s written *V7/V*: “five seven of five”.'],
    },
    {
      id: 'in-c',
      kind: 'pattern',
      title: 'Every secondary dominant in C',
      body: ['*A7 → Dm* (V7/ii), *B7 → Em* (V7/iii), *C7 → F* (V7/IV), *D7 → G* (V7/V), *E7 → Am* (V7/vi). Each is a dominant 7th a perfect 5th above its target.'],
    },
    {
      id: 'spot',
      kind: 'tip',
      title: 'Spotting one',
      body: ['Look for a major or dominant 7th chord that doesn’t belong to the key, followed by a chord a 5th below it. Its out-of-key note is usually the leading tone of the next chord, like G♯ in E7 going to Am.'],
    },
    {
      id: 'chains',
      kind: 'pattern',
      title: 'Chains of dominants',
      body: ['Secondary dominants can lead into each other: *E7 A7 D7 G7 C*, each resolving down a 5th into the next. Ragtime, swing and barbershop love these chains.'],
    },
  ],
  check: [
    {
      prompt: 'In C major, which chord is V7/V?',
      options: ['G7', 'D7', 'Dm7', 'A7'],
      answer: 1,
      why: 'V in C is G. The dominant 7th a 5th above G is D7, D F♯ A C.',
    },
    {
      prompt: 'In C major, which chord is V7/vi?',
      options: ['E7', 'Em7', 'A7', 'G7'],
      answer: 0,
      why: 'vi is A minor. A 5th above A is E, so its dominant 7th is E7, E G♯ B D.',
    },
    {
      prompt: 'In C major, which note shows that a D chord is V/V rather than ii?',
      options: ['D', 'F♯', 'A', 'C'],
      answer: 1,
      why: 'ii is D F A. V/V raises F to F♯, the leading tone of G.',
    },
    {
      prompt: 'In C major, which chord is V7/IV?',
      options: ['F7', 'C7', 'G7', 'B♭7'],
      answer: 1,
      why: 'IV is F. A 5th above F is C, so V7/IV is C7: the tonic chord with a B♭ added.',
    },
    {
      prompt: 'Why is there no secondary dominant of vii° in a major key?',
      options: ['It would be out of range', 'A diminished chord can’t sound like a temporary home', 'vii° is never used', 'It would need a sharp'],
      answer: 1,
      why: 'Tonicizing a chord means making it sound like home for a moment. A diminished triad is too unstable to do that.',
    },
  ],
}
