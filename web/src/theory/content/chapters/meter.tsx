import type { Chapter } from '~/theory/content/types'

/** Each meter's pulses across one bar, from strongest (3) to weakest (1). 6/8 is drawn in eighths, grouped in threes. */
const METERS = [
  { name: '4/4', note: 'Four beats', pulses: [3, 1, 2, 1] },
  { name: '3/4', note: 'Three beats', pulses: [3, 1, 1] },
  { name: '2/4', note: 'Two beats', pulses: [3, 1] },
  { name: '6/8', note: 'Two beats of three', pulses: [3, 1, 1, 2, 1, 1] },
]

/** One bar of each meter as dots, sized by how strong each pulse is. */
export function MeterMap() {
  const x0 = 150
  const w = 480
  const row = 48
  return (
    <figure className="fig">
      <svg viewBox={`0 0 ${x0 + w + 8} ${METERS.length * row + 4}`} role="img" aria-labelledby="meterT">
        <title id="meterT">
          Strong and weak pulses in one bar: 4/4 is strong, weak, medium, weak. 3/4 is strong, weak, weak. 2/4 is strong, weak. 6/8 is
          six eighths, strong on the first and medium on the fourth.
        </title>
        {METERS.map((m, i) => {
          const cell = w / m.pulses.length
          const y = i * row + 24
          return (
            <g key={m.name}>
              <text x={0} y={y - 2} style={{ font: '600 14px var(--sans)', fill: 'var(--ink)' }}>
                {m.name}
              </text>
              <text x={0} y={y + 14} style={{ font: '400 12px var(--sans)', fill: 'var(--muted)' }}>
                {m.note}
              </text>
              {m.pulses.map((p, j) => (
                <circle
                  key={j}
                  cx={x0 + j * cell + cell / 2}
                  cy={y}
                  r={4 + p * 4}
                  style={{
                    fill: p === 3 ? 'var(--lit)' : p === 2 ? 'var(--lit-soft)' : 'var(--cool-soft)',
                    stroke: p === 1 ? 'var(--cool)' : 'var(--lit)',
                    strokeWidth: 1,
                  }}
                />
              ))}
            </g>
          )
        })}
      </svg>
      <figcaption>Bigger dots are stronger beats. Each bar starts on the strongest one.</figcaption>
    </figure>
  )
}

export const meter: Chapter = {
  id: 'meter',
  title: 'Meter and time signatures',
  summary: 'Bars, strong and weak beats, 4/4, 3/4 and 6/8.',
  minutes: 15,
  cards: [
    {
      id: 'strong-weak',
      kind: 'concept',
      title: 'Strong and weak beats',
      body: [
        'Beats aren’t all equal. They fall into a repeating pattern of strong and weak, and that pattern is the *meter*.',
        'In 4/4 the pattern is *strong, weak, medium, weak*. Beat 1 is the strongest, and every bar starts on it.',
      ],
    },
    {
      id: 'time-signature',
      kind: 'pattern',
      title: 'Reading a time signature',
      body: [
        'The *top number* says how many beats are in a bar. The *bottom number* says which note value gets one beat: 4 for a quarter note, 8 for an eighth, 2 for a half.',
        'So 3/4 means three quarter-note beats in every bar.',
      ],
    },
    {
      id: 'three-four',
      kind: 'concept',
      title: 'Three to a bar',
      body: ['In *3/4*, every bar has three beats: strong, weak, weak. It’s the meter of the waltz, and of “Happy Birthday”.'],
    },
    {
      id: 'compound',
      kind: 'pattern',
      title: '6/8 is two beats, not six',
      body: [
        'A bar of *6/8* holds six eighth notes, grouped in two sets of three. You feel two beats, each one a dotted quarter.',
        '3/4 and 6/8 both fill a bar with six eighths. 3/4 is three beats split in two; 6/8 is two beats split in three.',
      ],
    },
    {
      id: 'backbeat',
      kind: 'listen',
      title: 'Listen for the backbeat',
      body: [
        'In most pop and rock, the snare drum hits on beats *2 and 4*, the weak beats. That’s the backbeat. Clap on 2 and 4 next time a song plays and you’ll find it.',
      ],
    },
  ],
  check: [
    {
      prompt: 'In 4/4, which beat is the strongest?',
      options: ['1', '2', '3', '4'],
      answer: 0,
      why: 'Every bar starts on its strongest beat. In 4/4, beat 3 is a little strong too, and 2 and 4 are weak.',
    },
    {
      prompt: 'What does the top number of a time signature tell you?',
      options: ['How many beats are in a bar', 'Which note gets one beat', 'How fast to play', 'Which key the music is in'],
      answer: 0,
      why: 'The top number counts the beats in a bar. The bottom number says which note value is one beat.',
    },
    {
      prompt: 'How many quarter notes fill a bar of 3/4?',
      options: ['2', '3', '4', '6'],
      answer: 1,
      why: 'The top number is 3 and the bottom number, 4, means a quarter note gets the beat: three quarters per bar.',
    },
    {
      prompt: 'How many beats do you feel in a bar of 6/8?',
      options: ['2', '3', '6', '8'],
      answer: 0,
      why: 'Six eighths, grouped in two sets of three. Each group is one beat, a dotted quarter long.',
    },
    {
      prompt: 'Which time signature is also written as a C?',
      options: ['2/4', '3/4', '4/4', '6/8'],
      answer: 2,
      why: '4/4 is called common time, and is often written as a C. A C with a line through it is cut time, 2/2.',
    },
  ],
}
