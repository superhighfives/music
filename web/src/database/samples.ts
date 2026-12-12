import type { Entry } from './types'

/** Sample packs in the studio. Facts from each maker's product page and manual. */
export const SAMPLES: Entry[] = [
  {
    id: 'goldbaby-tape-drum-machine-collection',
    title: 'Goldbaby Tape Drum Machine Collection',
    kind: 'samples',
    tools: ['Goldbaby Tape Drum Machine Collection'],
    summary: 'Vintage drum machines from the ’70s to the ’90s, recorded through tape machines and hardware tape emulations.',
    what: 'Goldbaby recorded 55 drum machines, from the CR-78, LinnDrum and Drumulator to the TR-707, RX5 and RZ-1, through real tape machines and hardware tape emulations. The pack has 7,000 24-bit WAV samples and 325 loops in REX and WAV. Its Ableton Live version installs as a Live Pack with 60 Drum Racks, 43 chromatic Simpler drum patches and 60 demo patterns. There are far more samples than the kits use, so you can build your own kits from the rest.',
    useFor: [
      'Drum machine kits with the grain of tape',
      'Kicks and toms to play chromatically',
      'Swapping kits under the same pattern',
      'Building kits of your own from the spare samples',
    ],
    example: {
      title: 'Hear three decades of drum machines under one pattern',
      steps: [
        'In the browser, open Packs → TDMC_Live → Drum Racks and drag CR78 onto a MIDI track.',
        'Play or draw a 1-bar pattern: kick, snare and closed hat.',
        'Drag LM1 onto the same track to replace the rack, and play the clip again.',
        'Try Drumulator and RX5 next, and keep the kit that suits the track.',
      ],
    },
    aliases: [
      'goldbaby',
      'tdmc',
      'tape drum machines',
      'vintage drum machine samples',
      'drum machine pack',
      'cr78',
      'linndrum',
      'drumulator',
      'tape drums',
      'retro drums',
      'old drum machines',
    ],
    related: ['drum-rack', 'simpler', 'tuned-drums', 'lo-fi-style', 'drum-buss'],
    lessons: ['drums.rack', 'drums.kick', 'drums.glue', 'sampling.simpler'],
    source: { label: 'Goldbaby Tape Drum Machine Collection', href: 'https://www.goldbaby.co.nz/tdmc.html' },
  },
]
