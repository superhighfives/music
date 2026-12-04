import type { Entry } from './types'

/** The site's own Live Extensions. Facts from EXTENSIONS in ~/extensions and the /plugins page. */

const TOOL = 'Extensions: ambient, chords, progressive, reverse-midi'
const SOURCE = { label: 'Extensions on this site', href: 'https://music.charliegleason.com/plugins' }

export const EXTENSIONS_DB: Entry[] = [
  {
    id: 'ext-chords',
    title: 'Chords (Extension)',
    kind: 'device',
    tools: [TOOL],
    summary: 'Every diatonic chord in a key as a grid, written onto the Arrangement as a MIDI clip.',
    what: 'Chords shows every diatonic chord in a key as a grid. Click chords into named sections, such as a verse and a chorus. Then write a section onto the Arrangement as a MIDI clip. Open it from a MIDI track’s context menu.',
    useFor: ['Sketching a progression in a new key', 'Writing a verse and chorus as separate clips', 'Learning which chords belong to a key'],
    example: {
      title: 'Write a verse progression',
      steps: [
        'Right-click a MIDI track and choose Map Chords….',
        'Choose the key of the song.',
        'Click four chords from the grid into a section named Verse.',
        'Write the section onto the Arrangement as a MIDI clip.',
      ],
    },
    aliases: ['chord grid', 'diatonic chords', 'chord progression', 'map chords', 'write chords', 'key', 'extension'],
    related: ['ext-progressive', 'chord-o-mat-3'],
    source: SOURCE,
  },
  {
    id: 'ext-progressive',
    title: 'Progressive (Extension)',
    kind: 'device',
    tools: [TOOL],
    summary: 'Famous chord progressions, like I–V–vi–IV and ii–V–I, in any key or mode as MIDI clips.',
    what: 'Progressive writes well-known chord progressions as MIDI clips. They include I–V–vi–IV, ii–V–I and the 12-bar blues. Choose any key or mode, and the progression follows it.',
    useFor: ['A quick start for a song', 'Hearing a classic progression in a new mode', 'Reference progressions to change by ear'],
    example: {
      title: 'Start a song from I–V–vi–IV',
      steps: [
        'Right-click a MIDI track and choose Generate Progressions….',
        'Choose I–V–vi–IV and the key of the song.',
        'Generate the clip, then change one chord by ear.',
        'Reverse it with Reverse Notes for a B section.',
      ],
    },
    aliases: ['progressions', 'chord progression generator', 'i v vi iv', 'pop progression', '12 bar blues', 'ii v i', 'modes', 'extension'],
    related: ['ext-chords', 'ext-reverse-midi'],
    source: SOURCE,
  },
  {
    id: 'ext-ambient',
    title: 'Ambient (Extension)',
    kind: 'device',
    tools: [TOOL],
    summary: 'Ambient soundscapes as looping MIDI clips: pads, evolving chords, shimmer, drums, bass and a Push rig.',
    what: 'Ambient generates looping MIDI clips for ambient music. It makes phasing pads, evolving chords, shimmer, drums and bass, or a Push-ready rig that ties them together. Its Template tab builds a starting set with the drum rack and scenes in place.',
    useFor: ['A starting set for an ambient piece', 'Phasing pad loops of different lengths', 'A Push-ready rig to perform with'],
    example: {
      title: 'Build a vignette from the Template',
      steps: [
        'Right-click a MIDI track and choose Generate Ambient….',
        'Open the Template tab and generate the starting set.',
        'Play the scenes and keep the ones you like.',
        'Arrange them into a 2½-minute piece in the Arrangement.',
      ],
    },
    aliases: ['ambient', 'soundscape', 'generative', 'pads', 'phasing', 'drone', 'template', 'push', 'extension'],
    related: ['shimmer-reverb', 'magenta-realtime-2'],
    lessons: ['songs.vignette', 'scapes.live'],
    source: SOURCE,
  },
  {
    id: 'ext-reverse-midi',
    title: 'Reverse MIDI (Extension)',
    kind: 'device',
    tools: [TOOL],
    summary: 'Reverses the timing of every note in a MIDI clip, as one undo step.',
    what: 'Reverse MIDI flips the timing of every note in a MIDI clip, so the last note plays first. The change is one undo step. Open it from a MIDI clip’s context menu.',
    useFor: ['A B section from an A section', 'New melodies from old ones', 'Reverse-style chord swells'],
    example: {
      title: 'Turn a progression into a B section',
      steps: [
        'Duplicate the clip.',
        'Right-click the copy and choose Reverse Notes.',
        'Listen, then adjust any note that sounds wrong in the new order.',
      ],
    },
    aliases: ['reverse midi', 'reverse notes', 'retrograde', 'flip midi', 'backwards', 'extension'],
    related: ['ext-progressive'],
    source: SOURCE,
  },
]
