import type { Chapter } from '~/theory/content/types'

export const progressions: Chapter = {
  id: 'progressions',
  title: 'Progressions that work',
  summary: 'I–V–vi–IV, ii–V–I, the 50s and the Andalusian cadence.',
  minutes: 25,
  cards: [
    {
      id: 'four-chords',
      kind: 'pattern',
      title: 'I–V–vi–IV',
      body: [
        'In C: C G Am F. It sits under a huge number of pop songs, from “Let It Be” onward.',
        'Start the same loop on vi and you get *vi–IV–I–V*, Am F C G: the same four chords, with a sadder first impression.',
      ],
    },
    {
      id: 'fifties',
      kind: 'pattern',
      title: 'The 50s progression',
      body: ['*I–vi–IV–V*, C Am F G, the sound of doo-wop and “Stand By Me”. It walks the path home, away, tension, then loops back to I.'],
    },
    {
      id: 'two-five-one',
      kind: 'pattern',
      title: 'ii–V–I',
      body: ['*ii–V–I*, Dm7 G7 Cmaj7 in C, is the backbone of jazz. The roots fall in 5ths, D to G to C, and each chord’s 7th steps down into the next chord’s 3rd.'],
    },
    {
      id: 'andalusian',
      kind: 'pattern',
      title: 'The Andalusian cadence',
      body: ['In a minor key: *i–♭VII–♭VI–V*. In A minor: Am G F E. The bass walks straight down A G F E, and the major V at the end pulls back to the top. It’s the sound of flamenco and “Hit the Road Jack”.'],
    },
    {
      id: 'blues',
      kind: 'pattern',
      title: 'The 12-bar blues',
      body: ['Twelve bars, three chords: *I I I I | IV IV I I | V IV I I*. Play the chords as dominant 7ths and you have the basis of blues, early rock and roll and plenty of jazz.'],
    },
    {
      id: 'roots',
      kind: 'tip',
      title: 'Why some moves feel strong',
      body: ['Root movement down a 5th, like G to C or D to G, is the strongest move between chords. Movement by step sounds smooth. Movement by 3rd, like C to Am, is gentle, because the two chords share two notes.'],
    },
  ],
  check: [
    {
      prompt: 'What is I–V–vi–IV in G major?',
      options: ['G D Em C', 'G C Em D', 'G D Am C', 'G Em C D'],
      answer: 0,
      why: 'In G major: I is G, V is D, vi is Em and IV is C.',
    },
    {
      prompt: 'Which chords are ii–V–I in C major?',
      options: ['Dm G C', 'D G C', 'Dm F C', 'Em G C'],
      answer: 0,
      why: 'ii is D minor, V is G and I is C. With 7ths: Dm7 G7 Cmaj7.',
    },
    {
      prompt: 'What is the Andalusian cadence in A minor?',
      options: ['Am F C G', 'Am Dm E Am', 'Am G F E', 'Am C G F'],
      answer: 2,
      why: 'i–♭VII–♭VI–V: Am, G, F, then E major. The bass walks down A G F E.',
    },
    {
      prompt: 'In a 12-bar blues, which chords fill bars 9 and 10?',
      options: ['I then IV', 'IV then I', 'V then IV', 'V then I'],
      answer: 2,
      why: 'The last line is V, IV, I, I. The V in bar 9 is the turn back toward home.',
    },
    {
      prompt: 'How does vi–IV–I–V relate to I–V–vi–IV?',
      options: ['It’s in a different key', 'It uses different chords', 'It’s the same loop, started in a different place', 'It’s the same chords backwards'],
      answer: 2,
      why: 'Loop I–V–vi–IV and start counting from vi: vi–IV–I–V. Same four chords, same order.',
    },
  ],
}
