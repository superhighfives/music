import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the steps chapter's cards, by card id. */
export const steps: Lessons = {
  'half-step': [
    { h: 'Twelve equal steps' },
    {
      p: 'A modern keyboard is tuned so that all twelve half steps in an octave are *exactly the same size*. E to F is the same distance as C to C♯, even though one pair is two white keys and the other is white to black. That evenness is why you can play a song starting on any key and it still sounds like the same song.',
    },
    {
      keys: {
        notes: ['C4', 'C#4', 'D4', 'D#4', 'E4', 'F4', 'F#4', 'G4', 'G#4', 'A4', 'A#4', 'B4', 'C5'],
        labels: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
        caption: 'Every key from C4 to C5, counted in half steps. Twelve of them make the octave.',
      },
    },
    { h: 'What a half step sounds like' },
    {
      p: 'Two notes a half step apart rub against each other. Played one after the other, that rub turns into *pull*: the closer two notes are, the more one seems to lean into the other. The most famous half step in film is the shark theme from *Jaws*: just E and F, over and over, getting faster.',
    },
    {
      roll: {
        chords: ['E2', 'F2', '-', 'E2', 'F2', '-', 'E2', 'F2', 'E2', 'F2', 'E2', 'F2', 'E2', 'F2'],
        names: ['E', 'F', '', 'E', 'F', '', 'E', 'F', 'E', 'F', 'E', 'F', 'E', 'F'],
        beats: [1, 1, 2, 1, 1, 2, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
        caption: 'Two notes a half step apart, slow and then fast. Nothing else is needed for menace.',
      },
    },
    {
      p: 'Half steps also do quieter work. A bass line that slides C, C♯, D on its way to the next chord uses half steps to lead the ear. And the last step of a major scale, B up to C, is a half step: it’s why the scale sounds finished when it arrives.',
    },
    {
      try: [
        'Play E2 and F2, low on the keyboard, alternating slowly. Then speed up.',
        'Play every key from C4 to C5, black and white, counting 0 to 12 as you go.',
        'Play C D E F G A B, stop on B, and wait. Then play C and hear the half step close the door.',
      ],
    },
    {
      aside: 'In the MIDI Note Editor, select notes and press the Up or Down arrow key to move them one half step. Hold Shift to move a whole octave instead.',
      label: 'In Live',
    },
  ],

  'e-f-b-c': [
    { h: 'Why the gaps are there' },
    {
      p: 'The white keys spell the *C major scale*, and that scale isn’t made of equal steps. It goes whole, whole, *half*, whole, whole, whole, *half*. The keyboard was built around it, so the two half steps sit exactly where there’s no black key: E to F, and B to C.',
    },
    {
      keys: {
        notes: ['E4', 'F4', 'B4', 'C5'],
        mark: ['B', 'C'],
        caption: 'The two pairs of white keys with nothing between them: E–F and B–C.',
      },
    },
    {
      p: 'That unevenness is what gives the scale a shape. If every step were the same, no note would feel more important than any other. Because two steps are smaller, a couple of notes lean hard toward their neighbors, and the scale gets a sense of home.',
    },
    { h: 'The two strongest pulls in the key' },
    {
      p: 'In C major, *B wants to rise to C* and *F wants to fall to E*. Each is a half step from where it’s going. Put B and F together, as a G7 chord does, and both pulls fire at once: B goes up, F comes down, and you land on C and E. That little move is the most common ending in Western music.',
    },
    {
      roll: {
        chords: ['G3+B3+D4+F4', 'G3+C4+E4'],
        names: ['G7', 'C'],
        beats: 4,
        mark: ['B', 'F'],
        caption: 'G7 to C. Blue marks B and F, the notes a half step from home: B rises to C, F falls to E.',
      },
    },
    {
      try: [
        'Play E then F, and B then C. Then C then D. Hear how much closer the first two pairs are.',
        'Play B and F together and hold them. Then move B up to C and F down to E. It sounds like a question being answered.',
        'Play up the white keys from C and listen for the two places where the step gets smaller.',
      ],
    },
  ],

  'whole-step': [
    { h: 'Count the key you skip' },
    {
      p: 'A whole step always skips exactly one key. Usually that key is black: C to D skips C♯. But where there’s no black key, the skipped key is white, and the whole step lands on a black key instead.',
    },
    {
      list: [
        '*C to D*: skip C♯. White to white.',
        '*E to F♯*: skip F. White to black, because E–F is only a half step.',
        '*B to C♯*: skip C. White to black, for the same reason.',
        '*B♭ to C*: skip B. Black to white.',
      ],
    },
    {
      keys: {
        notes: ['E4', 'F#4', 'B4', 'C#5'],
        labels: ['E', 'F♯', 'B', 'C♯'],
        mark: ['F#', 'C#'],
        caption: 'Two whole steps that land on black keys: E to F♯, and B to C♯. Each skips a white key.',
      },
    },
    { h: 'Whole steps in melodies' },
    {
      p: 'Most melodies move mainly by whole and half steps, and the mix of the two is what gives a tune its character. Take away the half steps entirely and you get the *whole-tone scale*: six notes, every one a whole step from the next. With no half steps, nothing pulls anywhere, so it floats. It’s the classic sound of a dream sequence.',
    },
    {
      roll: {
        chords: ['C4', 'D4', 'E4', 'F#4', 'G#4', 'A#4', 'C5'],
        names: ['C', 'D', 'E', 'F♯', 'G♯', 'A♯', 'C'],
        beats: 1,
        mark: ['F#', 'G#', 'A#'],
        caption: 'The whole-tone scale on C: six whole steps to the octave. Blue marks the black keys it needs once it passes E.',
      },
    },
    {
      try: [
        'Starting on each white key in turn, play a whole step up. Say whether you landed on a white key or a black one.',
        'Play the whole-tone scale above, up and down, with the sustain pedal down. Listen to it blur.',
        'Now play C D E F G. Hear how the half step E–F gives it a shape the whole-tone scale doesn’t have.',
      ],
    },
  ],

  accidentals: [
    { h: 'Same letter, moved' },
    {
      p: 'An accidental changes a note but *keeps its letter*. C♯ is still a kind of C, just a half step higher. That matters on the staff, where C♯ sits on the C line or space with a sign in front, and in scales, where each letter appears once.',
    },
    {
      keys: {
        notes: ['C#4', 'D#4', 'F#4', 'G#4', 'A#4', 'Db5', 'Eb5', 'Gb5', 'Ab5', 'Bb5'],
        labels: ['C♯', 'D♯', 'F♯', 'G♯', 'A♯', 'D♭', 'E♭', 'G♭', 'A♭', 'B♭'],
        mark: ['Db', 'Eb', 'Gb', 'Ab', 'Bb'],
        caption: 'The same five black keys, named two ways: with sharps in the lower octave, with flats (blue) in the upper one.',
      },
    },
    {
      p: 'A sharp or flat doesn’t mean “black key.” It means one key up or one key down, whatever color that is. E♯ is a white key, and so is C♭. Now and then you’ll meet a *double sharp* or *double flat*, which moves a note two half steps.',
    },
    { h: 'One accidental, a new color' },
    {
      p: 'In a song in C major, an accidental is a note from outside the key, and you hear it. Often a single one is the most memorable moment in a progression. Change one note of an F chord, A down to *A♭*, and F becomes F minor: the same chord, suddenly wistful.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+F4+A4', 'C4+F4+Ab4', 'C4+E4+G4'],
        names: ['C', 'F', 'Fm', 'C'],
        beats: 4,
        mark: ['Ab'],
        caption: 'C, F, Fm, C. One flat, on one note, changes the whole mood of the third chord.',
      },
    },
    {
      try: [
        'Play C, then C♯, then C♮ again. Say each name as you play it.',
        'Play the four chords above slowly. Move only one finger, from A to A♭, between the second and third.',
        'Find E♯ and C♭ on the keyboard. Each is a white key, a half step from its letter.',
      ],
    },
  ],

  enharmonic: [
    { h: 'Every letter, once' },
    {
      p: 'A scale uses each of the seven letters exactly once. That rule decides which name a black key gets. D major is D E *F♯* G A B *C♯*. Call F♯ “G♭” instead and you’d have G♭ and G but no F at all, which makes the scale far harder to read and to think about.',
    },
    {
      keys: {
        notes: ['D4', 'E4', 'F#4', 'G4', 'A4', 'B4', 'C#5', 'D5'],
        labels: ['D', 'E', 'F♯', 'G', 'A', 'B', 'C♯', 'D'],
        mark: ['F#', 'C#'],
        caption: 'D major: every letter once. The black keys are F♯ and C♯, never G♭ and D♭.',
      },
    },
    { h: 'Chords are spelled too' },
    {
      p: 'Chords follow the same idea. A basic chord stacks every other letter: C E G, D F A, B D F. So the same black key gets a different name depending on which chord it’s in. In *C minor* it’s E♭, because the chord is C E G with the E lowered. In *B major* it’s D♯, because that chord is B D F with D and F raised.',
    },
    {
      roll: {
        chords: ['C4+Eb4+G4', '-', 'B3+D#4+F#4'],
        names: ['Cm: C E♭ G', '', 'B: B D♯ F♯'],
        beats: [4, 1, 4],
        mark: ['Eb'],
        caption: 'One black key in two chords. Blue marks it: E♭ in C minor, D♯ in B major.',
      },
    },
    {
      p: 'Your ear hears no difference; the spelling is for the reader. But once you spell correctly, the patterns jump out. Every major chord looks like a stack of every other letter, whatever its key.',
    },
    {
      try: [
        'Play C♯ and D♭ one after the other. Same key, same sound.',
        'Play C minor, then B major, and find the key they share.',
        'Write out E major (four sharps) using every letter once: E F♯ G♯ A B C♯ D♯. Then try spelling it with flats and see what breaks.',
      ],
    },
  ],
}
