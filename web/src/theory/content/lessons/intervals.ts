import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the intervals chapter's cards, by card id. */
export const intervals: Lessons = {
  number: [
    {
      p: 'Why count letters instead of keys? Because the letters are what the staff shows. Each letter has its own line or space, so the number tells you how far apart two notes look on the page: a 3rd goes line to line or space to space, a 5th skips two lines. It also tells you how a chord is stacked. Triads are built from 3rds: C to E, then E to G.',
    },
    {
      roll: {
        chords: ['C4+D4', 'C4+E4', 'C4+F4', 'C4+G4', 'C4+A4', 'C4+B4', 'C4+C5'],
        names: ['2nd', '3rd', '4th', '5th', '6th', '7th', '8ve'],
        beats: 2,
        caption: 'Every number from a 2nd to an octave, each built on C. Only the top note moves.',
      },
    },
    { h: 'Same number, different sizes' },
    {
      p: 'The number gives a rough size, not an exact one. All of these are 3rds, because each spans three letters:',
    },
    {
      list: ['*C to E♭*: three half steps.', '*C to E*: four half steps.', '*C♯ to E*: three half steps.', '*D to F♯*: four half steps.'],
    },
    {
      p: 'The exact size is the interval’s *quality*, which the next card covers. For now, the number is a fast first guess, and it’s always right about the letters.',
    },
    { h: 'Past the octave' },
    {
      p: 'Keep counting past the octave and you get *compound* intervals. C up to the D above the next C is a 9th: an octave plus a 2nd. Add 7 to any simple interval to get its compound version, so a 3rd plus an octave is a 10th. You’ll meet 9ths, 11ths and 13ths again in chord names like Cadd9.',
    },
    {
      keys: {
        notes: ['C4', 'D4', 'D5'],
        labels: ['1', '2nd', '9th'],
        mark: ['D'],
        caption: 'From C4, D4 is a 2nd and D5 is a 9th. Same letter, an octave apart.',
      },
    },
    {
      try: [
        'Count the letters for C to A, D to F and E to C. You should get a 6th, a 3rd and a 6th.',
        'Play C with D just above it, then C with the D an octave higher. Hear how the 9th is far gentler than the 2nd.',
      ],
    },
  ],

  quality: [
    {
      p: 'Why are some intervals called perfect? Unisons, octaves, 5ths and 4ths have the simplest sound-wave ratios: 1:1, 2:1, 3:2 and 4:3. They blend so smoothly they sound almost like one note, and they come in only one natural size. The others come in two natural sizes, major and minor, and those two sizes give music most of its color.',
    },
    {
      roll: {
        chords: ['C4+E4', 'C4+Eb4', '-', 'C4+A4', 'C4+Ab4', '-', 'C4+B4', 'C4+Bb4'],
        names: ['M3', 'm3', '', 'M6', 'm6', '', 'M7', 'm7'],
        beats: [2, 2, 1, 2, 2, 1, 2, 2],
        mark: ['Eb', 'Ab', 'Bb'],
        caption: 'Major, then minor, three times. Each minor interval is the major one with the top note lowered a half step.',
      },
    },
    { h: 'Augmented and diminished' },
    {
      p: 'Push any interval one more half step past its natural sizes and it gets a new name. Above major or perfect, it’s *augmented*. Below minor or perfect, it’s *diminished*. The full ladder runs: diminished, minor, major, augmented for 2nds, 3rds, 6ths and 7ths; diminished, perfect, augmented for the rest.',
    },
    {
      keys: {
        notes: ['C4', 'Gb4', 'G4', 'G#4'],
        labels: ['1', 'd5', 'P5', 'A5'],
        mark: ['Gb', 'G#'],
        caption: 'Three kinds of 5th above C: diminished (G♭), perfect (G) and augmented (G♯).',
      },
    },
    { h: 'Where you meet them' },
    {
      p: 'You don’t have to go looking. The *augmented chord*, C E G♯, has an augmented 5th, and its tension is a staple of dreamy and dramatic film cues. The *diminished chord*, B D F, has a diminished 5th, B to F. That interval is the restless one inside every dominant 7th chord.',
    },
    {
      try: [
        'Play C with E, then C with E♭. Then C with A, then C with A♭. Name each one as you play it.',
        'Play C G, then C G♭, then C G♯. Hear the perfect 5th as the calm one in the middle.',
        'Play the chord C E G♯ and hold it. Notice it doesn’t want to sit still.',
      ],
    },
  ],

  semitones: [
    {
      p: 'Half steps are how a piano roll, a guitar neck and a synth’s transpose knob all measure distance. One row, one fret or one step of transpose is one half step. Know the numbers and you can build any interval on any screen without naming a single note.',
    },
    {
      keys: {
        notes: ['C4', 'C#4', 'D4', 'Eb4', 'E4', 'F4', 'F#4', 'G4', 'Ab4', 'A4', 'Bb4', 'B4', 'C5'],
        labels: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
        mark: ['F#'],
        caption: 'Half steps above C. Blue marks 6, the tritone, right in the middle of the octave.',
      },
    },
    { h: 'Learn the landmarks first' },
    {
      p: 'You don’t need all twelve at once. Learn *3, 4, 7 and 12* and most of harmony falls into place. A major triad is 4 then 3 half steps: C up 4 to E, up 3 to G. A minor triad flips it, 3 then 4. Both add up to 7, a perfect 5th. And a 5th plus a 4th, 7 plus 5, makes 12, an octave.',
    },
    { h: 'The tritone' },
    {
      p: 'Six half steps splits the octave exactly in half, so the tritone turned upside down is still a tritone. It’s the most unstable interval there is, and music uses that. Inside G7, B and F are a tritone apart, and when they move inward to C and E, the tension snaps shut. “Maria” from West Side Story opens on a tritone and then rises a half step to rest.',
    },
    {
      roll: {
        chords: ['G3+B3+F4', 'G3+C4+E4', 'G3+B3+F4', 'G3+C4+E4'],
        names: ['G7', 'C', 'G7', 'C'],
        beats: 4,
        mark: ['B', 'F'],
        caption: 'The tritone B–F resolves inward: B rises to C, F falls to E.',
      },
    },
    {
      try: [
        'From any key, count up 4 and then 3 more. You’ve built a major chord. Count 3 then 4 for minor.',
        'Play B with the F above it, then move both notes a half step inward, to C and E. Hear the release.',
        'Transpose a melody by +7 and then by +5, and compare how each sits against the original.',
      ],
    },
    {
      aside:
        'The Chord MIDI effect adds notes a set number of half steps above whatever you play. Set Shift 1 to +4 and Shift 2 to +7 and every key you press becomes a major triad; change +4 to +3 and they all turn minor.',
      label: 'In Live',
    },
  ],

  'major-scale': [
    {
      p: 'This shortcut turns counting into recognizing. You already know your major scales, so you know every major and perfect interval above each note. Anything else is that scale note nudged by a half step.',
    },
    {
      keys: {
        notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
        labels: ['P1', 'M2', 'M3', 'P4', 'P5', 'M6', 'M7', 'P8'],
        caption: 'Each note of C major, named as an interval above C. Only major and perfect.',
      },
    },
    { h: 'Worked examples' },
    {
      list: [
        '*D to F♯*: F♯ is in D major, so a major 3rd. *D to F* is a half step lower: minor 3rd.',
        '*A to G*: A major has G♯, and G is a half step lower, so a minor 7th.',
        '*E♭ to B♭*: B♭ is in E♭ major, so a perfect 5th.',
        '*F to B*: F major has B♭, and B is a half step higher, so an augmented 4th, the tritone.',
      ],
    },
    {
      roll: {
        chords: ['D4+F#4', 'D4+F4', '-', 'A3+G#4', 'A3+G4'],
        names: ['M3', 'm3', '', 'M7', 'm7'],
        beats: [2, 2, 1, 2, 2],
        mark: ['F', 'G'],
        caption: 'The scale note, then a half step lower. Major turns to minor each time.',
      },
    },
    { h: 'When the bottom note is awkward' },
    {
      p: 'G♯ to E? Few people know G♯ major. Instead, take the sharp off both ends in your head: G to E is a major 6th. Now put the sharp back on the bottom only. That raises the bottom note, which shrinks the interval by a half step, so G♯ to E is a *minor 6th*.',
    },
    {
      try: [
        'Name C to A♭, then E to C, using the major scale of the bottom note. You should get a minor 6th and a minor 6th.',
        'Play D up to every note of D major and name each interval out loud.',
        'Name B♭ to D, then B to D. One is major, one minor.',
      ],
    },
  ],

  inversion: [
    {
      p: 'Why do the numbers add up to 9 and not 8? The note you flip over gets counted twice. C up to E counts C D E; E up to C counts E F G A B C. Together that’s nine letters, with E counted in both. In half steps the pair always adds up to 12, an octave: a major 3rd is 4, a minor 6th is 8.',
    },
    {
      roll: {
        chords: ['C4+E4', 'E4+C5', '-', 'C4+G4', 'G4+C5'],
        names: ['M3', 'm6', '', 'P5', 'P4'],
        beats: [2, 2, 1, 2, 2],
        caption: 'Flip the bottom note up an octave. A major 3rd becomes a minor 6th; a perfect 5th becomes a perfect 4th.',
      },
    },
    { h: 'The pairs' },
    {
      list: ['*2nds and 7ths*: a major 2nd inverts to a minor 7th.', '*3rds and 6ths*: a minor 3rd inverts to a major 6th.', '*4ths and 5ths*: perfect stays perfect.', '*The tritone*: it inverts to itself.'],
    },
    { h: 'A shortcut for big intervals' },
    {
      p: 'Inversion makes wide intervals easy to name. What’s E up to D? Flip it: D up to E is a major 2nd, so E up to D is a *minor 7th*. It also helps in writing. A melody that falls a 3rd and one that rises a 6th land on the same note name, so when a line runs too high or too low, flip the leap and it comes back into range.',
    },
    {
      roll: {
        chords: ['D4+E4', 'E4+D5'],
        names: ['M2', 'm7'],
        beats: 4,
        mark: ['D'],
        caption: 'D to E is a major 2nd. Flip it and E to D is a minor 7th.',
      },
    },
    {
      try: [
        'Play C and A together, then move the C up an octave. Name both intervals.',
        'Name F up to E by flipping it first.',
        'Sing a melody that leaps up a 6th, then sing it again falling a 3rd instead.',
      ],
    },
  ],

  songs: [
    {
      p: 'Interval names are abstract, but tunes stick. Your memory for the opening of a song you know is far stronger than for “seven half steps”. So borrow it: when you hear two notes, run through your list of openings until one fits. Only the first two different notes matter.',
    },
    {
      roll: {
        chords: ['C4', 'C4', 'G4', 'G4', '-', 'G3', 'E4', '-', 'C4', 'C5', '-', 'E3', 'F3', 'E3', 'F3'],
        names: ['', '', 'P5', '', '', '', 'M6', '', '', '8ve', '', '', 'm2', '', ''],
        beats: 1,
        caption: '“Twinkle, Twinkle”, “My Bonnie”, “Somewhere Over the Rainbow” and the Jaws theme, all shown in C.',
      },
    },
    { h: 'A fuller set' },
    {
      list: [
        '*Major 2nd*: “Happy Birthday”, on “hap-py birth”.',
        '*Minor 3rd*: “Greensleeves”, on “A-las”.',
        '*Major 3rd*: “When the Saints Go Marching In”.',
        '*Perfect 4th*: “Here Comes the Bride”.',
        '*Tritone*: “Maria” from West Side Story.',
        '*Minor 7th*: “Somewhere” from West Side Story, on “There’s a”.',
      ],
    },
    { h: 'Going down' },
    {
      p: 'Falling intervals sound different and need their own songs. “Hey Jude” opens with a falling minor 3rd. You can also cheat: sing the rising song backwards, from its second note down to its first. Practice both directions, because melodies and bass lines move both ways.',
    },
    {
      try: [
        'Play C, then a random white key above it. Sing through your list until a song opening matches.',
        'Play the four openings in the figure and sing the words along with each.',
        'Have a friend or an app play intervals, and name them by song before checking.',
      ],
    },
  ],
}
