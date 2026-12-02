import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the progressions chapter's cards, by card id. */
export const progressions: Lessons = {
  'four-chords': [
    { h: 'Why it loops so well' },
    {
      p: 'The loop visits every job a chord can do. *I* is home, *V* is tension, *vi* is a softer, shadowed home, and *IV* leans away. Then IV falls back to I, a gentle move rather than a hard V–I cadence, so the loop restarts without ever sounding finished. That’s why a song can sit on it for three minutes.',
    },
    {
      p: 'It also voice-leads beautifully. Played the way a pianist would, almost nothing moves: the C stays put in three of the four chords, and the other notes shift by a step.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'B3+D4+G4', 'C4+E4+A4', 'C4+F4+A4'],
        names: ['I · C', 'V · G', 'vi · Am', 'IV · F'],
        beats: 4,
        mark: ['C'],
        caption: 'I–V–vi–IV in C, voiced close. The C on the bottom only leaves for the G chord, dipping to B and coming straight back.',
      },
    },
    { h: 'Where you start sets the mood' },
    {
      p: 'Because it’s a loop, the ear hears its first chord as home, at least at first. Rotate it and the same four chords take on a new character:',
    },
    {
      list: [
        '*I–V–vi–IV*, C G Am F: bright and confident.',
        '*vi–IV–I–V*, Am F C G: wistful, almost minor.',
        '*IV–I–V–vi*, F C G Am: yearning, starting away from home.',
      ],
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'A3+C4+F4', 'G3+C4+E4', 'G3+B3+D4'],
        names: ['vi · Am', 'IV · F', 'I · C', 'V · G'],
        beats: 4,
        caption: 'vi–IV–I–V. Same chords, same order, but opening on A minor colors everything after it.',
      },
    },
    {
      p: 'Since the harmony never changes, songs built on this loop make their shape with everything else. Producers strip the verse down to a pad and a kick, open a filter through the pre-chorus, and bring in the full drums for the chorus, all over the same four chords.',
    },
    {
      try: [
        'Loop C G Am F for four bars, then start the same loop on Am. Notice how the mood shifts before anything else changes.',
        'Now start it on F. Does it feel like the song hasn’t arrived yet?',
        'Hold a single high C over all four chords. It fits C, Am and F, and rubs against G, which makes that bar feel like tension.',
      ],
    },
  ],

  fifties: [
    { h: 'Home, away, tension, home' },
    {
      p: 'Swap the middle two chords of I–V–vi–IV and the loop changes character. Now V is the *last* chord, so every four bars ends with a real V–I cadence into the top. Where I–V–vi–IV drifts, the 50s progression closes. It’s a complete little journey each time round, which suits ballads and slow dances.',
    },
    {
      p: 'Watch the roots, too. C falls a 3rd to A, A falls a 3rd to F, then F steps up to G and G falls a 5th home. The two 3rds are gentle, each chord sharing two notes with the last, and the G to C at the end is the strongest move of all.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+E4+A4', 'C4+F4+A4', 'B3+D4+G4'],
        names: ['I · C', 'vi · Am', 'IV · F', 'V · G'],
        beats: 4,
        mark: ['B'],
        caption: 'I–vi–IV–V in C. The B in the G chord is the leading tone, and it pulls the loop back up to C every time.',
      },
    },
    { h: 'The ii version' },
    {
      p: 'Replace IV with *ii* and you get *I–vi–ii–V*, C Am Dm G, the turnaround behind countless standards and piano duets. Now the roots from A onward all fall by 5ths: A to D to G to C. It sounds even more inevitable, and slightly jazzier.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+E4+A4', 'D4+F4+A4', 'B3+D4+G4'],
        names: ['I · C', 'vi · Am', 'ii · Dm', 'V · G'],
        beats: 4,
        caption: 'I–vi–ii–V. Dm has the same job as F, leading toward V, with one note different.',
      },
    },
    {
      p: 'The progression is tied to doo-wop, often played as a slow triplet feel with the piano hitting every beat in three. “Stand By Me” runs on it, and so does the verse of “Every Breath You Take”, proof that it didn’t stay in the 50s.',
    },
    {
      try: [
        'Play C Am F G for four bars, then C G Am F. Notice that the first one feels finished every time it loops.',
        'Swap F for Dm and play C Am Dm G. Then try it with sevenths: Cmaj7 Am7 Dm7 G7.',
        'Play the bass alone, C A F G, and sing the melody of a doo-wop song you know over it.',
      ],
    },
  ],

  'two-five-one': [
    { h: 'Guide tones' },
    {
      p: 'Strip each chord down to its *3rd* and *7th*, the two notes that say whether it’s major, minor or dominant, and ii–V–I turns into two voices moving by half step or not at all. Jazz players call these the *guide tones*, and they’re the reason the progression sounds so smooth.',
    },
    {
      roll: {
        chords: ['C4+F4', 'B3+F4', 'B3+E4'],
        names: ['Dm7', 'G7', 'Cmaj7'],
        beats: 4,
        caption: 'Just the 3rds and 7ths. C, the 7th of Dm7, falls to B, the 3rd of G7. Then F, the 7th of G7, falls to E, the 3rd of Cmaj7.',
      },
    },
    {
      p: 'In G7, the B and F form a tritone, the most restless interval in the key. Each note resolves by half step, B up to C or F down to E, and that’s what makes V–I feel like arriving. The ii chord sets it up: its roots fall a 5th into V, which then falls a 5th into I.',
    },
    {
      roll: {
        chords: ['D4+F4+A4+C5', 'D4+F4+G4+B4', 'C4+E4+G4+B4'],
        names: ['ii7 · Dm7', 'V7 · G7', 'Imaj7 · Cmaj7'],
        beats: [4, 4, 8],
        mark: ['F', 'B'],
        caption: 'The full chords. Blue marks F and B, the tritone inside G7, and where they come from and go.',
      },
    },
    { h: 'In minor, and in songs' },
    {
      p: 'In C minor the progression darkens: *iiø7–V7–i*, Dm7♭5 G7 Cm. The ii chord has an A♭, and the G7 often picks one up too, as a ♭9. Standards chain major and minor ii–V–Is through several keys; “Autumn Leaves” is built almost entirely from them.',
    },
    {
      p: 'Outside jazz, ii–V–I with 9ths and 7ths is the backbone of neo-soul and lo-fi hip hop, usually looped slowly with soft, warm voicings.',
    },
    {
      try: [
        'With one hand, play only the guide tones: C+F, B+F, B+E. Hear how little moves.',
        'Play the full Dm7 G7 Cmaj7, then the same shape in F: Gm7 C7 Fmaj7.',
        'Try the minor version, Dm7♭5 G7 Cm, and compare its color with the major one.',
      ],
    },
  ],

  andalusian: [
    { h: 'A bass line first' },
    {
      p: 'The Andalusian cadence is really a bass line with chords on top. The bass walks down four steps of the minor scale, A G F E, a figure so old it has its own name: the *descending tetrachord*, or lament bass. Each note gets a major or minor triad from the key, and in close position every voice slides down together.',
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'G3+B3+D4', 'F3+A3+C4', 'E3+G#3+B3'],
        names: ['i · Am', '♭VII · G', '♭VI · F', 'V · E'],
        beats: 4,
        mark: ['G#'],
        caption: 'Am G F E in close position. The whole shape steps down, and then G♯ arrives in the last chord.',
      },
    },
    {
      p: 'The first three chords come straight from A natural minor. The last one borrows G♯ from harmonic minor, which turns E minor into E major. That G♯ is a leading tone, a half step below A, so the loop has a strong pull back to the top. Notice the G natural two chords earlier: hearing G and then G♯ so close together is a big part of the Spanish color.',
    },
    { h: 'Which chord is home?' },
    {
      p: 'In flamenco, the E chord often feels like home rather than A minor. Heard that way, F to E is a half step falling onto the tonic, the Phrygian sound. Pop songs usually treat Am as home instead, as in “Hit the Road Jack” and Del Shannon’s “Runaway”. The chords are identical; the emphasis decides.',
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'G3+B3+D4', 'F3+A3+C4', 'E3+G#3+B3', 'F3+A3+C4', 'E3+G#3+B3'],
        names: ['Am', 'G', 'F', 'E', 'F', 'E'],
        beats: [2, 2, 2, 2, 2, 6],
        drone: 'E2',
        mark: ['F'],
        caption: 'The same chords over a held low E, ending F to E. Now E sounds like home and F leans onto it.',
      },
    },
    {
      try: [
        'Loop Am G F E in A minor. Then move it to E minor: Em D C B.',
        'Replace the last chord with E minor. The loop still works, but the pull back to Am is much weaker.',
        'Play the loop and stop on E. Does it sound unfinished, or like a destination?',
      ],
    },
  ],

  blues: [
    { h: 'A form built for lyrics' },
    {
      p: 'The twelve bars split into three lines of four, and the classic blues lyric fits them exactly. Line one is sung over I. The *same* line is sung again over IV, which makes it sound different the second time. Line three answers it, over V, IV and back to I. Call it AAB: statement, repeat, punchline.',
    },
    {
      roll: {
        chords: [
          'C4+E4+G4+Bb4',
          'C4+E4+G4+Bb4',
          'C4+E4+G4+Bb4',
          'C4+E4+G4+Bb4',
          'C4+Eb4+F4+A4',
          'C4+Eb4+F4+A4',
          'C4+E4+G4+Bb4',
          'C4+E4+G4+Bb4',
          'B3+D4+F4+G4',
          'C4+Eb4+F4+A4',
          'C4+E4+G4+Bb4',
          'C4+E4+G4+Bb4',
        ],
        names: ['C7', '', '', '', 'F7', '', 'C7', '', 'G7', 'F7', 'C7', ''],
        beats: 4,
        mark: ['Bb', 'Eb'],
        caption: 'A 12-bar blues in C, one column per bar. Blue marks B♭ and E♭, the blue notes that the 7th chords carry.',
      },
    },
    { h: 'Why every chord is a 7th' },
    {
      p: 'In C, C7 contains *B♭*, and F7 contains *E♭*. Those are the ♭7 and ♭3 of C, the same blue notes a singer bends toward. So the chords themselves are bluesy, not just the melody. It also means the singer can use E♭ and E, or B♭ and B, almost anywhere, and something in the band agrees.',
    },
    { h: 'Common changes' },
    {
      list: [
        '*Quick change*: IV in bar 2, then back to I for bars 3 and 4.',
        '*Turnaround*: V in bar 12 instead of I, which sends the form back to the top.',
        '*Shuffle*: the band swings the eighths, long-short.',
      ],
    },
    {
      roll: {
        chords: ['C3+G3', 'C3+A3', 'C3+Bb3', 'C3+A3', 'C3+G3', 'C3+A3', 'C3+Bb3', 'C3+A3'],
        beats: 1,
        mark: ['Bb'],
        caption: 'The classic left-hand boogie over C7: 5, 6, ♭7, 6. Move it up to F and G for the other chords.',
      },
    },
    {
      try: [
        'Play the twelve bars with C7, F7 and G7, counting the bars out loud.',
        'Add the quick change and the turnaround, and loop it twice.',
        'Play the left-hand pattern under it, swung, and make up a three-line lyric: say one line twice, then answer it.',
      ],
    },
  ],

  roots: [
    { h: 'Three kinds of move' },
    {
      p: 'You can predict how two chords will sound together from how far apart their roots are, because the distance decides how many notes they share.',
    },
    {
      list: [
        '*Down a 5th* (G to C): one note in common, and the old root becomes the new chord’s 5th. The ear hears the second chord as where the first was headed.',
        '*By step* (F to G): no notes in common. Every voice moves, so it sounds fresh, but with no strong pull.',
        '*By a 3rd* (C to Am): two notes in common. Only one voice moves, so the change is soft, almost a recoloring.',
      ],
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+E4+A4', '-', 'A3+C4+F4', 'B3+D4+G4', '-', 'B3+D4+G4', 'C4+E4+G4'],
        names: ['C', 'Am', '', 'F', 'G', '', 'G', 'C'],
        beats: [2, 2, 1, 2, 2, 1, 2, 2],
        caption: 'A 3rd, a step and a 5th. C to Am moves one note. F to G moves all three. G to C settles.',
      },
    },
    { h: 'Chains of 5ths' },
    {
      p: 'String falling 5ths together and you get progressions that seem to roll downhill toward home: *vi–ii–V–I*, Am Dm G C. Each chord pulls toward the next, and the last pull is the strongest. Go further back and the chain runs through the whole key, the circle-of-5ths sequence behind countless standards and Baroque pieces.',
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'A3+D4+F4', 'B3+D4+G4', 'C4+E4+G4'],
        names: ['vi · Am', 'ii · Dm', 'V · G', 'I · C'],
        beats: 4,
        caption: 'Roots A, D, G, C: three falling 5ths in a row, each one landing a little closer to home.',
      },
    },
    {
      p: 'Going the other way, *up* a 5th (C to G), sounds like opening a door rather than closing one. Rock leans on moves against the grain, like V to IV in bar 10 of the blues, and they sound relaxed and a bit loose for exactly that reason.',
    },
    {
      try: [
        'Play G to C, then C to G. Which sounds like an ending?',
        'Play C Am F G, then C F G C, and count how many notes move in each change.',
        'Play Am Dm G C slowly, then try E7 Am Dm G C, adding one more falling 5th to the front.',
      ],
    },
  ],
}
