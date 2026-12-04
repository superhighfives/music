// Each download below is /plugins/<id>.<extension>. src/pages/plugins/[file].ts redirects it to the
// file in the newest release, so the ids must match the release tags.
// Each screenshot is a WebP in public/plugins/: the window or device from Live that the card describes.
// width and height are its size in pixels, captured at 2x.

type Shot = { src: string; alt: string; width: number; height: number }

/** Plug-ins for any host, as /plugins lists them. Each download is a .dmg. */
export const PLUGINS: ReadonlyArray<{ id: string; name: string; about: string; how: string; shot: Shot }> = [
  {
    id: 'chord-name',
    name: 'Chord Name',
    about:
      'The same chord names as a VST3 and AU instrument, and as an app that works without Live. It reads any MIDI device, and Move with no Live at all.',
    how: 'Open the .dmg and drag the app or a plug-in to its folder. Needs macOS 12 or later.',
    shot: { src: '/plugins/chord-name-plugin.webp', alt: 'The Chord Name VST3 window in Live, naming the Am7/E chord that a clip on its track plays', width: 880, height: 638 },
  },
]

/** Max for Live devices, as /plugins lists them. Each download is an .amxd. */
export const DEVICES: ReadonlyArray<{ id: string; name: string; about: string; how: string; shot: Shot }> = [
  {
    id: 'chord-name',
    name: 'Chord Name',
    about: 'Shows the notes you hold and their chord name, such as Am7/E, named the same way as the Chords page.',
    how: 'Drag it onto a MIDI track, before the instrument.',
    shot: { src: '/plugins/chord-name-device.webp', alt: 'The Chord Name device in Live, before Electric, naming the held notes E·A·C·G as Am7/E', width: 1210, height: 376 },
  },
]

/** The Ableton Live Extensions, as /plugins lists them. Each download is an .ablx. */
export const EXTENSIONS: ReadonlyArray<{ id: string; about: string; how: string; shot: Shot }> = [
  {
    id: 'chords',
    about:
      'Every diatonic chord in a key as a grid. Click chords into named sections, then write one onto the Arrangement as a MIDI clip.',
    how: 'Right-click a MIDI track → Extensions → Map Chords…',
    shot: { src: '/plugins/chords.webp', alt: 'The Chords window in Live: the chords in C major as a grid, with C, Am, F and G in the Verse section', width: 1440, height: 1096 },
  },
  {
    id: 'progressive',
    about: 'Famous chord progressions, like I–V–vi–IV, ii–V–I and the 12-bar blues, in any key or mode as MIDI clips.',
    how: 'Right-click a MIDI track → Extensions → Generate Progressions…',
    shot: { src: '/plugins/progressive.webp', alt: 'The Progressive window in Live, with the Pop axis progression I–V–vi–IV in C major', width: 960, height: 1316 },
  },
  {
    id: 'ambient',
    about:
      'Ambient soundscapes as looping MIDI clips: phasing pads, evolving chords, shimmer, drums and bass, or a Push-ready rig that ties them together.',
    how: 'Right-click a MIDI track → Extensions → Generate Ambient…',
    shot: { src: '/plugins/ambient.webp', alt: 'The Ambient window in Live, with the Drift generator in C Ionian, four layers and quartal voicing', width: 920, height: 1456 },
  },
  {
    id: 'reverse-midi',
    about: 'Reverses the timing of every note in a MIDI clip, as one undo step.',
    how: 'Right-click a MIDI clip → Extensions → Reverse Notes',
    shot: { src: '/plugins/reverse-midi.webp', alt: "A MIDI clip's menu in Live, open at Extensions → reverse-midi: Reverse Notes", width: 826, height: 834 },
  },
]
