import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the keyboard chapter's cards, by card id. */
export const keyboard: Lessons = {
  alphabet: [
    { h: 'Why only seven letters' },
    {
      p: 'Seven letters are enough because most music is built from *seven-note scales*, and the white keys are one of them. The other five keys in each octave get their names by borrowing from the white keys beside them, which is the next chapter. So the letters aren’t a limit; they’re a frame.',
    },
    {
      p: 'Counting usually starts from *C*, not A. The white keys from C to C make the major scale, the sound most Western music is measured against, so C is the natural place to begin.',
    },
    {
      keys: {
        notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
        caption: 'The white keys from C4 up to C5. Eight keys, seven letters: the eighth is C again.',
      },
    },
    { h: 'Letters are steps' },
    {
      p: 'Moving to the next letter means moving to the next white key. That’s how most melodies move: by small steps up and down the alphabet, with the occasional leap. Melodies go down as often as up, so the alphabet backwards matters just as much: *G F E D C*.',
    },
    {
      roll: {
        chords: ['C4', 'D4', 'E4', 'F4', 'G4', 'F4', 'E4', 'D4', 'C4'],
        names: ['C', 'D', 'E', 'F', 'G', 'F', 'E', 'D', 'C'],
        beats: [1, 1, 1, 1, 2, 1, 1, 1, 2],
        caption: 'Up the alphabet from C to G and back down. Each column is the next letter, and the next white key.',
      },
    },
    {
      p: 'Skipping a letter skips a key. *C, E, G* skips D and F, and those three played together are a C major chord. You’ll build every chord in this book that way, by skipping letters.',
    },
    {
      try: [
        'Play the white keys from C up to the next C, saying each letter aloud.',
        'Now go back down, saying *C B A G F E D C*. It’s harder than it sounds; keep at it until it’s as easy as going up.',
        'Play C, E and G together. Then try D, F, A and E, G, B: the same skip-a-letter shape, three new chords.',
      ],
    },
  ],

  'find-c': [
    { h: 'Why the black keys group up' },
    {
      p: 'There’s a black key between two white keys only where there’s room for an extra note. Between *E and F*, and between *B and C*, there isn’t. Those two gaps split the five black keys into a group of two and a group of three, and the pattern repeats every octave.',
    },
    {
      keys: {
        notes: ['C4', 'C#4', 'D#4', 'F4', 'F#4', 'G#4', 'A#4'],
        labels: ['C', '2', '2', 'F', '3', '3', '3'],
        mark: ['C', 'F'],
        caption: 'Blue: the two landmarks. C sits just left of the group of two, F just left of the group of three.',
      },
    },
    { h: 'Walking out from a landmark' },
    {
      list: [
        '*D* sits between the two black keys. *E* is just right of them.',
        '*G* sits between the first and second keys of the three. *A* is between the second and third.',
        '*B* is just right of the three, and then C comes round again.',
      ],
    },
    {
      p: 'Once you see C and F, no white key is more than two steps from one of them. That’s why players find notes by shape, not by counting from the bottom of the keyboard. The same goes for a small MIDI controller: whatever octave it’s set to, the twos and threes tell you where C is.',
    },
    {
      keys: {
        notes: ['C4', 'F4', 'C5', 'F5'],
        mark: ['C'],
        caption: 'Two octaves, two Cs and two Fs. The pattern of twos and threes makes every octave look the same.',
      },
    },
    {
      try: [
        'Close your eyes and run a finger along the black keys until you feel a group of two. The white key just left of it is C. Open your eyes and check.',
        'Play every C on your keyboard, low to high. Then every F.',
        'Now find every E (right of the two) and every B (right of the three). Those are the notes just before C and F.',
      ],
    },
  ],

  octave: [
    { h: 'Why it sounds like the same note' },
    {
      p: 'A note isn’t one pure frequency. Play A3 and you also hear, quietly, 440, 660, 880 vibrations a second and more: its *overtones*. A4, at 440, lines up exactly with those. The higher note adds almost nothing the lower one didn’t already contain, so your ear hears them as one note at two heights.',
    },
    {
      keys: {
        notes: ['A3', 'A4'],
        labels: ['220', '440'],
        caption: 'A3 and A4, twelve keys apart. Each A vibrates twice as fast as the one below: 110, 220, 440, 880 and so on.',
      },
    },
    {
      p: 'That’s also why music needs only twelve names. Any higher or lower note is one of the twelve again, at another height.',
    },
    { h: 'Octaves in real music' },
    {
      list: [
        '*Doubling a melody* an octave up or down makes it bigger and stronger without adding any new harmony. Piano players do it with both hands; producers layer a synth an octave above a vocal.',
        '*Men and women singing “the same” tune* are usually an octave apart, and nobody hears it as two different melodies.',
        '*Octave bass lines* jump between a low note and the one an octave above. They’re the engine of disco and a lot of dance music.',
      ],
    },
    {
      roll: {
        chords: ['C3', 'C4', 'C3', 'C4', 'F3', 'F4', 'F3', 'F4', 'G3', 'G4', 'G3', 'G4', 'C3', 'C4', 'C3', 'C4'],
        names: ['C', '', '', '', 'F', '', '', '', 'G', '', '', '', 'C', '', '', ''],
        beats: 0.5,
        caption: 'An octave bass line: each note bounces between a low C, F or G and the same letter an octave up.',
      },
    },
    {
      try: [
        'Play C4 and C5 together. Then play C4 and B4 together. Hear how the octave melts into one sound and the other pair grinds.',
        'Play a simple tune with your right hand, then play it again with your left hand an octave lower, both together.',
        'Play the octave bass line above at a steady pace and feel how much motion two notes can make.',
      ],
    },
    {
      aside: 'In the MIDI Note Editor, select some notes and press Shift and the Up or Down arrow key to move them an octave. It’s the quickest way to double a part: duplicate the notes, then shift the copy up.',
      label: 'In Live',
    },
  ],

  'middle-c': [
    { h: 'Why the numbers change at C' },
    {
      p: 'Octave numbers count from C, the same place the white keys start their scale. So every octave runs *C up to B*, and the number goes up when you reach the next C. That’s the one thing to remember: B3 and C4 are neighbors, but B3 belongs to the octave below.',
    },
    {
      keys: {
        notes: ['A3', 'B3', 'C4', 'D4', 'E4'],
        labels: ['A3', 'B3', 'C4', 'D4', 'E4'],
        mark: ['C'],
        caption: 'Walking up through middle C: the number changes at C, not at A.',
      },
    },
    {
      p: 'A full piano has 88 keys, from A0 at the bottom to C8 at the top. The first three keys sit below the lowest C, so middle C is the fourth C from the bottom: C1, C2, C3, *C4*.',
    },
    { h: 'Where it sits in music' },
    {
      p: 'Middle C is roughly where the left hand and right hand meet on a piano, and it’s the dividing line of written music, as the staff chapter shows. Most melodies, sung or played, sit just above it; most bass lines sit an octave or two below.',
    },
    {
      roll: {
        chords: ['C3', 'E3', 'G3', 'B3', 'C4', 'E4', 'G4', 'B4', 'C5'],
        names: ['C3', '', '', 'B3', 'C4', '', '', 'B4', 'C5'],
        beats: 1,
        mark: ['C'],
        caption: 'Up from C3 to C5. Blue marks each C, where the octave number goes up: B3 then C4, B4 then C5.',
      },
    },
    {
      try: [
        'Find middle C on your keyboard: the C nearest the middle, usually close to the brand name.',
        'Play down from it, C4 B3 A3, and say the names with their numbers. Then up: C4 D4 E4.',
        'Play every C on the keyboard and name each one, C1 up to C7 or as far as your keys go.',
      ],
    },
    {
      aside: 'Live names middle C *C3*, not C4: the piano roll labels MIDI note 60 one octave lower than this book does. It’s the same key and the same sound. When a tutorial says “C3” about Live, it usually means middle C.',
      label: 'In Live',
    },
  ],
}
