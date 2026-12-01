import type { Chapter } from '~/theory/content/types'

export const extendedChords: Chapter = {
  id: 'extended-chords',
  title: 'Extended and altered chords',
  summary: '9ths, 11ths, 13ths, and altered dominants.',
  minutes: 20,
  cards: [
    {
      id: 'extensions',
      kind: 'concept',
      title: 'Past the 7th',
      body: [
        'Keep stacking 3rds above a seventh chord and you reach the *9th*, *11th* and *13th*. These are *extensions*.',
        'They’re the 2nd, 4th and 6th of the scale, an octave higher: in C, D, F and A.',
      ],
    },
    {
      id: 'add9',
      kind: 'tip',
      title: 'add9 is not 9',
      body: ['*Cadd9* is a triad with a 9th, C E G D, and no 7th. *C9* means a dominant 7th chord with a 9th on top: C E G B♭ D. The number in a symbol implies everything below it, unless it says add.'],
    },
    {
      id: 'eleven',
      kind: 'tip',
      title: 'Watch the 11th',
      body: ['The natural 11th clashes with a major 3rd, a minor 9th apart. So 11th chords are usually minor (*Cm11*), or the 11th is raised to *♯11*, the Lydian sound, on major chords.'],
    },
    {
      id: 'voicing',
      kind: 'pattern',
      title: 'Leave notes out',
      body: [
        'A 13th chord has seven notes, more than most hands want. Drop the *5th* first; it adds little color. Then drop the root if a bass player has it.',
        'Keep the *3rd and 7th*, which define the chord, and the extension you want to hear.',
      ],
    },
    {
      id: 'altered',
      kind: 'concept',
      title: 'Altered dominants',
      body: [
        'On a dominant 7th, the 9th and 5th can be bent a half step: *♭9, ♯9, ♭5, ♯5*. Each adds tension that resolves when the chord moves to I.',
        'E7♯9 is called the Hendrix chord, after the riff of “Purple Haze”.',
      ],
    },
  ],
  check: [
    {
      prompt: 'What is the 9th of a C chord?',
      options: ['B', 'D', 'E', 'F'],
      answer: 1,
      why: 'Count up from C past the octave: the 9th is D, the 2nd an octave higher.',
    },
    {
      prompt: 'Which scale degree is the 13th the same as, an octave up?',
      options: ['The 2nd', 'The 4th', 'The 6th', 'The 7th'],
      answer: 2,
      why: '13 − 7 = 6. The 13th is the 6th an octave higher: A in C.',
    },
    {
      prompt: 'What is the difference between Cadd9 and C9?',
      options: ['C9 has a 7th; Cadd9 doesn’t', 'Cadd9 has a 7th; C9 doesn’t', 'They’re the same', 'C9 is minor'],
      answer: 0,
      why: 'C9 implies the dominant 7th underneath: C E G B♭ D. Cadd9 is just a triad plus D.',
    },
    {
      prompt: 'Which note do you usually leave out first when voicing an extended chord?',
      options: ['The 3rd', 'The 7th', 'The 5th', 'The extension'],
      answer: 2,
      why: 'The 5th adds the least color. The 3rd and 7th define the chord, and the extension is the point of it.',
    },
    {
      prompt: 'Which note turns C7 into C7♯9?',
      options: ['D', 'D♯', 'D♭', 'E♭ in the bass'],
      answer: 1,
      why: 'The 9th of C is D. Raised a half step, it’s D♯. It sounds like a minor 3rd on top of a major chord: that rub is the point.',
    },
  ],
}
