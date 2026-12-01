import { Staff } from '~/theory/components/Staff'
import type { Chapter } from '~/theory/content/types'

export const keySignatures: Chapter = {
  id: 'key-signatures',
  title: 'Key signatures and the circle of fifths',
  summary: 'Why G has one sharp, and the map of every key.',
  minutes: 20,
  cards: [
    {
      id: 'signature',
      kind: 'concept',
      title: 'A key signature',
      body: [
        'The sharps or flats at the start of every line are the *key signature*. They apply to every note with that letter, in every octave, until the signature changes.',
        'Each major key has its own signature, so the signature tells you the key before you play a note.',
      ],
    },
    {
      id: 'order',
      kind: 'pattern',
      title: 'The order of sharps and flats',
      body: [
        'Sharps always appear in the same order: *F C G D A E B*. Flats are the same letters backwards: *B E A D G C F*.',
        'A key with two sharps always has F♯ and C♯. A key with three flats always has B♭, E♭ and A♭.',
      ],
    },
    {
      id: 'name-sharps',
      kind: 'tip',
      title: 'Naming a sharp key',
      body: ['In a sharp key, the *last sharp* is the 7th note of the scale. Go up a half step from it and you have the key. F♯ C♯ G♯: up from G♯ is A, so it’s A major.'],
    },
    {
      id: 'name-flats',
      kind: 'tip',
      title: 'Naming a flat key',
      body: ['In a flat key, the *second-to-last flat* names the key. B♭ E♭ A♭: the second-to-last is E♭, so it’s E♭ major. One flat is the exception to learn by heart: F major.'],
    },
    {
      id: 'circle',
      kind: 'pattern',
      title: 'The circle of fifths',
      body: [
        'Start on C and go up a perfect 5th at a time: G, D, A, E, B. Each new key adds *one sharp*.',
        'Go the other way, down a 5th at a time: F, B♭, E♭, A♭, D♭. Each new key adds *one flat*. The two paths meet at the bottom, where F♯ and G♭ sound the same.',
      ],
    },
    {
      id: 'neighbors',
      kind: 'concept',
      title: 'Neighbors share notes',
      body: [
        'Keys next to each other on the circle differ by only *one note*. C major and G major share every note but F and F♯.',
        'That’s why a song can drift to a neighboring key so smoothly, and why a key’s IV and V chords sit right beside it on the circle.',
      ],
    },
  ],
  check: [
    {
      prompt: 'How many sharps are in D major?',
      options: ['None', '1', '2', '3'],
      answer: 2,
      why: 'C has none, G has one, and D, a 5th above G, has two: F♯ and C♯.',
    },
    {
      prompt: 'A key signature has B♭ and E♭. Which major key is it?',
      options: ['F major', 'B♭ major', 'E♭ major', 'C major'],
      answer: 1,
      why: 'The second-to-last flat names a flat key. With two flats, that’s B♭.',
    },
    {
      prompt: 'A key signature has F♯, C♯ and G♯. Which major key is it?',
      options: ['D major', 'E major', 'A major', 'G major'],
      answer: 2,
      why: 'The last sharp, G♯, is the 7th note. A half step above it is A.',
    },
    {
      prompt: 'Which major key has this signature?',
      figure: <Staff keySig={4} items={[]} label="A key signature of four sharps: F sharp, C sharp, G sharp and D sharp" />,
      options: ['A major', 'E major', 'B major', 'D♭ major'],
      answer: 1,
      why: 'Four sharps: F♯ C♯ G♯ D♯. The last is D♯, and a half step above is E.',
    },
    {
      prompt: 'Going clockwise around the circle of fifths, each key is…',
      options: ['A 5th higher than the last', 'A 4th higher than the last', 'A whole step higher than the last', 'A 3rd higher than the last'],
      answer: 0,
      why: 'That’s where the name comes from: C, G, D, A, each a perfect 5th up, each with one more sharp.',
    },
  ],
}
