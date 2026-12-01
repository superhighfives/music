import type { Chapter } from '~/theory/content/types'

export const melody: Chapter = {
  id: 'melody',
  title: 'Writing melody',
  summary: 'Contour, chord tones, motifs and where to leap.',
  minutes: 20,
  cards: [
    {
      id: 'contour',
      kind: 'concept',
      title: 'Contour',
      body: ['A melody’s *contour* is its shape: rising, falling, or an arch that climbs to one high point and comes back. Give each phrase one clear peak, and save the highest note of the song for its most important moment.'],
    },
    {
      id: 'leaps',
      kind: 'pattern',
      title: 'Steps, then leaps',
      body: [
        'Most good melodies move mostly by *step*, with an occasional *leap* for emphasis.',
        'After a big leap, step back the other way. The leap opens a gap, and the steps fill it in.',
      ],
    },
    {
      id: 'chord-tones',
      kind: 'tip',
      title: 'Chord tones on the strong beats',
      body: ['Put notes of the current chord on the strong beats. Between them, use *passing tones* that step from one chord tone to the next, and *neighbor tones* that step away and come back.'],
    },
    {
      id: 'motif',
      kind: 'concept',
      title: 'Motifs',
      body: [
        'A *motif* is a short idea, a few notes and a rhythm, that a melody repeats and changes. The opening of Beethoven’s Fifth is four notes: short, short, short, long.',
        'Repeat a motif higher or lower and you have a *sequence*.',
      ],
    },
    {
      id: 'question-answer',
      kind: 'pattern',
      title: 'Question and answer',
      body: ['Pair two phrases. The first, the *question*, ends somewhere open, often on V. The second, the *answer*, starts the same way and ends on the tonic.'],
    },
  ],
  check: [
    {
      prompt: 'A melody leaps up a 6th. What usually sounds best next?',
      options: ['Another leap up', 'Stepping back down', 'Repeating the top note many times', 'A leap down of an octave'],
      answer: 1,
      why: 'A leap opens a gap. Stepping back the other way fills it in and balances the line.',
    },
    {
      prompt: 'Which notes usually go on the strong beats?',
      options: ['Passing tones', 'Chord tones', 'Notes outside the key', 'The highest notes'],
      answer: 1,
      why: 'Chord tones on strong beats make the melody fit the harmony. Other notes connect them on weaker beats.',
    },
    {
      prompt: 'What is a sequence?',
      options: ['A list of chords', 'A motif repeated at a different pitch', 'A melody played backwards', 'A phrase that ends on V'],
      answer: 1,
      why: 'Repeat a motif a step or more higher or lower, keeping its shape and rhythm, and you have a sequence.',
    },
    {
      prompt: 'In a question-and-answer pair, where does the answer usually end?',
      options: ['On V', 'On the tonic', 'On the highest note', 'On a passing tone'],
      answer: 1,
      why: 'The question ends open, often on V. The answer closes it by coming home to the tonic.',
    },
    {
      prompt: 'A note steps up from a chord tone and back down to it. What is it?',
      options: ['A passing tone', 'A neighbor tone', 'A leap', 'A cadence'],
      answer: 1,
      why: 'A neighbor tone steps away from a chord tone and returns to it. A passing tone carries on to a different chord tone.',
    },
  ],
}
