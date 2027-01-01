// Each download below is /plugins/<id>.<extension>. src/pages/plugins/[file].ts redirects it to the
// file in the newest release, so the ids must match the release tags.
// Each screenshot is a WebP in public/plugins/: the window or device from Live that the card describes.
// width and height are its size in pixels, captured at 2x.

type Shot = { src: string; alt: string; width: number; height: number }

/**
 * The live art behind a plug-in's window: Paper's grain gradient (`grain`), dithered warp (`dither`) or
 * drifting dots (`orbit`), drawn in `colors` on `back`. A dither cover draws only its first color. The colors
 * are fixed, not the theme's, so the art looks the same in light and dark.
 */
export type Cover = { shader: 'grain' | 'dither' | 'orbit'; back: string; colors: string[] }

/**
 * One card on /plugins. `how` is how to use it. A `how` with "→" in it is a path through Live's menus, and the
 * card shows each step as a menu item. `tags` are short facts: formats, needs, or what it writes. `hue` is an
 * OKLCH hue that colors the card's tags and button, to match its art. Without it, they are the page's blue.
 */
export type Item = { id: string; name: string; about: string; how: string; tags: string[]; shot: Shot; cover?: Cover; hue?: number }

/** Apps for macOS, as /plugins lists them. Each download is a .dmg. */
export const APPS: ReadonlyArray<Item> = [
  {
    id: 'indigo',
    name: 'Indigo',
    about:
      "A menu bar app that plays Live from Ableton Move, with the pads lit in Live's key. Move can be plugged into another Mac than the one Live runs on: run Indigo on both, and they find each other.",
    how: 'Open the .dmg and drag Indigo to Applications. For the key, drop its Live device on any MIDI track.',
    tags: ['Menu bar app', 'Ableton Move', 'macOS 13+', 'Apple silicon and Intel'],
    shot: { src: '/plugins/indigo-app.webp', alt: "The Indigo panel on the Mac with Move, connected to Move and the Mac with Live, in C major from Live, with a C major chord held on the pads", width: 640, height: 760 },
    cover: { shader: 'orbit', back: '#0c0a24', colors: ['#312e81', '#4f46e5', '#818cf8', '#c7d2fe'] },
    hue: 275,
  },
]

/** Plug-ins for any host, as /plugins lists them. Each download is a .dmg. */
export const PLUGINS: ReadonlyArray<Item> = [
  {
    id: 'chord-name',
    name: 'Chord Name',
    about:
      'The same chord names as a VST3 and AU instrument, an experimental Logic MIDI FX, and an app that works without Live. It sends on the MIDI it gets. In Live, use the Max for Live device below to put it in front of an instrument.',
    how: 'Open the .dmg and drag the app or a plug-in to its folder.',
    tags: ['VST3', 'AU', 'Logic MIDI FX (experimental)', 'App', 'macOS 12+', 'Apple silicon and Intel'],
    shot: { src: '/plugins/chord-name-plugin.webp', alt: 'The Chord Name VST3 window in Live, naming the Am7 chord a clip plays, in A minor, with F maj7, G7 and D m7 to try next', width: 880, height: 694 },
    cover: { shader: 'dither', back: '#0b1a1e', colors: ['#7fdbe6'] },
    hue: 200,
  },
  {
    id: 'amber',
    name: 'Amber',
    about:
      'An ambient noise maker. Play a chord and drones swell up on it, with colored noise, tape hiss, crackle and found sounds around them, through tape wow, an echo and a reverb. Every sound is made in code, and its controls sit in four banks for Push.',
    how: 'Open the .dmg and drag the app or a plug-in to its folder. In Live, put it on a MIDI track and play.',
    tags: ['VST3', 'AU', 'App', '13 presets', 'macOS 12+', 'Apple silicon and Intel'],
    shot: { src: '/plugins/amber-plugin.webp', alt: "The Amber VST3 window in Live, playing Fmaj7 and suggesting G7, Cmaj7 and Dm7 next, with its controls in four banks", width: 1280, height: 1438 },
    cover: { shader: 'grain', back: '#120a04', colors: ['#3d1c06', '#b5560f', '#f2a33a', '#ffd88a'] },
    hue: 65,
  },
]

/** Max for Live devices, as /plugins lists them. Each download is an .amxd. */
export const DEVICES: ReadonlyArray<Item> = [
  {
    id: 'chord-name',
    name: 'Chord Name',
    about: 'Shows the notes you hold and their chord name, such as Am7/E, named the same way as the Chords page.',
    how: 'Drag it onto a MIDI track, before the instrument.',
    tags: ['Max MIDI effect', 'Shows the held notes'],
    shot: { src: '/plugins/chord-name-device.webp', alt: 'The Chord Name device in Live, before Electric, naming the held notes E·A·C·G as Am7/E', width: 1210, height: 376 },
    hue: 200,
  },
]

/** The Ableton Live Extensions, as /plugins lists them. Each download is an .ablx. The name is the window's title. */
export const EXTENSIONS: ReadonlyArray<Item> = [
  {
    id: 'chords',
    name: 'Chords',
    tags: ['Arrangement clip', 'Remembers your sections'],
    about:
      'Every diatonic chord in a key as a grid. Click chords into named sections, then write one onto the Arrangement as a MIDI clip.',
    how: 'Right-click a MIDI track → Extensions → Map Chords…',
    shot: { src: '/plugins/chords.webp', alt: 'The Chords window in Live: the chords in C major as a grid, with C, Am, F and G in the Verse section', width: 1440, height: 1096 },
  },
  {
    id: 'progressive',
    name: 'Progressive',
    tags: ['Session clips', 'Arrangement row'],
    about: 'Famous chord progressions, like I–V–vi–IV, ii–V–I and the 12-bar blues, in any key or mode as MIDI clips.',
    how: 'Right-click a MIDI track → Extensions → Generate Progressions…',
    shot: { src: '/plugins/progressive.webp', alt: 'The Progressive window in Live, with the Pop axis progression I–V–vi–IV in C major', width: 960, height: 1316 },
  },
  {
    id: 'ambient',
    name: 'Ambient',
    tags: ['8 generators', 'Tracks, scenes and effects'],
    about:
      'Ambient soundscapes as looping MIDI clips: phasing pads, evolving chords, shimmer, drums and bass, or a Push-ready rig that ties them together.',
    how: 'Right-click a MIDI track → Extensions → Generate Ambient…',
    shot: { src: '/plugins/ambient.webp', alt: 'The Ambient window in Live, with the Drift generator in C Ionian, four layers and quartal voicing', width: 920, height: 1456 },
  },
  {
    id: 'reverse-midi',
    name: 'Reverse MIDI',
    tags: ['One undo step'],
    about: 'Reverses the timing of every note in a MIDI clip, as one undo step.',
    how: 'Right-click a MIDI clip → Extensions → Reverse Notes',
    shot: { src: '/plugins/reverse-midi.webp', alt: "A MIDI clip's menu in Live, open at Extensions → reverse-midi: Reverse Notes", width: 826, height: 834 },
  },
]

/**
 * Each download file, and the release tag prefix it comes from. Extensions are tagged ableton/<id>-<version>.
 * Chord Name's plugin and Max device share one release, tagged chord-name-<version>.
 */
export const DOWNLOADS: ReadonlyMap<string, string> = new Map([
  ...EXTENSIONS.map((x) => [`${x.id}.ablx`, `ableton/${x.id}-`] as const),
  ...DEVICES.map((x) => [`${x.id}.amxd`, `${x.id}-`] as const),
  ...PLUGINS.map((x) => [`${x.id}.dmg`, `${x.id}-`] as const),
  ...APPS.map((x) => [`${x.id}.dmg`, `${x.id}-`] as const),
])
