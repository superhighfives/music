import type { Chapter } from '~/theory/content/types'

export const reharmonization: Chapter = {
  id: 'reharmonization',
  title: 'Reharmonization',
  summary: 'Tritone substitutions, chromatic mediants and new chords under old tunes.',
  minutes: 25,
  cards: [
    {
      id: 'what',
      kind: 'concept',
      title: 'New chords, same tune',
      body: ['To *reharmonize* is to keep a melody and change the chords under it. It’s how jazz players make a standard their own, and how a cover version can make a familiar song sound new.'],
    },
    {
      id: 'one-note',
      kind: 'pattern',
      title: 'One note, many chords',
      body: ['A melody note can sit in many chords. E is the 3rd of C, the 5th of Am, the root of Em, the 7th of Fmaj7 and the 9th of Dm9. Each choice colors the same note differently.'],
    },
    {
      id: 'diatonic',
      kind: 'tip',
      title: 'Swap within a function',
      body: ['The gentlest reharmonization swaps chords that do the same job: vi or iii for I, ii for IV. C becomes Am, F becomes Dm, and the song keeps its shape.'],
    },
    {
      id: 'tritone-sub',
      kind: 'pattern',
      title: 'The tritone substitution',
      body: [
        'Replace a dominant 7th with the dominant 7th a *tritone* away: D♭7 for G7.',
        'They share the same tritone (B and F, or C♭ and F), so D♭7 pulls to C just as G7 does, and the bass slides down a half step: D, D♭, C.',
      ],
    },
    {
      id: 'mediants',
      kind: 'concept',
      title: 'Chromatic mediants',
      body: ['Two major chords a 3rd apart that share one note, like *C and E* or *C and A♭*, are chromatic mediants. Moving between them sounds bold and cinematic: the shared note holds still while everything else shifts.'],
    },
    {
      id: 'passing',
      kind: 'tip',
      title: 'Passing diminished chords',
      body: ['Fill the gap between two chords a whole step apart with a diminished 7th on the note between: C – C♯°7 – Dm. The bass rises by half steps, and the °7 acts like a dominant of the chord it leads to.'],
    },
  ],
  check: [
    {
      prompt: 'What is the tritone substitution for G7?',
      options: ['C7', 'D♭7', 'D7', 'F7'],
      answer: 1,
      why: 'D♭ is a tritone from G. D♭7 shares G7’s tritone, so it resolves to C the same way.',
    },
    {
      prompt: 'Why does the tritone substitution work?',
      options: ['Both chords have the same root', 'Both chords share the same 3rd and 7th, as a tritone', 'Both chords are minor', 'It doesn’t; it’s a deliberate clash'],
      answer: 1,
      why: 'G7 has B and F; D♭7 has F and C♭, the same two notes. That tritone does the pulling.',
    },
    {
      prompt: 'The melody note is E. Which chord makes it the 7th?',
      options: ['C', 'Am', 'Fmaj7', 'Em'],
      answer: 2,
      why: 'Fmaj7 is F A C E. E is its 7th, which gives a soft, dreamy color.',
    },
    {
      prompt: 'Which chord is a chromatic mediant of C major?',
      options: ['G major', 'A minor', 'E major', 'F major'],
      answer: 2,
      why: 'E major is a major 3rd above C and shares one note with it, E. G, Am and F are all diatonic neighbors.',
    },
    {
      prompt: 'Which chord can pass between C and Dm, with the bass moving by half steps?',
      options: ['C♯°7', 'G7', 'B♭', 'E7'],
      answer: 0,
      why: 'C♯°7 sits on the note between C and D. Its bass rises C, C♯, D, and it pulls into Dm like a dominant.',
    },
  ],
}
