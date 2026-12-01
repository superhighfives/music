import type { Chapter } from '~/theory/content/types'

export const minorScales: Chapter = {
  id: 'minor-scales',
  title: 'Minor scales',
  summary: 'Natural, harmonic and melodic minor, and relative keys.',
  minutes: 20,
  cards: [
    {
      id: 'natural',
      kind: 'pattern',
      title: 'The natural minor pattern',
      body: [
        'The natural minor scale follows *W H W W H W W*. Play the white keys from A to A and you’ve played A natural minor.',
        'Its half steps fall between notes 2 and 3 and between 5 and 6, which is what makes it sound darker than major.',
      ],
    },
    {
      id: 'relative',
      kind: 'concept',
      title: 'Relative keys',
      body: [
        'Every major key shares its key signature with a minor key: its *relative minor*. C major and A minor both have no sharps or flats.',
        'The relative minor starts on the 6th note of the major scale, a minor 3rd below the tonic: G major and E minor, F major and D minor.',
      ],
    },
    {
      id: 'parallel',
      kind: 'concept',
      title: 'Parallel keys',
      body: [
        'C major and C minor share a tonic but not their notes. They’re *parallel* keys.',
        'To turn a major scale into natural minor, lower its *3rd, 6th and 7th* notes by a half step.',
      ],
    },
    {
      id: 'harmonic',
      kind: 'pattern',
      title: 'Harmonic minor raises the 7th',
      body: [
        'In *harmonic minor*, the 7th note is raised a half step, so it leads strongly up to the tonic, as it does in major. In A minor, G becomes G♯.',
        'That leaves a step and a half between notes 6 and 7, the sound many people hear as “exotic”.',
      ],
    },
    {
      id: 'melodic',
      kind: 'pattern',
      title: 'Melodic minor raises the 6th and 7th',
      body: [
        '*Melodic minor* raises both the 6th and the 7th, which smooths out harmonic minor’s wide gap. In A minor: F♯ and G♯.',
        'In classical music it comes back down as natural minor. In jazz it stays the same both ways.',
      ],
    },
    {
      id: 'third',
      kind: 'listen',
      title: 'Listen to the 3rd',
      body: ['Play C E G, then C E♭ G. Only one note moved, by a half step, but the first sounds bright and the second sad. The 3rd above the tonic is what tells your ear major or minor.'],
    },
  ],
  check: [
    {
      prompt: 'What is the relative minor of C major?',
      options: ['C minor', 'A minor', 'E minor', 'D minor'],
      answer: 1,
      why: 'A is the 6th note of C major. A minor uses the same notes, all white keys, starting on A.',
    },
    {
      prompt: 'Which step pattern is the natural minor scale?',
      options: ['W W H W W W H', 'W H W W H W W', 'W H W W W H W', 'H W W H W W W'],
      answer: 1,
      why: 'W H W W H W W, the pattern of the white keys from A to A.',
    },
    {
      prompt: 'G major has one sharp. Which minor key shares its signature?',
      options: ['G minor', 'D minor', 'E minor', 'B minor'],
      answer: 2,
      why: 'E is the 6th note of G major, a minor 3rd below G. E minor has one sharp, F♯.',
    },
    {
      prompt: 'Which note is different in A harmonic minor, compared with A natural minor?',
      options: ['F becomes F♯', 'G becomes G♯', 'C becomes C♯', 'B becomes B♭'],
      answer: 1,
      why: 'Harmonic minor raises the 7th, G, to G♯, so it leads up to A.',
    },
    {
      prompt: 'Which notes of C major do you lower to get C natural minor?',
      options: ['2, 3 and 6', '3, 6 and 7', '4, 6 and 7', 'Only 3'],
      answer: 1,
      why: 'Lower the 3rd, 6th and 7th: E, A and B become E♭, A♭ and B♭, the three flats of C minor.',
    },
  ],
}
