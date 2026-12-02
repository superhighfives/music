import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the chords-in-a-key chapter's cards, by card id. */
export const chordsInAKey: Lessons = {
  degrees: [
    { h: 'Same recipe, different results' },
    {
      p: 'Every chord in the key is built the same way: take a note of the scale and add every other scale note above it. They don’t all come out the same, because the major scale’s steps are uneven. Start on C and the first 3rd, C to E, spans four half steps: major. Start on D and D to F spans only three: minor. Start on B and both 3rds are minor, B D F, so the 5th shrinks to a tritone: diminished.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'D4+F4+A4', 'E4+G4+B4', 'F4+A4+C5', 'G4+B4+D5', 'A4+C5+E5', 'B4+D5+F5', 'C5+E5+G5'],
        names: ['C', 'Dm', 'Em', 'F', 'G', 'Am', 'B°', 'C'],
        beats: 1,
        caption: 'The seven triads of C major, all on white keys. Three major, three minor, one diminished.',
      },
    },
    { h: 'A family that shares seven notes' },
    {
      p: 'Because they’re all made from the same seven notes, these chords sound like they belong together. Any melody in C fits over some of them, and neighbors share notes. Chords whose roots are a 3rd apart share two: C and Am both hold C and E, C and Em both hold E and G. That overlap is why C to Am sounds so smooth.',
    },
    {
      keys: {
        notes: ['A3', 'C4', 'E4', 'G4'],
        labels: ['Am', 'both', 'both', 'C'],
        mark: ['C', 'E'],
        caption: 'C is C E G and Am is A C E. Blue marks the two notes they share.',
      },
    },
    { h: 'Most songs stay in the family' },
    {
      p: 'A huge share of pop uses nothing but these seven chords, and most of it skips B°. “Let It Be” is C, G, Am and F: four members of C major’s family. When a song does step outside, it stands out, and later chapters cover how.',
    },
    {
      try: [
        'Play the seven chords up and down with one hand shape, naming each quality: major, minor, minor, major, major, minor, diminished.',
        'Make a four-chord loop using any of them except B°, such as Am F C G. Play it until it feels like a song.',
        'Play C to Am, then C to Em. Listen for the two notes that stay put each time.',
      ],
    },
  ],

  numerals: [
    { h: 'Why the pattern never changes' },
    {
      p: 'Every major scale has the same steps: whole, whole, half, whole, whole, whole, half. So the chord on the 2nd degree is always minor, the chord on the 5th is always major, and the 7th is always diminished, whatever the key. Roman numerals capture that: they name a chord by its *place in the key*, not by its letter.',
    },
    {
      list: [
        '*C major*: C Dm Em F G Am B°',
        '*G major*: G Am Bm C D Em F♯°',
        '*F major*: F Gm Am B♭ C Dm E°',
        'In all three: I ii iii IV V vi vii°',
      ],
    },
    {
      roll: {
        chords: ['G3+B3+D4', 'A3+C4+E4', 'B3+D4+F#4', 'C4+E4+G4', 'D4+F#4+A4', 'E4+G4+B4', 'F#4+A4+C5', 'G4+B4+D5'],
        names: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°', 'I'],
        beats: 1,
        mark: ['F#'],
        caption: 'The seven chords of G major, by numeral. The F♯ the key needs shows up in iii, V and vii°.',
      },
    },
    { h: 'More marks you’ll see' },
    {
      p: 'Numerals pick up extra symbols the same way chord names do. *V7* is the chord on 5 with a 7th added; *IVmaj7* is a major 7th on 4. A flat in front, like *♭VII*, means a chord built on a note outside the key, as in the modes chapter. Session players in Nashville use plain numbers instead, 1 4 5, with a minor chord written 6m or 6−. Same idea, different spelling.',
    },
    { h: 'Hearing in numerals' },
    {
      p: 'Here’s the real payoff. V to I sounds like V to I in every key: the same pull, just higher or lower. Learn the sound of each numeral relative to home and you can work out songs by ear without knowing what key they’re in.',
    },
    {
      try: [
        'Play the seven chords of G major, saying the numerals, not the letters.',
        'Do the same in F major. Notice the B♭ in IV and in vii°.',
        'Play I–IV–V–I in C, then in G, then in F. Listen to how the shape sounds the same each time.',
      ],
    },
  ],

  'minor-keys': [
    { h: 'Same chords, new home' },
    {
      p: 'A minor uses the same notes as C major, so it uses the same seven chords. Only the starting point moves. Start the list on Am and the numerals shift: Am is now *i*, C is *III*, G is *VII*. The diminished chord is now ii°, B D F.',
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'B3+D4+F4', 'C4+E4+G4', 'D4+F4+A4', 'E4+G4+B4', 'F4+A4+C5', 'G4+B4+D5', 'A4+C5+E5'],
        names: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII', 'i'],
        beats: 1,
        caption: 'The chords of A natural minor: C major’s chords, counted from A.',
      },
    },
    { h: 'The weak v and the strong V' },
    {
      p: 'In natural minor, v is Em: E G B. Its G sits a whole step below A, too far to lean on it, so v to i sounds soft and modal. Raise G to G♯ and the chord becomes *E major*, E G♯ B. Now there’s a *leading tone* a half step under the tonic, and V to i lands as firmly as V to I in major. In C minor the same fix turns Gm into G: G B D, with B natural.',
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'A3+D4+F4', 'G#3+B3+E4', 'A3+C4+E4'],
        names: ['i · Am', 'iv · Dm', 'V · E', 'i · Am'],
        beats: [2, 2, 2, 4],
        mark: ['G#'],
        caption: 'i, iv, V, i in A minor. The G♯ steps up to A at the end, and that half step is the pull.',
      },
    },
    { h: 'Songs mix both' },
    {
      p: 'Pop and rock in minor often keep the natural-minor chords: i–VI–VII, Am F G, has a rolling, epic sound with no leading tone at all. Classical, Latin, jazz and a lot of film music save the major V for the moment just before home. Many songs do both, VII on the way and V at the cadence.',
    },
    {
      try: [
        'Loop Am, F, G, Am. Then loop Am, Dm, E, Am. Compare how each one comes home.',
        'In C minor, play Cm, Fm, Gm, Cm, then Cm, Fm, G, Cm. The only change is B♭ to B.',
        'Sing the top note of each chord in the second loop and listen for G♯ rising to A.',
      ],
    },
  ],

  primary: [
    { h: 'Three chords cover the scale' },
    {
      p: 'C E G, F A C and G B D: between them, I, IV and V hold all seven notes of C major, with C and G in two chords each. So whatever note a melody lands on, at least one of the three fits under it. That’s why you can harmonize almost any simple tune with just these chords.',
    },
    {
      keys: {
        notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4'],
        labels: ['I IV', 'V', 'I', 'IV', 'I V', 'IV', 'V'],
        caption: 'Each note of C major and the primary chords it belongs to.',
      },
    },
    { h: 'Home, away, tension' },
    {
      p: 'The three also do three different jobs. *I* is home. *IV* steps away from it, gently. *V* builds tension that pulls back to I. Home, away, tension, home is a complete little story, and the cadences chapter shows how much music runs on it.',
    },
    { h: 'The twelve-bar blues' },
    {
      p: 'The most famous three-chord form is the *12-bar blues*, which carried early rock ’n’ roll and is still everywhere. Countless other songs, from “La Bamba” to “Twist and Shout”, loop I, IV and V in a shorter cycle.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+E4+G4', 'C4+E4+G4', 'C4+E4+G4', 'C4+F4+A4', 'C4+F4+A4', 'C4+E4+G4', 'C4+E4+G4', 'B3+D4+G4', 'C4+F4+A4', 'C4+E4+G4', 'B3+D4+G4'],
        names: ['I', 'I', 'I', 'I', 'IV', 'IV', 'I', 'I', 'V', 'IV', 'I', 'V'],
        beats: 2,
        caption: 'The 12-bar blues in C, one column per bar: four bars of I, two of IV, two of I, then V, IV, I, and V to turn around.',
      },
    },
    {
      try: [
        'Play the 12-bar blues in C, four beats per chord, using the voicings in the figure.',
        'Hum a melody over it. Whenever a note clashes, check which of the three chords it belongs to.',
        'Play it in G: G for I, C for IV, D for V.',
      ],
    },
  ],

  transpose: [
    { h: 'Same shape, any key' },
    {
      p: 'I–V–vi–IV is the backbone of so many hits that it’s often just called the *four-chord progression*. “Let It Be” plays it in C, “With or Without You” in D, “Don’t Stop Believin’” in E. The letters change, but the numerals, and the feeling, stay the same.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'B3+D4+G4', 'C4+E4+A4', 'C4+F4+A4', '-', 'B3+D4+G4', 'A3+D4+F#4', 'B3+E4+G4', 'C4+E4+G4'],
        names: ['I · C', 'V · G', 'vi · Am', 'IV · F', '', 'I · G', 'V · D', 'vi · Em', 'IV · C'],
        beats: [2, 2, 2, 2, 1, 2, 2, 2, 2],
        mark: ['F#'],
        caption: 'I–V–vi–IV in C, then in G. Every chord has moved up a 5th; the F♯ is the one note G major needs.',
      },
    },
    { h: 'Two ways to move it' },
    {
      list: [
        '*By scale*: write out the new key’s scale, then pick the 1st, 5th, 6th and 4th degrees. In D: D, A, Bm, G.',
        '*By distance*: move every chord the same interval. C to D is up a whole step, so G becomes A, Am becomes Bm, F becomes G.',
      ],
    },
    {
      p: 'The first way is better for learning, because it makes you think in the key. The second is faster when you’re in a hurry.',
    },
    { h: 'Why it matters in practice' },
    {
      p: 'Singers have ranges, and a song that sits perfectly in C may be too low in someone else’s voice. Thinking in numerals means you can move a whole song in seconds, and that you can recognize the same progression across songs that sound nothing alike.',
    },
    {
      try: [
        'Play I–V–vi–IV in C, then in G as in the figure.',
        'Work it out in D and in A, by scale: D A Bm G, then A E F♯m D.',
        'Sing a melody over it in one key, then move up a step and sing it again.',
      ],
    },
    {
      aside:
        'In the MIDI Note Editor, select all the notes of a progression and press the up arrow seven times. Each press moves the notes a half step, so seven takes the loop from C to G, and every chord keeps its numeral. Shift with an arrow key moves by an octave.',
      label: 'In Live',
    },
  ],
}
