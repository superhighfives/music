import type { Chapter } from '~/theory/content/types'

export const counterpoint: Chapter = {
  id: 'counterpoint',
  title: 'Counterpoint',
  summary: 'Independent lines that fit: species counterpoint for writers.',
  minutes: 25,
  cards: [
    {
      id: 'what',
      kind: 'concept',
      title: 'Counterpoint',
      body: ['*Counterpoint* is two or more melodies at once, each one worth hearing on its own, that together make good harmony. Bach is its master, but every bass line that answers a vocal is counterpoint too.'],
    },
    {
      id: 'motion',
      kind: 'pattern',
      title: 'Four kinds of motion',
      body: [
        '*Parallel*: both voices move the same way by the same interval. *Similar*: the same way, by different intervals.',
        '*Contrary*: opposite ways. *Oblique*: one moves, one holds. Contrary motion makes voices sound the most independent.',
      ],
    },
    {
      id: 'consonance',
      kind: 'pattern',
      title: 'Consonance and dissonance',
      body: [
        '*Perfect consonances*: unison, 5th, octave. *Imperfect consonances*: 3rds and 6ths.',
        '*Dissonances*: 2nds, 7ths, the tritone, and in two voices a 4th above the bass. Counterpoint controls where dissonance goes, and how it resolves.',
      ],
    },
    {
      id: 'first-species',
      kind: 'pattern',
      title: 'First species rules',
      body: ['One note against one. Use only consonances. Start and end on a perfect consonance. Favor 3rds and 6ths in between. Prefer contrary motion. Never move in parallel 5ths or octaves.'],
    },
    {
      id: 'suspension',
      kind: 'concept',
      title: 'The suspension',
      body: ['Hold a note while the chord under it changes, so it clashes, then let it fall a step to resolve. That’s a *suspension*, like the 4–3: a 4th above the bass that sinks to the 3rd. It’s tension and release in a single voice.'],
    },
    {
      id: 'for-writers',
      kind: 'tip',
      title: 'Counterpoint in a song',
      body: ['Write the bass line against the melody, not just under the chords: when the melody rises, let the bass fall. A countermelody in strings or synths works the same way: move when the vocal holds, and hold when it moves.'],
    },
  ],
  check: [
    {
      prompt: 'Two voices move in opposite directions. What kind of motion is that?',
      options: ['Parallel', 'Similar', 'Contrary', 'Oblique'],
      answer: 2,
      why: 'Contrary motion: one goes up while the other comes down. It keeps the voices most independent.',
    },
    {
      prompt: 'Which intervals are perfect consonances?',
      options: ['3rds and 6ths', 'Unison, 5th and octave', '2nds and 7ths', '4ths and tritones'],
      answer: 1,
      why: 'Unisons, 5ths and octaves are the perfect consonances. 3rds and 6ths are the imperfect ones.',
    },
    {
      prompt: 'Which interval is a dissonance?',
      options: ['Major 3rd', 'Minor 6th', 'Major 2nd', 'Perfect 5th'],
      answer: 2,
      why: '2nds and 7ths are dissonant. 3rds, 6ths and 5ths are consonant.',
    },
    {
      prompt: 'In first species counterpoint, which of these is NOT allowed?',
      options: ['Starting on an octave', 'A 6th followed by a 3rd', 'Parallel 5ths', 'Contrary motion'],
      answer: 2,
      why: 'Parallel 5ths and octaves are forbidden: the two voices blur into one.',
    },
    {
      prompt: 'How does a 4–3 suspension resolve?',
      options: ['The 4th rises to the 5th', 'The 4th falls a step to the 3rd', 'The bass moves up a 4th', 'It doesn’t resolve'],
      answer: 1,
      why: 'The held 4th clashes with the bass, then falls a step to the 3rd: tension, then release.',
    },
  ],
}
