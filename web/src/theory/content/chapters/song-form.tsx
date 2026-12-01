import type { Chapter } from '~/theory/content/types'

type Block = { label: string; bars: number; kind: 'verse' | 'chorus' | 'bridge' | 'other' }

const FORMS: { name: string; blocks: Block[] }[] = [
  {
    name: 'Verse–chorus',
    blocks: [
      { label: 'Intro', bars: 4, kind: 'other' },
      { label: 'Verse', bars: 8, kind: 'verse' },
      { label: 'Pre', bars: 4, kind: 'other' },
      { label: 'Chorus', bars: 8, kind: 'chorus' },
      { label: 'Verse', bars: 8, kind: 'verse' },
      { label: 'Pre', bars: 4, kind: 'other' },
      { label: 'Chorus', bars: 8, kind: 'chorus' },
      { label: 'Bridge', bars: 8, kind: 'bridge' },
      { label: 'Chorus', bars: 8, kind: 'chorus' },
      { label: 'Chorus', bars: 8, kind: 'chorus' },
    ],
  },
  {
    name: 'AABA',
    blocks: [
      { label: 'A', bars: 8, kind: 'verse' },
      { label: 'A', bars: 8, kind: 'verse' },
      { label: 'B', bars: 8, kind: 'bridge' },
      { label: 'A', bars: 8, kind: 'verse' },
    ],
  },
  {
    name: 'Strophic',
    blocks: [
      { label: 'Verse', bars: 12, kind: 'verse' },
      { label: 'Verse', bars: 12, kind: 'verse' },
      { label: 'Verse', bars: 12, kind: 'verse' },
    ],
  },
]

const FILL: Record<Block['kind'], string> = { verse: 'var(--cool-soft)', chorus: 'var(--lit)', bridge: 'var(--lit-soft)', other: 'var(--surface)' }

/** Common song forms as rows of blocks, each as wide as its section is long. */
export function FormMap() {
  const x0 = 110
  const scale = 7
  const row = 50
  const width = x0 + 80 * scale + 8
  return (
    <figure className="fig">
      <svg viewBox={`0 0 ${width} ${FORMS.length * row}`} role="img" aria-labelledby="formT">
        <title id="formT">
          Three song forms as blocks. Verse–chorus: intro, verse, pre-chorus, chorus, verse, pre-chorus, chorus, bridge, chorus, chorus. AABA: four
          eight-bar sections, the third a bridge. Strophic: the same verse three times.
        </title>
        {FORMS.map((f, i) => {
          let x = x0
          return (
            <g key={f.name}>
              <text x={0} y={i * row + 27} style={{ font: '600 13px var(--sans)', fill: 'var(--ink)' }}>
                {f.name}
              </text>
              {f.blocks.map((b, j) => {
                const w = b.bars * scale
                const bx = x
                x += w
                return (
                  <g key={j}>
                    <rect
                      x={bx + 1}
                      y={i * row + 8}
                      width={w - 2}
                      height={30}
                      rx={4}
                      style={{ fill: FILL[b.kind], stroke: b.kind === 'other' ? 'var(--line-strong)' : b.kind === 'verse' ? 'var(--cool)' : 'var(--lit)', strokeWidth: 1 }}
                    />
                    <text
                      x={bx + w / 2}
                      y={i * row + 27}
                      textAnchor="middle"
                      style={{ font: '500 11px var(--sans)', fill: b.kind === 'chorus' ? '#fff' : 'var(--ink)' }}
                    >
                      {b.label}
                    </text>
                  </g>
                )
              })}
            </g>
          )
        })}
      </svg>
      <figcaption>Each block's width is its length in bars. Choruses in orange, verses in blue, bridges in a softer orange.</figcaption>
    </figure>
  )
}

export const songForm: Chapter = {
  id: 'song-form',
  title: 'Song form',
  summary: 'Verses, choruses, bridges and phrase lengths.',
  minutes: 15,
  cards: [
    {
      id: 'sections',
      kind: 'concept',
      title: 'The sections of a song',
      body: ['*Verses* tell the story: the same music with new words each time. The *chorus* is the hook: the same music and the same words. A *pre-chorus* builds from verse to chorus, and a *bridge* brings something new, usually once.'],
    },
    {
      id: 'verse-chorus',
      kind: 'pattern',
      title: 'Verse–chorus form',
      body: ['The most common pop form: *verse, chorus, verse, chorus, bridge, chorus*, often with an intro, pre-choruses and an outro. Each return of the chorus feels earned because the verse has built toward it.'],
    },
    {
      id: 'aaba',
      kind: 'pattern',
      title: 'AABA form',
      body: ['Four sections, usually eight bars each: a main section *A* twice, a contrasting bridge *B*, then *A* again. It’s the form of many standards, including “Over the Rainbow”.'],
    },
    {
      id: 'phrases',
      kind: 'tip',
      title: 'Think in 4s and 8s',
      body: ['Most sections are *4, 8 or 16 bars*. The ear expects these lengths, so cutting a bar or adding one is a strong effect: it makes a section feel rushed or stretched.'],
    },
    {
      id: 'contrast',
      kind: 'tip',
      title: 'Make the chorus different',
      body: ['A chorus stands out when something changes: a higher melody, a different rhythm, fuller arrangement, or a different starting chord. Starting the verse on vi and the chorus on I, or the other way round, is a classic contrast.'],
    },
  ],
  check: [
    {
      prompt: 'Which section usually has the same words every time it comes back?',
      options: ['The verse', 'The chorus', 'The bridge', 'The intro'],
      answer: 1,
      why: 'Verses change their words; the chorus repeats words and music. That’s why it’s the part people remember.',
    },
    {
      prompt: 'In AABA form, what is the B section?',
      options: ['A second verse', 'The bridge, a contrasting section', 'An instrumental solo', 'A key change'],
      answer: 1,
      why: 'B brings contrast between the A sections. It’s often called the bridge or the middle eight.',
    },
    {
      prompt: 'What is the main job of a pre-chorus?',
      options: ['To tell the story', 'To build into the chorus', 'To end the song', 'To change key'],
      answer: 1,
      why: 'A pre-chorus raises the energy between verse and chorus, so the chorus lands harder.',
    },
    {
      prompt: 'How long are most song sections?',
      options: ['3 or 5 bars', '4, 8 or 16 bars', 'Always 12 bars', 'Any length, equally often'],
      answer: 1,
      why: 'Phrases group in 4s and 8s, the way beats group in bars. Other lengths happen, but they stand out.',
    },
    {
      prompt: 'A song repeats the same music for every verse, with no chorus. What form is it?',
      options: ['Verse–chorus', 'AABA', 'Strophic', 'Through-composed'],
      answer: 2,
      why: 'Strophic form repeats one section with new words. Many folk songs, hymns and 12-bar blues work this way.',
    },
  ],
}
