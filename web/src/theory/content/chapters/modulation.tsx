import type { Chapter } from '~/theory/content/types'

export const modulation: Chapter = {
  id: 'modulation',
  title: 'Modulation',
  summary: 'Changing key: pivot chords, direct shifts and the truck-driver’s change.',
  minutes: 20,
  cards: [
    {
      id: 'what',
      kind: 'concept',
      title: 'Modulation',
      body: [
        '*Modulation* is changing key partway through a piece. The new tonic becomes home, and a cadence in the new key confirms it.',
        'A secondary dominant only visits a chord for a moment. A modulation stays.',
      ],
    },
    {
      id: 'close-keys',
      kind: 'concept',
      title: 'Closely related keys',
      body: ['The easiest keys to move to are a key’s neighbors on the circle of fifths and their relative minors. From C major: G, F, A minor, E minor and D minor. They share all but one note with C.'],
    },
    {
      id: 'pivot',
      kind: 'pattern',
      title: 'The pivot chord',
      body: ['Find a chord that belongs to both keys and use it as a hinge. Am is vi in C and ii in G, so *C Am D7 G* slides from C major into G major without a bump.'],
    },
    {
      id: 'direct',
      kind: 'pattern',
      title: 'Direct modulation',
      body: ['Or just jump. A *direct* modulation changes key with no preparation, usually at the start of a new section, so the change sounds deliberate.'],
    },
    {
      id: 'truck-driver',
      kind: 'pattern',
      title: 'The truck-driver’s change',
      body: ['Lift the last chorus up a half or whole step. It’s a cheap thrill, and it works. To smooth it, play the V7 of the new key just before: A7 before a chorus in D.'],
    },
    {
      id: 'common-tone',
      kind: 'tip',
      title: 'Hold one note',
      body: ['A *common-tone* modulation keeps one note sounding while the chord under it changes to a distant key. Hold C, and move from C major to A♭ major: C is in both chords.'],
    },
  ],
  check: [
    {
      prompt: 'Which chord can pivot from C major to G major?',
      options: ['F', 'Am', 'B♭', 'E'],
      answer: 1,
      why: 'Am is vi in C and ii in G. It belongs to both keys, so it can hinge between them.',
    },
    {
      prompt: 'What is the difference between tonicization and modulation?',
      options: [
        'There is none',
        'Tonicization visits a chord briefly; modulation establishes a new key',
        'Modulation only happens in minor keys',
        'Tonicization always moves up a step',
      ],
      answer: 1,
      why: 'A secondary dominant tonicizes a chord for a moment. A modulation makes a new home, usually confirmed by a cadence.',
    },
    {
      prompt: 'Which key is NOT closely related to C major?',
      options: ['G major', 'A minor', 'F major', 'E♭ major'],
      answer: 3,
      why: 'E♭ major has three flats, far from C on the circle of fifths. The others differ from C by one note at most.',
    },
    {
      prompt: 'What is the truck-driver’s change?',
      options: ['Slowing down for the last chorus', 'Moving the last chorus up a half or whole step', 'Switching to the relative minor', 'Dropping the drums'],
      answer: 1,
      why: 'It’s the key change up a step for the final chorus, a classic way to lift the ending.',
    },
    {
      prompt: 'To move smoothly into a chorus in D major, which chord works well just before it?',
      options: ['G', 'A7', 'C', 'F♯m'],
      answer: 1,
      why: 'A7 is the V7 of D. It points straight at the new key.',
    },
  ],
}
