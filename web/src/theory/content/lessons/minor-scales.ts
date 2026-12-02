import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the minor-scales chapter's cards, by card id. */
export const minorScales: Lessons = {
  natural: [
    {
      p: 'Measured from its own tonic, natural minor has three notes lower than major: the *3rd, 6th and 7th*. The lowered 3rd sets the mood. The lowered 6th adds weight, and the lowered 7th takes away the leading tone, so the scale never quite insists on coming home.',
    },
    {
      keys: {
        notes: ['A3', 'B3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4'],
        labels: ['1', '2', '♭3', '4', '5', '♭6', '♭7', '1'],
        mark: ['C', 'F'],
        caption: 'A natural minor. Blue marks the top of each half step, B–C and E–F, which are also the ♭3 and ♭6.',
      },
    },
    { h: 'The sigh of ♭6 to 5' },
    {
      p: 'In major, the 6th sits a whole step above the 5th. In minor it’s only a half step above, so it sags down onto the 5th like a sigh. F falling to E in A minor is one of the most expressive moves in the scale. The chord built on it, *F major*, is a big part of the minor-key sound in pop and film music.',
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'A3+C4+F4', 'A3+C4+E4', 'G3+B3+D4', 'A3+C4+E4'],
        names: ['Am · i', 'F · ♭VI', 'Am · i', 'G · ♭VII', 'Am · i'],
        beats: [4, 4, 4, 2, 2],
        mark: ['F', 'G'],
        caption: 'Am, F, Am, G, Am. The ♭6 and ♭7 give natural minor two of its own chords, F and G. On top, F sighs back down to E.',
      },
    },
    { h: 'Hearing it' },
    {
      p: 'Without a leading tone, natural minor sounds open and a little modal, more folk song and rock ballad than classical drama. Try it in C and you get three flats: C D E♭ F G A♭ B♭. Those are the same three notes you lower from C major.',
    },
    {
      try: [
        'Hold a low A and play the white keys from A to A, slowly.',
        'Play A natural minor and stop on F, then let it fall to E.',
        'Loop Am, F, Am, G. Then play the same loop in C minor: Cm, A♭, Cm, B♭.',
      ],
    },
  ],

  relative: [
    {
      p: 'Relative keys use the same notes but a different home. That changes everything about how the notes feel. In C major, A minor is the vi chord, a sad corner of a happy key. In A minor, C major is the III chord, a bright corner of a sad one.',
    },
    { h: 'Finding it fast' },
    {
      p: 'From the major tonic, go down three half steps, a minor 3rd, and *skip one letter*: C down to A, G down to E, E♭ down to C. Or count up to degree 6. Either way, the key signature stays the same.',
    },
    {
      list: ['G major and *E minor*: one sharp.', 'D major and *B minor*: two sharps.', 'F major and *D minor*: one flat.', 'B♭ major and *G minor*: two flats.', 'E♭ major and *C minor*: three flats.'],
    },
    {
      keys: {
        notes: ['E4', 'F#4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5'],
        labels: ['1', '2', '♭3', '4', '5', '♭6', '♭7', '1'],
        mark: ['F#'],
        caption: 'E minor, the relative minor of G major. It borrows G’s one sharp, F♯.',
      },
    },
    { h: 'Same chords, different home' },
    {
      p: 'Pop leans on this all the time. The four chords C, G, Am and F belong to both keys. Start and end on C and the loop sounds hopeful. Start and end on Am and the very same chords sound wistful. Many songs use the difference on purpose: a verse that circles A minor, then a chorus that opens out onto C.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'B3+D4+G4', 'A3+C4+E4', 'A3+C4+F4', '-', 'A3+C4+E4', 'A3+C4+F4', 'C4+E4+G4', 'B3+D4+G4'],
        names: ['C', 'G', 'Am', 'F', '', 'Am', 'F', 'C', 'G'],
        beats: [2, 2, 2, 2, 1, 2, 2, 2, 2],
        caption: 'The same four chords twice. Starting on C sounds major; starting on Am sounds minor.',
      },
    },
    {
      try: [
        'Loop C, G, Am, F a few times, then loop Am, F, C, G. Decide which chord feels like home each time.',
        'Find the relative minor of D major by going down three half steps. Play its scale and check it has F♯ and C♯.',
      ],
    },
  ],

  parallel: [
    {
      p: 'Parallel keys share the one thing that matters most to your ear: home. That makes switching between them easy to follow. The tonic stays put, the bass note stays put, and only the color changes, as if someone dimmed the lights.',
    },
    {
      keys: {
        notes: ['C4', 'D4', 'Eb4', 'F4', 'G4', 'Ab4', 'Bb4', 'C5'],
        labels: ['1', '2', '♭3', '4', '5', '♭6', '♭7', '1'],
        mark: ['Eb', 'Ab', 'Bb'],
        caption: 'C natural minor. The three blue keys are C major’s E, A and B, each lowered a half step.',
      },
    },
    { h: 'Relative or parallel?' },
    {
      list: ['*Relative*: same notes, different tonic. C major and A minor.', '*Parallel*: same tonic, different notes. C major and C minor.'],
    },
    {
      p: 'C minor’s relative major is E♭ major, which is why C minor has three flats. Its parallel major is C major, with none.',
    },
    { h: 'Borrowing across' },
    {
      p: 'Because the tonic is shared, songs in major often grab chords from the parallel minor. The best-known example ends a level in Super Mario Bros.: A♭ to B♭ to C. A♭ and B♭ are chords from C minor, and landing on C major after them sounds triumphant. Producers do the same trick at song scale, dropping a chorus into the parallel minor for a darker final pass.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'Ab3+C4+Eb4', 'Bb3+D4+F4', 'C4+E4+G4'],
        names: ['C · I', 'A♭ · ♭VI', 'B♭ · ♭VII', 'C · I'],
        beats: [4, 2, 2, 4],
        mark: ['Ab', 'Eb', 'Bb'],
        caption: 'C, A♭, B♭, C. Blue marks the notes borrowed from C minor.',
      },
    },
    {
      try: [
        'Play C major, then play it again with E, A and B lowered.',
        'Alternate a C chord and a C minor chord over a held low C.',
        'Loop C, A♭, B♭, C. Then try Cm, A♭, B♭, Cm, which stays in C minor the whole way.',
      ],
    },
  ],

  harmonic: [
    { h: 'A leading tone for minor' },
    {
      p: 'Harmonic minor exists for one chord. In A natural minor, the chord on degree 5 is *E minor*, E G B. It has no leading tone, so it drifts back to Am instead of pulling. Raise G to G♯ and that chord becomes *E major*, with G♯ a half step under A. Now V to i resolves as firmly as it does in major.',
    },
    {
      roll: {
        chords: ['E3+G3+B3', 'A3+C4+E4', '-', 'E3+G#3+B3', 'A3+C4+E4'],
        names: ['Em · v', 'Am · i', '', 'E · V', 'Am · i'],
        beats: [4, 4, 1, 4, 4],
        mark: ['G#'],
        caption: 'Em to Am, then E to Am. With G♯, the second ending sounds like a real arrival.',
      },
    },
    { h: 'The exotic gap' },
    {
      p: 'Raising G opens a step and a half between F and G♯. It’s three half steps, the same size as a minor 3rd, but it’s spelled as a 2nd, F to G, so it’s called an *augmented 2nd*. In a melody it sounds dramatic and old-world. Classical composers, flamenco players, neoclassical metal guitarists and film composers all reach for it.',
    },
    {
      keys: {
        notes: ['A3', 'B3', 'C4', 'D4', 'E4', 'F4', 'G#4', 'A4'],
        labels: ['1', '2', '♭3', '4', '5', '♭6', '7', '1'],
        mark: ['F', 'G#'],
        caption: 'A harmonic minor. The blue pair, F and G♯, is the step and a half.',
      },
    },
    {
      p: 'Most minor-key songs use harmonic minor this way: natural minor for the melody and most chords, and the raised 7th only in the V chord, right before home.',
    },
    {
      try: [
        'Play Em to Am, then E to Am. Listen to the top of the E chord rise into A.',
        'Play A harmonic minor slowly, and linger on F to G♯.',
        'In C minor, the raised 7th is B natural. Play G to Cm, then Gm to Cm.',
      ],
    },
    {
      aside:
        'Harmonic Minor is one of the scales in a clip’s scale chooser. Set it to A Harmonic Minor and the G♯ row is highlighted in the piano roll instead of G, so it’s easy to see which 7th you’re using.',
      label: 'In Live',
    },
  ],

  melodic: [
    {
      p: 'Raise the 6th as well as the 7th and the gap is gone: F♯ to G♯ is a plain whole step. Look at the top half of the scale, E F♯ G♯ A. It’s exactly the top half of A major. So melodic minor is a useful thing to know in a second way: it’s a *major scale with a lowered 3rd*.',
    },
    {
      roll: {
        chords: ['A3', 'B3', 'C4', 'D4', 'E4', 'F#4', 'G#4', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4', 'B3', 'A3'],
        names: ['1', '2', '♭3', '4', '5', '6', '7', '1', '♭7', '♭6', '5', '4', '♭3', '2', '1'],
        beats: [1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2],
        mark: ['F#', 'G#'],
        caption: 'A melodic minor the classical way: F♯ and G♯ going up, back to G and F coming down.',
      },
    },
    { h: 'Why classical music changes direction' },
    {
      p: 'Going up, the raised 6th and 7th lead smoothly into the tonic. Coming down there’s no tonic to aim for, so the lowered notes return and the line sounds properly minor again. Jazz keeps the raised notes both ways and treats the result as a scale in its own right, a source of rich chords.',
    },
    { h: 'The line cliché' },
    {
      p: 'You’ve heard melodic minor’s notes in one famous move: a line that falls by half steps inside a held minor chord. In C minor, C falls to B, B♭, then A. B and A are melodic minor’s raised 7th and 6th. “My Funny Valentine” opens this way, and the guitar intro of “Stairway to Heaven” walks a similar line down from A.',
    },
    {
      roll: {
        chords: ['C4+Eb4+G4+C5', 'C4+Eb4+G4+B4', 'C4+Eb4+G4+Bb4', 'C4+Eb4+G4+A4'],
        names: ['Cm', 'Cm(maj7)', 'Cm7', 'Cm6'],
        beats: 4,
        mark: ['B', 'A'],
        caption: 'A C minor chord with a line falling inside it. Blue marks the two notes from melodic minor.',
      },
    },
    {
      try: [
        'Play A melodic minor up and A natural minor down, as in the figure.',
        'Play C D E♭ F G A B C and hear it as C major with one note changed.',
        'Hold a C minor chord in your left hand and play C, B, B♭, A on top, one bar each.',
      ],
    },
  ],

  third: [
    {
      p: 'Why does one note carry so much? The root and 5th are shared by both chords, and they’re stable and neutral on their own. The 3rd is the only note left to choose: *four* half steps above the root for major, *three* for minor. That single half step decides the color of the whole chord.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+Eb4+G4', 'C4+E4+G4', 'C4+Eb4+G4', '-', 'C4+G4+C5'],
        names: ['C', 'Cm', 'C', 'Cm', '', 'C5'],
        beats: [2, 2, 2, 2, 1, 4],
        mark: ['E', 'Eb'],
        caption: 'C and Cm back and forth, then C5: root and 5th only, with no 3rd at all.',
      },
    },
    { h: 'Leaving it out' },
    {
      p: 'Take the 3rd away and the chord is neither major nor minor. Rock guitar’s *power chord*, C and G, does exactly that, which is why one power chord riff works under a major or a minor melody. Producers use the same idea: a pad of open 5ths keeps a track ambiguous until a bass line or a vocal supplies the 3rd and reveals the mood.',
    },
    { h: 'The 3rd in a melody' },
    {
      p: 'A melody tells you major or minor too, even with no chords. Any tune that touches the 3rd above home has chosen. C E G sounds like a bugle call; C E♭ G sounds like the start of something sad.',
    },
    {
      keys: {
        notes: ['C4', 'Eb4', 'E4', 'G4'],
        labels: ['1', '♭3', '3', '5'],
        mark: ['Eb'],
        caption: 'Two 3rds above C, a half step apart. E makes it major; E♭ makes it minor.',
      },
    },
    {
      try: [
        'Alternate C and Cm slowly, and listen only to the middle note.',
        'Play C and G together, then sing E over them, then E♭.',
        'Try the same switch on other chords: A and Am, D and Dm, E and Em.',
      ],
    },
  ],
}
