import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the modes chapter’s cards, by card id. */
export const modes: Lessons = {
  what: [
    { h: 'Same keys, new home' },
    {
      p: 'Play C major’s white keys, but start and end on D. Nothing about the notes has changed, yet it sounds different: minor-ish, with a lift. That’s *D Dorian*. The home note decides where the half steps fall, and the half steps decide the mood.',
    },
    {
      keys: {
        notes: ['D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5'],
        labels: ['1', '2', '♭3', '4', '5', '6', '♭7', '1'],
        mark: ['B'],
        caption: 'D Dorian: the white keys from D to D. Against a D, the B is a natural 6th, which is Dorian’s bright spot.',
      },
    },
    { h: 'Seven homes, seven modes' },
    {
      list: [
        '*C Ionian*: the major scale.',
        '*D Dorian*: minor with a raised 6th.',
        '*E Phrygian*: minor with a lowered 2nd.',
        '*F Lydian*: major with a raised 4th.',
        '*G Mixolydian*: major with a lowered 7th.',
        '*A Aeolian*: natural minor.',
        '*B Locrian*: minor with a lowered 2nd and 5th.',
      ],
    },
    { h: 'Why you need a drone' },
    {
      p: 'Your ear wants to hear C major in those white keys, because it’s the most familiar reading of them. To hear D as home you have to say so: hold a low D underneath and the same scale snaps into Dorian.',
    },
    {
      roll: {
        chords: ['D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5'],
        beats: 1,
        drone: 'D3',
        mark: ['B'],
        caption: 'The white keys up from D, over a held low D. The drone is what makes it Dorian and not C major.',
      },
    },
    {
      try: [
        'Hold a low D with your left hand, or loop a long D note.',
        'Play the white keys from D up to D over it, slowly.',
        'Now move the drone to C and play the same keys. Same notes, but it sounds like plain major.',
      ],
    },
  ],

  'bright-dark': [
    {
      p: 'The most useful way to know the modes is in order of brightness, all on the same root. Going down the list, *one note is lowered each time*, so each mode is a shade darker than the one before.',
    },
    { h: 'One note at a time, on C' },
    {
      list: [
        '*Lydian*: C D E *F♯* G A B',
        '*Ionian*: C D E F G A B (F♯ drops to F)',
        '*Mixolydian*: C D E F G A *B♭* (B drops)',
        '*Dorian*: C D *E♭* F G A B♭ (E drops)',
        '*Aeolian*: C D E♭ F G *A♭* B♭ (A drops)',
        '*Phrygian*: C *D♭* E♭ F G A♭ B♭ (D drops)',
        '*Locrian*: C D♭ E♭ F *G♭* A♭ B♭ (G drops)',
      ],
    },
    {
      roll: {
        chords: ['C4+E4+G4+B4+D5+F#5', 'C4+E4+G4+B4+D5+F5', 'C4+E4+G4+Bb4+D5+F5', 'C4+Eb4+G4+Bb4+D5+F5', 'C4+Eb4+G4+Bb4+D5+F5+Ab5', 'C4+Eb4+G4+Bb4+Db5+F5+Ab5'],
        names: ['Lyd', 'Ion', 'Mix', 'Dor', 'Aeo', 'Phr'],
        beats: 2,
        mark: ['F#', 'Bb', 'Eb', 'Ab', 'Db'],
        caption: 'Each column holds a mode’s notes stacked up from C. Blue marks where a note has just been lowered. Watch the picture sink, left to right.',
      },
    },
    { h: 'Major or minor is mostly the 3rd' },
    {
      p: 'The first three modes have a major 3rd, *E*, so they sound major. From Dorian on, the 3rd is *E♭* and they sound minor. Every other note only tints that basic color: Lydian’s F♯ lifts major, Phrygian’s D♭ darkens minor.',
    },
    {
      try: [
        'Hold a low C.',
        'Play the scale for each mode in order, top of the list to the bottom.',
        'Listen for the one note that changes each time, and say whether it got brighter or darker.',
      ],
    },
  ],

  'major-modes': [
    {
      p: 'Lydian and Mixolydian are major scales with one note moved. That one note is the *signature*: lean on it, and the mode sounds like itself.',
    },
    { h: 'Lydian: major, floating' },
    {
      p: 'C D E *F♯* G A B. The raised 4th takes away major’s gravity. The usual 4th, F, wants to fall to E. F♯ wants to rise, so the music seems to hover. Think film scores, wonder and flying scenes.',
    },
    {
      roll: {
        chords: ['C4+E4+G4+B4', 'D4+F#4+A4', 'C4+E4+G4+B4', 'D4+F#4+A4'],
        names: ['Cmaj7', 'D/C', 'Cmaj7', 'D/C'],
        beats: 4,
        drone: 'C3',
        mark: ['F#'],
        caption: 'The classic Lydian vamp: Cmaj7 to D over a held C. The F♯ in the D chord is the signature.',
      },
    },
    { h: 'Mixolydian: major, swaggering' },
    {
      p: 'C D E F G A *B♭*. The lowered 7th takes away the leading tone, the B that pulls up to C. What’s left sounds relaxed and confident: blues, rock, a lot of folk.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'Bb3+D4+F4', 'A3+C4+F4', 'C4+E4+G4'],
        names: ['I · C', '♭VII · B♭', 'IV · F', 'I · C'],
        beats: 4,
        mark: ['Bb'],
        caption: 'I, ♭VII, IV, I: C, B♭, F, C. The B♭ chord is the one that gives Mixolydian away.',
      },
    },
    {
      try: [
        'Play C to D/C four times, slowly, with a low C held throughout. That’s Lydian.',
        'Now play C to B♭ and back. That’s Mixolydian.',
        'Sing or play an F♯ over the Lydian vamp, and a B♭ over the Mixolydian one. Landing on the signature note is half the effect.',
      ],
    },
    {
      aside:
        'Set a clip’s scale to C Lydian or C Mixolydian, and Scale Awareness keeps MIDI tools and devices like Arpeggiator inside the mode, so generated parts keep the signature note in.',
      label: 'In Live',
    },
  ],

  'minor-modes': [
    {
      p: 'Dorian and Phrygian are natural minor with one note moved. One moves up and brightens it; the other moves down and darkens it.',
    },
    { h: 'Dorian: minor with a light in it' },
    {
      p: 'D E F G A *B* C, or on C: C D E♭ F G *A* B♭. The natural 6th turns minor’s iv chord into a major *IV*. The two chords rocking back and forth are the whole Dorian sound: soulful, hopeful sadness. Jazz, funk and a lot of ambient music live here.',
    },
    {
      roll: {
        chords: ['D4+F4+A4+C5', 'D4+G4+B4', 'D4+F4+A4+C5', 'D4+G4+B4'],
        names: ['Dm7 · i', 'G · IV', 'Dm7 · i', 'G · IV'],
        beats: 4,
        mark: ['B'],
        caption: 'Dm7 to G. The B in the G chord is Dorian’s raised 6th. In natural minor it would be B♭ and the chord would be Gm.',
      },
    },
    { h: 'Phrygian: minor, menacing' },
    {
      p: 'E *F* G A B C D, or on C: C *D♭* E♭ F G A♭ B♭. The lowered 2nd sits a half step above home, so the ♭II chord slides down onto the tonic with real weight. Flamenco, metal and thriller scores all use it.',
    },
    {
      roll: {
        chords: ['E4+G4+B4', 'F4+A4+C5', 'E4+G4+B4', 'F4+A4+C5', 'E4+G4+B4'],
        names: ['Em', 'F', 'Em', 'F', 'Em'],
        beats: [2, 2, 2, 2, 4],
        drone: 'E3',
        mark: ['F'],
        caption: 'Em to F and back, over a low E. F sits a half step above home, and that half step is the menace.',
      },
    },
    {
      try: [
        'Play Dm7 to G, four bars, and then Dm7 to Gm. Hear how the second loses its light.',
        'Play Em to F slowly over a low E. Then try it in C: Cm to D♭.',
      ],
    },
  ],

  chords: [
    {
      p: 'Every mode except plain major and minor has one chord the others can’t have, because it holds the signature note. Vamp the tonic chord with that one and the mode announces itself in two chords.',
    },
    { h: 'The giveaway chords, all on C' },
    {
      list: [
        '*Lydian*: I to *II*, C to D. The F♯ is in D.',
        '*Mixolydian*: I to *♭VII*, C to B♭. The B♭ is the chord’s root.',
        '*Dorian*: i to *IV*, Cm to F. The A is in F.',
        '*Phrygian*: i to *♭II*, Cm to D♭. The D♭ is the chord’s root.',
      ],
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'D4+F#4+A4', '-', 'C4+E4+G4', 'Bb3+D4+F4', '-', 'C4+Eb4+G4', 'C4+F4+A4', '-', 'C4+Eb4+G4', 'Db4+F4+Ab4'],
        names: ['C', 'D', '', 'C', 'B♭', '', 'Cm', 'F', '', 'Cm', 'D♭'],
        beats: [2, 2, 1, 2, 2, 1, 2, 2, 1, 2, 2],
        mark: ['F#', 'Bb', 'A', 'Db'],
        caption: 'Four two-chord vamps on C: Lydian, Mixolydian, Dorian, Phrygian. Blue is the signature note in each.',
      },
    },
    { h: 'Hearing it in songs' },
    {
      p: 'When a song sits on two chords a whole step apart, like Em and D, or G and F, ask which one feels like home. That chord is the tonic, and the other usually names the mode.',
    },
    {
      try: [
        'Pick one vamp from the list and loop it for a minute, over a low C.',
        'Improvise a melody on the mode’s notes, landing on the signature note at the ends of phrases.',
      ],
    },
  ],

  stay: [
    {
      p: 'Modes are fragile. D Dorian has the same notes as C major, so the moment your chords drift to G7 and C, the ear decides you were in C major all along. A few habits keep a mode sounding like itself.',
    },
    { h: 'Four habits' },
    {
      list: [
        '*Hold a drone or pedal on the root.* A low note under everything is the strongest anchor there is.',
        '*Vamp two chords:* the tonic, and the chord with the signature note.',
        '*Avoid a strong V–I.* A dominant seventh resolving to I pulls everything back to major or minor.',
        '*Put the signature note in the melody*, and land on it often.',
      ],
    },
    {
      roll: {
        chords: ['C4+Eb4+G4+Bb4+D5', 'C4+F4+A4', 'C4+Eb4+G4+Bb4+D5', 'C4+F4+A4'],
        names: ['Cm9', 'F/C', 'Cm9', 'F/C'],
        beats: 4,
        drone: 'C3',
        mark: ['A'],
        caption: 'Dorian kept Dorian: Cm9 to F/C over a held C. No G chord anywhere, and the A keeps coming back.',
      },
    },
    { h: 'Choosing a mode for a mood' },
    {
      list: [
        '*Eerie wonder*, light through mist: Lydian. Cmaj7 to D/C over a C drone.',
        '*Melancholy that isn’t hopeless*: Dorian. Cm9 to F/C.',
        '*Something’s out there*: Phrygian. Cm to D♭, slowly.',
      ],
    },
    {
      try: [
        'Take one of these vamps and play it for two minutes without ever adding a G chord.',
        'Then add G7 to C once, and hear the mode collapse into plain C major or minor.',
      ],
    },
  ],
}
