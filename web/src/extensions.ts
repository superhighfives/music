// Each download below is /ableton/<id>.<extension>. src/pages/ableton/[file].ts redirects it to the
// file in the newest release, so the ids must match the release tags.

/** Plug-ins for any host, as /ableton lists them. Each download is a .dmg. */
export const PLUGINS = [
  {
    id: 'chord-name',
    name: 'Chord Name',
    about:
      'The same chord names as a VST3 and AU instrument, and as an app that works without Live. It reads any MIDI device, and Move with no Live at all.',
    how: 'Open the .dmg and drag the app or a plug-in to its folder. Needs macOS 12 or later.',
  },
]

/** Max for Live devices, as /ableton lists them. Each download is an .amxd. */
export const DEVICES = [
  {
    id: 'chord-name',
    name: 'Chord Name',
    about: 'Shows the notes you hold and their chord name, such as Am7/E, named the same way as the Chords page.',
    how: 'Drag it onto a MIDI track, before the instrument.',
  },
]

/** The Ableton Live Extensions, as /ableton lists them. Each download is an .ablx. */
export const EXTENSIONS = [
  {
    id: 'chords',
    about:
      'Every diatonic chord in a key as a grid. Click chords into named sections, then write one onto the Arrangement as a MIDI clip.',
    how: 'Right-click a MIDI track → Map Chords…',
  },
  {
    id: 'progressive',
    about: 'Famous chord progressions, like I–V–vi–IV, ii–V–I and the 12-bar blues, in any key or mode as MIDI clips.',
    how: 'Right-click a MIDI track → Generate Progressions…',
  },
  {
    id: 'ambient',
    about:
      'Ambient soundscapes as looping MIDI clips: phasing pads, evolving chords, shimmer, drums and bass, or a Push-ready rig that ties them together.',
    how: 'Right-click a MIDI track → Generate Ambient…',
  },
  {
    id: 'reverse-midi',
    about: 'Reverses the timing of every note in a MIDI clip, as one undo step.',
    how: 'Right-click a MIDI clip → Reverse Notes',
  },
]
