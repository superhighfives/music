import type { Chapter } from '~/theory/content/types'

export const syncopation: Chapter = {
  id: 'syncopation',
  title: 'Syncopation and groove',
  summary: 'Off-beats, anticipation, swing and feel.',
  minutes: 20,
  cards: [
    {
      id: 'syncopation',
      kind: 'concept',
      title: 'Syncopation',
      body: ['*Syncopation* puts the emphasis where the ear doesn’t expect it: on a weak beat, or between beats on an “&”. It’s what makes a rhythm feel like it’s pushing or dancing instead of marching.'],
    },
    {
      id: 'off-beats',
      kind: 'pattern',
      title: 'Playing the off-beats',
      body: ['Count “1 & 2 & 3 & 4 &” and play only the *&*s. That’s the off-beat, the chop of a ska or reggae guitar. The beat is still there; you just leave it out.'],
    },
    {
      id: 'three-three-two',
      kind: 'pattern',
      title: '3 + 3 + 2',
      body: ['Split eight eighth notes into groups of *3 + 3 + 2* and accent the start of each: notes on 1, the & of 2, and 4. This rhythm, the *tresillo*, sits under Latin music, pop and dance music everywhere.'],
    },
    {
      id: 'anticipation',
      kind: 'tip',
      title: 'Anticipation',
      body: ['Move a note or chord change an eighth *early*, onto the & of 4 before the bar it belongs to. It’s called an *anticipation* or push, and it gives a song forward motion.'],
    },
    {
      id: 'swing',
      kind: 'concept',
      title: 'Swing',
      body: ['In *swing*, pairs of eighth notes are played long-short instead of even, close to two-thirds and one-third of the beat. Jazz, blues and shuffles are written in plain eighths but played swung.'],
    },
    {
      id: 'feel',
      kind: 'tip',
      title: 'Feel lives between the grid lines',
      body: ['Play slightly *behind* the beat and a groove sounds laid back; slightly *ahead* and it sounds urgent. Ghost notes, quiet in-between hits, fill a groove out. Perfect quantizing can remove all of this.'],
    },
  ],
  check: [
    {
      prompt: 'What is syncopation?',
      options: ['Playing faster than the beat', 'Emphasis on weak beats or between beats', 'Changing the time signature', 'Playing exactly on every beat'],
      answer: 1,
      why: 'Syncopation shifts the emphasis away from the strong beats, onto weak beats and “&”s.',
    },
    {
      prompt: 'In “1 & 2 & 3 & 4 &”, where are the off-beats?',
      options: ['On 1 and 3', 'On 2 and 4', 'On each “&”', 'On 1 only'],
      answer: 2,
      why: 'The off-beats fall halfway between the beats, on each “&”.',
    },
    {
      prompt: 'How does the 3 + 3 + 2 rhythm group eight eighth notes?',
      options: ['Into two groups of four', 'Into groups of 3, 3 and 2', 'Into four pairs', 'Into eight singles'],
      answer: 1,
      why: '3 + 3 + 2 = 8. The accents land on 1, the & of 2, and 4.',
    },
    {
      prompt: 'How are swung eighth notes played?',
      options: ['Evenly', 'Long-short', 'Short-long', 'Twice as fast'],
      answer: 1,
      why: 'Each pair is long-short, close to two-thirds of the beat then one-third.',
    },
    {
      prompt: 'A chord change lands on the & of 4, an eighth before the bar it belongs to. What is that called?',
      options: ['A cadence', 'An anticipation', 'A backbeat', 'A triplet'],
      answer: 1,
      why: 'Arriving early is an anticipation, or push. It pulls the music forward into the next bar.',
    },
  ],
}
