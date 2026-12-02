import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the triads chapter's cards, by card id. */
export const triads: Lessons = {
  stack: [
    { h: 'Every other letter' },
    {
      p: 'The quickest way to spell a triad is with letters, not keys. Start on the root and skip every other letter: C E G, D F A, E G B, F A C. Sharps and flats can change later, but the letters never do. E major is E G♯ B, B♭ major is B♭ D F: still every other letter.',
    },
    {
      keys: {
        notes: ['C4', 'E4', 'G4'],
        labels: ['1', '3', '5'],
        caption: 'C major: the root, the 3rd and the 5th. One white key skipped between each.',
      },
    },
    { h: 'Why 3rds, and not something else' },
    {
      p: 'You could stack any interval. Stack 2nds and you get a cluster, notes rubbing against each other. Stack 4ths and you get something open and hollow. Stack 3rds and the notes blend: the root and 5th make a strong, stable frame, and the 3rd in the middle adds color. That balance is why almost all Western harmony, from Bach to Beyoncé, is built on 3rds.',
    },
    {
      roll: {
        chords: ['C4+D4+E4', 'C4+F4+Bb4', 'C4+E4+G4'],
        names: ['2nds', '4ths', '3rds'],
        beats: 4,
        caption: 'Three stacks on C. The clustered 2nds and the hollow 4ths both have uses, but only the 3rds sound like a plain, settled chord.',
      },
    },
    { h: 'The root names it' },
    {
      p: 'The *root* is the note the chord is built on, and it gives the chord its name. Later you’ll see the notes rearranged so the root isn’t at the bottom, but it’s still the root. In most songs the bass player plays it, which is why a bass line often reads like a list of chord names.',
    },
    {
      try: [
        'Put your right thumb on C, middle finger on E and little finger on G. Play it.',
        'Keep the same hand shape and slide up the white keys: D F A, E G B, F A C, G B D, A C E, B D F.',
        'Say each spelling out loud as you play it. Notice that some sound bright and some darker. That’s the next lesson.',
      ],
    },
  ],

  'major-minor': [
    { h: 'One half step, a world apart' },
    {
      p: 'Major and minor triads share the same frame: a root and a *perfect 5th*, seven half steps apart. That interval is so stable it sounds almost neutral. All the mood comes from the 3rd in the middle. Four half steps above the root sounds bright; three sounds darker. Move that one note by a half step and the chord changes character while the root and 5th sit still.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+Eb4+G4', 'F4+A4+C5', 'F4+Ab4+C5'],
        names: ['C', 'Cm', 'F', 'Fm'],
        beats: 3,
        mark: ['Eb', 'Ab'],
        caption: 'C to Cm, then F to Fm. Blue is the lowered 3rd. Nothing else moves.',
      },
    },
    { h: 'Building one on any root' },
    {
      p: 'Spell the letters first, then count half steps to fix them. For D: the letters are D F A. D up to F is only three half steps, so for major the F becomes F♯, four up. F♯ up to A is three. *D major* is D F♯ A, and *D minor* is plain D F A. The same check works on every root.',
    },
    {
      keys: {
        notes: ['D4', 'F#4', 'A4'],
        labels: ['1', '3', '5'],
        mark: ['F#'],
        caption: 'D major: four half steps from D to F♯, then three more to A.',
      },
    },
    { h: 'More than happy and sad' },
    {
      p: '“Major is happy, minor is sad” is a fine first guess, but it’s crude. A slow major chord can sound wistful, and a minor chord in a dance track can sound cool rather than sad. Most songs use both: a major key has three major and three minor triads, and the mix is what gives a song its shading.',
    },
    {
      try: [
        'Play C major, then lower only the middle finger to E♭. Go back and forth, listening to the one note that moves.',
        'Do the same on D, E, F, G and A. Find the major chord first by counting four half steps, then lower the 3rd.',
        'Hold the root low in your left hand while you switch. The bass stays put and the color still flips.',
      ],
    },
  ],

  'dim-aug': [
    { h: 'Diminished: squeezed' },
    {
      p: 'Two minor 3rds shrink the outer interval from a perfect 5th to a *tritone*: six half steps, exactly half an octave. It’s the most unstable interval there is, and it makes the whole chord sound like it’s leaning somewhere. You don’t have to go looking for it, either. In C major it sits on the 7th note: B D F, *B°*. Its natural move is inward, B up to C and F down to E.',
    },
    {
      roll: {
        chords: ['D4+F4+B4', 'C4+E4+C5'],
        names: ['B°', 'C'],
        beats: 4,
        mark: ['B', 'F'],
        caption: 'B° to C. The tritone, B and F, closes in: B rises to C and F falls to E. D steps down to C.',
      },
    },
    { h: 'Augmented: stretched' },
    {
      p: 'Two major 3rds stretch the 5th up a half step: C E G♯. Now every note is four half steps from the next, so the octave is split into three equal parts. That symmetry is why the chord floats. C+, E+ and A♭+ contain the same three sounds, so no note feels like the root.',
    },
    { h: 'Both are on the way somewhere' },
    {
      p: 'Neither chord tends to sit still in a song. They show up for a beat or two, carrying the music from one stable chord to the next. The most common use of the augmented triad is a rising line: C, then C+, then a chord that holds A, so the 5th climbs G, G♯, A.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+E4+G#4', 'C4+F4+A4'],
        names: ['C', 'C+', 'F'],
        beats: 2,
        mark: ['G#'],
        caption: 'C, C+, F. The top note climbs G, G♯, A, and the augmented chord is the step in the middle.',
      },
    },
    {
      try: [
        'Play C, then raise only the G to G♯, then move to F as in the figure. Hear the line climb.',
        'Play B D F and hold it for four slow beats. Then resolve it to C E C. Notice the relief.',
        'Find the diminished triad on the 7th note of G major: F♯ A C. Resolve it to G.',
      ],
    },
  ],

  symbols: [
    { h: 'A letter and a suffix' },
    {
      p: 'Chord symbols are a shorthand: the letter is the root and the suffix is the quality. Different charts use different spellings for the same thing, so it helps to recognize them all.',
    },
    {
      list: [
        '*C*: C major. No suffix means major.',
        '*Cm*, *Cmin* or *C−*: C minor.',
        '*C°* or *Cdim*: C diminished.',
        '*C+* or *Caug*: C augmented.',
        '*Csus4* and *Csus2*: the 3rd replaced by the 4th or the 2nd.',
        '*C5*: a power chord, just C and G, with no 3rd at all.',
      ],
    },
    { h: 'Spell with letters, then fix' },
    {
      p: 'To turn a symbol into notes, write every other letter from the root, then adjust each note to the right size. *B♭m*: B♭ D F, then lower the 3rd, B♭ D♭ F. *F♯°*: F♯ A C, two minor 3rds. *A♭+*: A♭ C E, two major 3rds. Spelling by letter keeps you from writing nonsense like E A♭ B for E major.',
    },
    {
      roll: {
        chords: ['Bb3+Db4+F4', 'F#3+A3+C4', 'Ab3+C4+E4', 'E3+A3+B3'],
        names: ['B♭m', 'F♯°', 'A♭+', 'Esus4'],
        beats: 3,
        caption: 'Four symbols spelled out: B♭ D♭ F, F♯ A C, A♭ C E and E A B.',
      },
    },
    { h: 'What a symbol doesn’t tell you' },
    {
      p: 'A symbol says which notes, not how to stack them. A guitarist and a pianist reading the same chart will voice C differently, and both are right. That freedom is the point of a lead sheet: it gives the harmony and leaves the arrangement to the player.',
    },
    {
      try: [
        'Spell these, then play them: G, Gm, D°, F+, B♭, Asus4.',
        'Check yourself: G B D, G B♭ D, D F A♭, F A C♯, B♭ D F, A D E.',
        'Find a chord chart for a song you know and play just the triads, one per bar.',
      ],
    },
  ],

  sus: [
    { h: 'Why it’s called suspended' },
    {
      p: 'The name comes from an old technique. In classical music a note from one chord is held over, *suspended*, into the next, where it clashes. Then it falls by step to a note that fits. Hold the F of an F chord into C and you get C F G, which resolves when F drops to E. Pop music skips the first step and plays the sus chord on its own.',
    },
    {
      roll: {
        chords: ['C4+F4+A4', 'C4+F4+G4', 'C4+E4+G4'],
        names: ['F', 'Csus4', 'C'],
        beats: 2,
        mark: ['F'],
        caption: 'The F of the F chord hangs on into C, then falls to E. That held note is the suspension.',
      },
    },
    { h: 'sus4 leans, sus2 floats' },
    {
      p: 'The two don’t feel the same. In *sus4*, the 4th sits a half step above the major 3rd, and it strains to fall there. In *sus2*, the 2nd is a whole step from the 3rd, and it sounds calm and airy, happy to stay unresolved. That’s why sus2 chords ring on for whole songs in indie, ambient and worship music, while sus4 usually resolves within a bar.',
    },
    {
      roll: {
        chords: ['D4+G4+A4', 'D4+F#4+A4', 'D4+E4+A4', 'D4+F#4+A4'],
        names: ['Dsus4', 'D', 'Dsus2', 'D'],
        beats: 2,
        mark: ['G', 'E'],
        caption: 'Dsus4, D, Dsus2, D. The 3rd, F♯, rises to G and dips to E. On guitar this is one hand shape with one finger moving, all over folk and rock.',
      },
    },
    { h: 'Neither major nor minor' },
    {
      p: 'With no 3rd, a sus chord fits under a melody that uses either the major or the minor 3rd. That makes it useful for pads and intros when you don’t want to give the mood away yet, and for keeping a chord out of the way of a vocal that sings the 3rd itself.',
    },
    {
      try: [
        'Play Csus4 to C, then Csus2 to C. Which one wanted to resolve more?',
        'Play the D figure above, four times through, slowly.',
        'Play C D G and then G C D. Same notes: Csus2 and Gsus4 are the same chord with a different bass.',
      ],
    },
  ],

  hear: [
    { h: 'One note at a time' },
    {
      p: 'In the order C, Cm, C°, C+, each chord moves only one or two notes from its neighbor, and the root never moves. Lower the 3rd and major becomes minor. Lower the 5th as well and minor becomes diminished. Go back to major and raise the 5th, and you have augmented.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+Eb4+G4', 'C4+Eb4+Gb4', 'C4+E4+G4', 'C4+E4+G#4'],
        names: ['C', 'Cm', 'C°', 'C', 'C+'],
        beats: 3,
        mark: ['Eb', 'Gb', 'G#'],
        caption: 'Major, minor, diminished, back to major, then augmented. Blue marks each note that has left its major position.',
      },
    },
    { h: 'Words for the colors' },
    {
      list: [
        '*Major*: bright, open, settled.',
        '*Minor*: darker and more inward, but just as stable.',
        '*Diminished*: tense and squeezed, as if it has to move.',
        '*Augmented*: hanging and dreamlike, not quite anywhere.',
      ],
    },
    {
      p: 'Notice the split. Major and minor both have a perfect 5th, so both can be home. Diminished and augmented have lost it, and that’s exactly why neither feels like a place to stop.',
    },
    { h: 'Training your ear' },
    {
      p: 'When you hear a chord, ask two questions in order. First the 3rd: bright or dark? Then the 5th: does it sound solid, or squeezed or stretched? Two answers name all four triads.',
    },
    {
      try: [
        'Play the figure on C, four beats per chord, and say each quality out loud.',
        'Move to A: A C♯ E, A C E, A C E♭, A C♯ E♯. (E♯ is the same key as F, spelled as an E because it’s the 5th.)',
        'Ask a friend to play one of the four at random while you look away, and name it.',
      ],
    },
    {
      aside:
        'Put the Chord MIDI effect on a MIDI track and set Shift 1 to +4 and Shift 2 to +7: every key you press now plays a major triad. Change +4 to +3 for minor, then the +7 to +6 for diminished. For augmented, go back to +4 and set +8.',
      label: 'In Live',
    },
  ],
}
