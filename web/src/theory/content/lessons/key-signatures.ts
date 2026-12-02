import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the key-signatures chapter's cards, by card id. */
export const keySignatures: Lessons = {
  signature: [
    {
      p: 'A key signature is really a statement about what’s normal. In D major, F♯ and C♯ aren’t special notes; they’re just what F and C are in this key. Writing them once at the start saves a sharp on nearly every bar, and it tells a reader the key before the first note.',
    },
    { h: 'Every octave, every bar' },
    {
      p: 'A sharp on the F line covers every F, high or low. Play “Twinkle, Twinkle” starting on D and you meet F♯ on “how I wonder”. Nothing is written next to the note, yet you play F♯, because the signature said so.',
    },
    {
      roll: {
        chords: ['D4', 'D4', 'A4', 'A4', 'B4', 'B4', 'A4', 'G4', 'G4', 'F#4', 'F#4', 'E4', 'E4', 'D4'],
        beats: [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2],
        mark: ['F#'],
        caption: '“Twinkle, Twinkle” in D. The F♯s come from the key signature, not from sharps on the notes.',
      },
    },
    { h: 'Accidentals and naturals' },
    {
      p: 'When a piece steps outside its key, the note gets an *accidental*, which lasts to the end of the bar. A *natural sign* ♮ cancels the signature for that bar. Rock songs in G often borrow an F chord, so the F in that chord carries a natural.',
    },
    {
      roll: {
        chords: ['G3+B3+D4', 'F3+A3+C4', 'E3+G3+C4', 'G3+B3+D4'],
        names: ['G', 'F', 'C', 'G'],
        beats: 4,
        mark: ['F'],
        caption: 'G, F, C, G in G major. The signature says F♯, so the F chord needs a natural sign on its F.',
      },
    },
    {
      p: 'One more thing a signature can’t tell you: major or minor. The same signature serves a major key and a minor key, as the next chapter explains.',
    },
    {
      try: [
        'Play “Twinkle, Twinkle” in D from the figure, and notice that your hand finds F♯ without being told.',
        'Play G major, then play the G, F, C, G loop and hear the F natural pull it away from plain major.',
        'Find a piece of sheet music and name the sharps or flats in its signature before you play.',
      ],
    },
  ],

  order: [
    {
      p: 'The order isn’t arbitrary. Each sharp is a *perfect 5th above* the one before it: F, up a 5th to C, up a 5th to G, and so on. Each flat is a 5th below the one before. That’s because keys themselves are added a 5th apart, and each new key needs exactly one new sharp or flat.',
    },
    { h: 'They always add up from the left' },
    {
      list: [
        '*G*: F♯',
        '*D*: F♯ C♯',
        '*A*: F♯ C♯ G♯',
        '*E*: F♯ C♯ G♯ D♯',
        '*B*: F♯ C♯ G♯ D♯ A♯',
      ],
    },
    {
      keys: {
        notes: ['E4', 'F#4', 'G#4', 'A4', 'B4', 'C#5', 'D#5', 'E5'],
        labels: ['1', '2', '3', '4', '5', '6', '7', '8'],
        mark: ['F#', 'C#', 'G#', 'D#'],
        caption: 'E major has four sharps, and they’re always the first four in the order: F♯ C♯ G♯ D♯.',
      },
    },
    { h: 'The flats spell BEAD' },
    {
      p: 'The first four flats spell a word, *BEAD*, followed by G, C, F. So a key with four flats always has B♭ E♭ A♭ D♭. A♭ major is that key: A♭ B♭ C D♭ E♭ F G. No key ever has E♭ without B♭, or D♯ without F♯, C♯ and G♯.',
    },
    {
      roll: {
        chords: ['Ab3', 'Bb3', 'C4', 'Db4', 'Eb4', 'F4', 'G4', 'Ab4'],
        names: ['1', '2', '3', '4', '5', '6', '7', '8'],
        beats: 1,
        mark: ['Bb', 'Eb', 'Ab', 'Db'],
        caption: 'A♭ major. Its four flats are B, E, A and D: BEAD.',
      },
    },
    {
      try: [
        'Say the sharps out loud, F C G D A E B, then the flats, B E A D G C F.',
        'Play E major and check that it uses exactly the first four sharps.',
        'Play A♭ major, and say “B E A D” as you hit each black key.',
      ],
    },
  ],

  'name-sharps': [
    {
      p: 'The rule works because of how sharp keys are built. Remember G major: the pattern forced F up to F♯, right below G. Each new sharp key adds its sharp in the same place, on the note just under the tonic. So the newest sharp is always the *leading tone*, and home is a half step above it.',
    },
    {
      keys: {
        notes: ['A3', 'B3', 'C#4', 'D4', 'E4', 'F#4', 'G#4', 'A4'],
        labels: ['1', '2', '3', '4', '5', '6', '7', '8'],
        mark: ['G#'],
        caption: 'A major: F♯ C♯ G♯. The last sharp, G♯, is degree 7, a half step below A.',
      },
    },
    { h: 'Worked examples' },
    {
      list: [
        'One sharp, F♯: up a half step, *G major*.',
        'Two, ending on C♯: *D major*.',
        'Four, ending on D♯: *E major*.',
        'Five, ending on A♯: *B major*.',
        'Six, ending on E♯: *F♯ major*.',
      ],
    },
    { h: 'Up to the next letter' },
    {
      p: 'Always move up to the *next letter*. With six sharps the last is E♯, and a half step above E♯ is F♯, not G♭. The key is F♯ major, which fits, since F♯ is already in the signature. You can hear the rule work too: the last sharp leads into the key’s home chord.',
    },
    {
      roll: {
        chords: ['G#3+B3+E4', 'A3+C#4+E4', 'G#3+B3+E4', 'A3+C#4+E4'],
        names: ['E · V', 'A · I', 'E · V', 'A · I'],
        beats: 4,
        mark: ['G#'],
        caption: 'E to A, in A major. The last sharp, G♯, sits in the bass and steps up to A.',
      },
    },
    {
      try: [
        'Name the key with F♯ C♯ G♯ D♯ A♯. Then play its last sharp and the note above it.',
        'Play the E to A loop and sing the bottom note: G♯, A, G♯, A.',
        'Play D major, and stop on C♯. Hear it ask for D.',
      ],
    },
  ],

  'name-flats': [
    {
      p: 'Here’s why the rule works. In a flat key, the newest flat is always degree *4*. In F major it’s B♭; in B♭ major the new flat, E♭, is again degree 4. Flats are added a 4th apart, so the flat just before the last one is a 4th below it, which is exactly where the tonic sits.',
    },
    {
      keys: {
        notes: ['Eb4', 'F4', 'G4', 'Ab4', 'Bb4', 'C5', 'D5', 'Eb5'],
        labels: ['1', '2', '3', '4', '5', '6', '7', '8'],
        mark: ['Ab'],
        caption: 'E♭ major: B♭ E♭ A♭. The last flat, A♭, is degree 4. The one before it, E♭, is home.',
      },
    },
    { h: 'Worked examples' },
    {
      list: [
        'B♭ E♭: second-to-last is B♭, so *B♭ major*.',
        'B♭ E♭ A♭ D♭: second-to-last is A♭, so *A♭ major*.',
        'Five flats, ending G♭: second-to-last is D♭, so *D♭ major*.',
        'Six flats, ending C♭: second-to-last is G♭, so *G♭ major*.',
      ],
    },
    { h: 'F major, by the back door' },
    {
      p: 'One flat has no second-to-last, which is why F major is learned by heart. But the 4th rule still works: B♭ is degree 4, so count down four letters, B♭ A G F, and you land on F. You can hear B♭ as the 4th, too: it’s the root of F major’s IV chord.',
    },
    {
      roll: {
        chords: ['F3+A3+C4', 'F3+Bb3+D4', 'F3+A3+C4', 'F3+Bb3+D4', 'F3+A3+C4'],
        names: ['F · I', 'B♭ · IV', 'F · I', 'B♭ · IV', 'F · I'],
        beats: [2, 2, 2, 2, 4],
        mark: ['Bb'],
        caption: 'F to B♭ and back. The key’s one flat is the root of its IV chord, and it falls back to A each time.',
      },
    },
    {
      try: [
        'Name the key with B♭ E♭ A♭ D♭ G♭, then play its scale.',
        'Play E♭ major and stop on A♭. Hear it lean down onto G.',
        'Play the F to B♭ loop, then play it again with B natural in the second chord. It stops sounding like F major.',
      ],
    },
  ],

  circle: [
    {
      p: 'Why 5ths? Going up a 5th moves you to the key of the old key’s dominant. G is the 5th of C, and G major keeps six of C major’s notes, changing only F to F♯. Each step around the circle changes just one note, so the keys line up in order of how much they share.',
    },
    { h: 'Read it like a clock' },
    {
      list: [
        '*12 o’clock*: C, no sharps or flats.',
        '*Clockwise*, one sharp each: G, D, A, E, B.',
        '*6 o’clock*: F♯ or G♭, six of either.',
        '*Counterclockwise*, one flat each: F, B♭, E♭, A♭, D♭.',
      ],
    },
    { h: 'You’ve heard it in progressions' },
    {
      p: 'Chords love to move around the circle too. Roots that fall by 5ths sound purposeful, each chord pulling to the next, the way V pulls to I. The loop below is everywhere, from jazz standards to pop ballads: A, D, G, C, four steps counterclockwise.',
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'A3+D4+F4', 'G3+B3+D4', 'G3+C4+E4'],
        names: ['Am · vi', 'Dm · ii', 'G · V', 'C · I'],
        beats: 4,
        caption: 'vi, ii, V, I in C. The roots, A D G C, each fall a 5th: a walk around the circle toward home.',
      },
    },
    {
      p: 'DJs use the circle as well. The Camelot wheel used for harmonic mixing is the circle of fifths with new labels: tracks in neighboring keys blend without clashing.',
    },
    {
      try: [
        'Play C, G, D, A and E major chords in turn, counting one more sharp each time.',
        'Loop Am, Dm, G, C, and listen for each chord pulling into the next.',
        'Start on C and say the flat keys going the other way: F, B♭, E♭, A♭, D♭.',
      ],
    },
  ],

  neighbors: [
    {
      p: 'Clockwise neighbors differ by one raised note; counterclockwise neighbors by one lowered note. G major is C major with F raised. F major is C major with B lowered. Six notes stay put, so moving between them feels like a small turn, not a jump.',
    },
    {
      keys: {
        notes: ['C4', 'D4', 'E4', 'F4', 'F#4', 'G4', 'A4', 'B4'],
        labels: ['C', 'D', 'E', 'F', 'F♯', 'G', 'A', 'B'],
        mark: ['F', 'F#'],
        caption: 'C major and G major share every key here except the pair in blue: C major uses F, G major uses F♯.',
      },
    },
    { h: 'IV and V live next door' },
    {
      p: 'A key’s two strongest chords after I sit on either side of it. In G major, IV is C, one step counterclockwise, and V is D, one step clockwise. The D chord holds the F♯ that marks the key, and hearing it is often what tells your ear “we’re in G now”.',
    },
    {
      roll: {
        chords: ['B3+D4+G4', 'C4+E4+G4', 'A3+D4+F#4', 'B3+D4+G4'],
        names: ['G · I', 'C · IV', 'D · V', 'G · I'],
        beats: 4,
        mark: ['F#'],
        caption: 'G, C, D, G. Its IV and V are G’s neighbors on the circle, and D brings the F♯.',
      },
    },
    { h: 'Sliding to a neighbor' },
    {
      p: 'Because neighbors share so much, many chords belong to both. C, Em, G and Am are in C major and in G major. A song can sit on those for a while, then add a D chord, and the key has shifted to G without a bump. Keys far apart on the circle, like C and F♯, share almost nothing, and a move between them sounds like a jolt.',
    },
    {
      try: [
        'Play C major, then G major, and notice that only one finger moves.',
        'Loop C, Am, Em, G, then add D. Hear the music settle into G.',
        'Play a C chord, then an F♯ chord. Hear how far apart they are.',
      ],
    },
  ],
}
