import type { Chapter } from '~/theory/content/types'

export const inversions: Chapter = {
  id: 'inversions',
  title: 'Inversions and voice leading',
  summary: 'Moving between chords with the smallest steps.',
  minutes: 20,
  cards: [
    {
      id: 'inversions',
      kind: 'pattern',
      title: 'Three ways to stack a triad',
      body: [
        'What matters is the *lowest* note. Root in the bass: *root position*. 3rd in the bass: *first inversion*. 5th in the bass: *second inversion*.',
        'A seventh chord has a *third inversion* too, with the 7th in the bass.',
      ],
    },
    {
      id: 'slash',
      kind: 'tip',
      title: 'Slash chords',
      body: ['A slash chord names the bass note after the slash. *C/E* is a C chord with E in the bass, first inversion. *G/B* is G with B in the bass.'],
    },
    {
      id: 'bass-lines',
      kind: 'concept',
      title: 'Inversions make bass lines',
      body: ['Inversions let the bass walk by step instead of leaping from root to root. C – G/B – Am – Am/G – F walks the bass down C B A G F under chords that hardly move.'],
    },
    {
      id: 'common-tones',
      kind: 'tip',
      title: 'Keep the common tones',
      body: [
        'When two chords share a note, keep it in the same voice. C and Am share C and E; C and F share C.',
        'Move the other voices to the *nearest* note of the next chord. Good voice leading usually means each voice moves by a step or not at all.',
      ],
    },
    {
      id: 'parallels',
      kind: 'concept',
      title: 'Parallel 5ths and octaves',
      body: ['In classical part writing, two voices a 5th or an octave apart shouldn’t both move to another 5th or octave. The voices blur into one and lose their independence. Pop and rock break this rule on purpose: power chords are parallel 5ths.'],
    },
  ],
  check: [
    {
      prompt: 'What does the chord symbol C/E mean?',
      options: ['C chord, then E chord', 'C chord with E in the bass', 'E chord with C in the bass', 'C chord with an added E on top'],
      answer: 1,
      why: 'The note after the slash is the bass. E is the 3rd of C, so C/E is a first-inversion C chord.',
    },
    {
      prompt: 'In second inversion, which note of the triad is in the bass?',
      options: ['The root', 'The 3rd', 'The 5th', 'The 7th'],
      answer: 2,
      why: 'Root position has the root in the bass, first inversion the 3rd, second inversion the 5th.',
    },
    {
      prompt: 'Which notes do C major and A minor have in common?',
      options: ['C and E', 'C and G', 'E and A', 'G and A'],
      answer: 0,
      why: 'C E G and A C E share C and E. Keep those still and only one voice has to move, G up to A.',
    },
    {
      prompt: 'Going from C (C E G) to F, which upper voices make the smoothest move?',
      options: ['F A C, every voice moving up', 'C F A: keep C, move E up to F and G up to A', 'A C F, moving down a 3rd', 'F A C an octave higher'],
      answer: 1,
      why: 'Keep the common tone, C, and move the others by step. Each voice moves one step at most.',
    },
    {
      prompt: 'In a seventh chord in third inversion, which note is in the bass?',
      options: ['The root', 'The 3rd', 'The 5th', 'The 7th'],
      answer: 3,
      why: 'Seventh chords have four notes, so they have a third inversion: the 7th in the bass, as in G7/F.',
    },
  ],
}
