import type { Chapter } from '~/theory/content/types'

export const chordsInAKey: Chapter = {
  id: 'chords-in-a-key',
  title: 'Chords in a key',
  summary: 'I ii iii IV V vi vii°: Roman numerals and the family of chords.',
  minutes: 20,
  cards: [
    {
      id: 'degrees',
      kind: 'concept',
      title: 'A chord on every note',
      body: [
        'Build a triad on each note of a scale, using only notes from that scale, and you get the seven chords of the key. They’re called *diatonic* chords.',
        'In C major: C, Dm, Em, F, G, Am and B°.',
      ],
    },
    {
      id: 'numerals',
      kind: 'pattern',
      title: 'Roman numerals',
      body: [
        'Each chord is named by its scale degree in Roman numerals. *Uppercase* means major, *lowercase* means minor, and ° means diminished.',
        'In every major key the pattern is the same: *I ii iii IV V vi vii°*.',
      ],
    },
    {
      id: 'minor-keys',
      kind: 'pattern',
      title: 'Chords in a minor key',
      body: [
        'Natural minor gives *i ii° III iv v VI VII*.',
        'Raise the 7th, as harmonic minor does, and v becomes a major *V*, which pulls much harder back to i.',
      ],
    },
    {
      id: 'primary',
      kind: 'concept',
      title: 'I, IV and V',
      body: ['The three major chords of a major key, *I, IV and V*, between them contain every note of the scale. That’s why so many songs, from folk to punk, need only those three.'],
    },
    {
      id: 'transpose',
      kind: 'tip',
      title: 'Numerals travel',
      body: ['Write a progression in numerals and you can play it in any key. I–V–vi–IV is C G Am F in C major, and G D Em C in G major.'],
    },
  ],
  check: [
    {
      prompt: 'In C major, which chord is ii?',
      options: ['D major', 'D minor', 'E minor', 'D diminished'],
      answer: 1,
      why: 'Build a triad on D using only C major’s notes: D F A, a minor triad. Lowercase ii means minor.',
    },
    {
      prompt: 'In any major key, what quality is the vi chord?',
      options: ['Major', 'Minor', 'Diminished', 'Augmented'],
      answer: 1,
      why: 'The pattern never changes: I ii iii IV V vi vii°. vi is lowercase, so it’s minor.',
    },
    {
      prompt: 'Which chord is vii° in G major?',
      options: ['F diminished', 'F♯ diminished', 'F♯ minor', 'E diminished'],
      answer: 1,
      why: 'The 7th note of G major is F♯. Stack 3rds from it in G major: F♯ A C, a diminished triad.',
    },
    {
      prompt: 'In a minor key, what does raising the 7th do to the chord on the 5th degree?',
      options: ['Makes it diminished', 'Makes it major', 'Makes it augmented', 'Nothing'],
      answer: 1,
      why: 'In A minor, E G B becomes E G♯ B: a major V, with a leading tone that pulls up to A.',
    },
    {
      prompt: 'In C major, what are the numerals for C, F and G?',
      options: ['I, III, V', 'I, IV, V', 'I, IV, vi', 'I, ii, V'],
      answer: 1,
      why: 'C, F and G are the chords on the 1st, 4th and 5th notes: I, IV and V.',
    },
  ],
}
