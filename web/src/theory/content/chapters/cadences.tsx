import type { Chapter } from '~/theory/content/types'

export const cadences: Chapter = {
  id: 'cadences',
  title: 'Cadences and function',
  summary: 'Tonic, predominant, dominant: tension and release.',
  minutes: 20,
  cards: [
    {
      id: 'functions',
      kind: 'concept',
      title: 'Three jobs for chords',
      body: [
        '*Tonic* chords feel like home: I, and its stand-ins vi and iii. *Predominant* chords lead away: IV and ii. *Dominant* chords build tension that wants home: V and vii°.',
        'A chord’s job depends on where it sits in the key, not on what it is.',
      ],
    },
    {
      id: 'cycle',
      kind: 'pattern',
      title: 'Home, away, tension, home',
      body: ['Most progressions follow the same path: *tonic → predominant → dominant → tonic*. I–IV–V–I and I–ii–V–I are the plainest versions, and the shape sits under countless songs.'],
    },
    {
      id: 'authentic',
      kind: 'pattern',
      title: 'Authentic cadence: V–I',
      body: ['The strongest ending is *V to I*, or V7 to I. It sounds final, like a period at the end of a sentence.'],
    },
    {
      id: 'plagal',
      kind: 'pattern',
      title: 'Plagal cadence: IV–I',
      body: ['*IV to I* is softer. It’s the “Amen” sung at the end of hymns, and a warm, gentle way to end a song.'],
    },
    {
      id: 'half',
      kind: 'pattern',
      title: 'Half cadence: ending on V',
      body: ['A phrase that stops *on V* sounds unfinished, like a comma or a question. The next phrase usually answers it by coming home.'],
    },
    {
      id: 'deceptive',
      kind: 'pattern',
      title: 'Deceptive cadence: V–vi',
      body: ['Set up V, then go to *vi* instead of I. The ear expects home and gets a minor chord that shares two of its notes. It’s a surprise that keeps the music going.'],
    },
  ],
  check: [
    {
      prompt: 'Which function does the ii chord usually have?',
      options: ['Tonic', 'Predominant', 'Dominant', 'None'],
      answer: 1,
      why: 'ii, like IV, leads away from home and toward V. Both are predominant chords.',
    },
    {
      prompt: 'A phrase ends V–I. Which cadence is it?',
      options: ['Plagal', 'Half', 'Authentic', 'Deceptive'],
      answer: 2,
      why: 'Dominant to tonic is an authentic cadence, the strongest and most final.',
    },
    {
      prompt: 'A phrase ends on the V chord. What kind of cadence is that?',
      options: ['Authentic', 'Half', 'Plagal', 'Deceptive'],
      answer: 1,
      why: 'Any phrase that stops on V is a half cadence. It sounds open, waiting for an answer.',
    },
    {
      prompt: 'The music goes V–vi when you expect V–I. What is that called?',
      options: ['A plagal cadence', 'A half cadence', 'A deceptive cadence', 'A modulation'],
      answer: 2,
      why: 'vi stands in for I. It shares two notes with I, so it’s close, but not home.',
    },
    {
      prompt: 'Which cadence is the “Amen” at the end of a hymn?',
      options: ['IV–I, plagal', 'V–I, authentic', 'I–V, half', 'V–vi, deceptive'],
      answer: 0,
      why: 'The “A-men” is two chords, IV then I: the plagal cadence.',
    },
  ],
}
