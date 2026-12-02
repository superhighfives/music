import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the borrowed-chords chapter's cards, by card id. */
export const borrowedChords: Lessons = {
  mixture: [
    { h: 'Why borrowing doesn’t change the key' },
    {
      p: 'C major and C minor share their most important note: C. Because the home stays put, a chord from C minor can drop into a C major song and the ear still knows where it is. It hears a shadow passing over the key, not a new key. Compare A minor, the *relative* minor, which shares all of C major’s notes but has a different home. Borrowing from that one isn’t borrowing at all.',
    },
    {
      keys: {
        notes: ['C4', 'D4', 'Eb4', 'F4', 'G4', 'Ab4', 'Bb4', 'C5'],
        labels: ['1', '2', '♭3', '4', '5', '♭6', '♭7', '1'],
        mark: ['Eb', 'Ab', 'Bb'],
        caption: 'C natural minor. The three marked notes are the ones C major doesn’t have, and every borrowed chord brings at least one of them.',
      },
    },
    { h: 'The chords you can borrow' },
    {
      list: [
        '*iv*, Fm: F A♭ C. Wistful, the most common.',
        '*♭VII*, B♭: B♭ D F. Confident, rock and roll.',
        '*♭VI*, A♭: A♭ C E♭. Dramatic, cinematic.',
        '*♭III*, E♭: E♭ G B♭. Bold, a little brassy.',
        '*iiø7*, Dm7♭5: D F A♭ C. A darker way into V.',
      ],
    },
    {
      roll: {
        chords: ['Eb4+G4+Bb4', 'C4+F4+Ab4', 'Ab3+C4+Eb4', 'Bb3+D4+F4', 'C4+E4+G4'],
        names: ['♭III · E♭', 'iv · Fm', '♭VI · A♭', '♭VII · B♭', 'I · C'],
        beats: [2, 2, 2, 2, 4],
        mark: ['Eb', 'Ab', 'Bb'],
        caption: 'Four chords borrowed from C minor, then home to C major. Blue marks the notes from minor.',
      },
    },
    {
      p: 'The effect depends on contrast. One borrowed chord in a bright progression stands out, like a cloud over the sun. The E natural in the C chord that follows sounds brighter for having just heard E♭. The Beatles leaned on this constantly, and so does film music, where a single ♭VI can turn a scene.',
    },
    {
      try: [
        'Play C F G C, then C Fm G C. Listen for the one note that changed.',
        'Play C E♭ F C, then C A♭ B♭ C. Do they sound like C major with a shadow, or like a different key?',
        'Take a song loop you know in a major key and swap one chord for its borrowed version.',
      ],
    },
  ],

  'minor-four': [
    { h: 'A line that sighs' },
    {
      p: 'The minor iv is all about one note. IV has the 6th of the scale, A. Make the chord minor and that becomes A♭, the ♭6 from C minor, which sits a half step above G and leans down onto it. So I–IV–iv–I hides a chromatic line, G, A, A♭, G, that climbs one step and then sinks back slowly.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+F4+A4', 'C4+F4+Ab4', 'C4+E4+G4'],
        names: ['I · C', 'IV · F', 'iv · Fm', 'I · C'],
        beats: 4,
        mark: ['Ab'],
        caption: 'The top voice goes G, A, A♭, G. The A♭ is the only note not in C major, and it falls into the G of the home chord.',
      },
    },
    { h: 'Where it turns up' },
    {
      p: 'Radiohead’s “Creep” is built on it: I, III, IV, iv, in G. Moved to C, that’s C, E, F, Fm. The E major chord is a borrowed sound of its own, but listen to the top voice: G, G♯, A, A♭. It rises chromatically and then falls back, and the song’s whole ache is in that line.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'B3+E4+G#4', 'C4+F4+A4', 'C4+F4+Ab4'],
        names: ['I · C', 'III · E', 'IV · F', 'iv · Fm'],
        beats: 4,
        mark: ['G#', 'Ab'],
        caption: 'The “Creep” loop in C. G♯ and A♭ are the same key on the piano, but one is on its way up and the other on its way down.',
      },
    },
    {
      p: 'You don’t need IV first. The minor iv can go straight to I as a soft, sad ending: Fm to C, a minor version of the plagal “amen”. Add a 6th, Fm6, and it turns into a ballad or old-Hollywood cadence. Or play Fm7 to B♭7 to C, the *backdoor* progression, a gentler way home than V.',
    },
    {
      try: [
        'Play C F Fm C slowly, and sing the top line: G, A, A♭, G.',
        'Play C E F Fm in a loop.',
        'End a phrase with Fm to C, then with G to C. Which sounds more final, and which more tender?',
      ],
    },
  ],

  'flat-seven': [
    { h: 'Coming home without a leading tone' },
    {
      p: 'V pulls home because its 3rd, the leading tone B, sits a half step below C. ♭VII has B♭ instead, a whole step down, so it moves home without that tug. The cadence still sounds like an arrival, but a relaxed one: less “resolved at last”, more “here we are”.',
    },
    {
      roll: {
        chords: ['A3+C4+F4', 'B3+D4+G4', 'C4+E4+G4', '-', 'A3+C4+F4', 'Bb3+D4+F4', 'C4+E4+G4'],
        names: ['IV · F', 'V · G', 'I · C', '', 'IV · F', '♭VII · B♭', 'I · C'],
        beats: [2, 2, 4, 1, 2, 2, 4],
        mark: ['B', 'Bb'],
        caption: 'IV–V–I, then IV–♭VII–I. The B pulls up into C. The B♭ just steps aside.',
      },
    },
    { h: 'Why it sounds like rock' },
    {
      p: '♭VII is also the giveaway chord of Mixolydian, the major mode with a lowered 7th. Rock lives there, partly because guitar riffs built on open chords slide so easily between I, ♭VII and IV: think of the D, C, G of “Sweet Home Alabama”. Every move in that loop is a whole step or a 4th, simple and strong.',
    },
    {
      p: 'Played in order, *♭VII–IV–I* is a double plagal cadence: B♭ to F to C, the roots falling by 4ths twice. It’s the shape of the long coda of “Hey Jude”, which loops I–♭VII–IV–I for minutes and never feels like it needs V.',
    },
    {
      list: [
        '*I–♭VII–IV–I*: C B♭ F C. The anthem loop.',
        '*I–♭VII*: C B♭. A two-chord vamp, all swagger.',
        '*♭VII–I* at a cadence: in place of V–I, for a softer, open ending.',
      ],
    },
    {
      try: [
        'Play C F G C, then C F B♭ C. Listen to how the second one lands.',
        'Loop C B♭ F C with a strong strum or a driving eighth-note pulse.',
        'Move it to D, the guitar key: D C G D.',
      ],
    },
  ],

  'flat-six': [
    { h: 'Dark to light in three chords' },
    {
      p: 'Part of why ♭VI–♭VII–I sounds so triumphant is the trip through minor. A♭ major contains E♭, the ♭3 of C minor, so the first chord casts a shadow. B♭ lifts it. Then C major arrives with an E natural, and after hearing E♭ that E sounds brighter than usual. It’s a little darkness-to-light story, told in three chords that all rise by whole steps.',
    },
    {
      roll: {
        chords: ['Ab3+C4+Eb4', 'Bb3+D4+F4', 'C4+E4+G4'],
        names: ['♭VI · A♭', '♭VII · B♭', 'I · C'],
        beats: [2, 2, 6],
        mark: ['Eb', 'E'],
        caption: 'A♭, B♭, C. The E♭ in the first chord becomes E in the last. Every voice climbs together.',
      },
    },
    {
      p: 'Video game fans call it the *Mario cadence*, after the fanfare that ends a level in Super Mario Bros. Film composers use it for victories and arrivals, and stadium rock uses it for the last big chord of the night.',
    },
    { h: '♭VI as a surprise' },
    {
      p: '♭VI also makes a great *deceptive cadence*. The ear expects V to go to I. Send it to ♭VI instead, and every voice of G moves up by a step into A♭, sliding into somewhere unexpected and darker. From there, ♭VII and I bring it home.',
    },
    {
      roll: {
        chords: ['B3+D4+G4', 'C4+Eb4+Ab4', 'Bb3+D4+F4', 'C4+E4+G4'],
        names: ['V · G', '♭VI · A♭', '♭VII · B♭', 'I · C'],
        beats: [4, 4, 2, 6],
        mark: ['Ab', 'Eb'],
        caption: 'G sets up C, but A♭ arrives instead. Then B♭ and C finish the job, a bar late and bigger for it.',
      },
    },
    {
      try: [
        'Play A♭, B♭, C, holding the C. Then play F, G, C and compare.',
        'Play G to C, then G to A♭. Feel the floor drop.',
        'Put A♭ B♭ C at the end of a loop of C Am F G, as a final ending.',
      ],
    },
  ],

  flats: [
    { h: 'Numbers always measure from major' },
    {
      p: 'Roman numerals count from the major scale on the tonic, whatever key you’re in. A flat in front means the root is a half step lower than that degree. The case still means what it always does: uppercase for a major chord, lowercase for minor. So ♭VI in C is A♭ major, and ♭vi would be A♭ minor, which is rare.',
    },
    {
      keys: {
        notes: ['Ab3', 'C4', 'Eb4'],
        labels: ['♭6', '1', '♭3'],
        mark: ['Ab', 'Eb'],
        caption: '♭VI in C: A♭ C E♭. Labeled as degrees of C, it borrows two notes from C minor.',
      },
    },
    { h: 'The flat isn’t always a flat note' },
    {
      p: 'The ♭ lowers the *degree*, not the note name. In keys with sharps, the lowered degree is often a plain white key. In A major the 7th is G♯, so ♭VII is built on G: a G major chord, with no flats in sight.',
    },
    {
      keys: {
        notes: ['G3', 'B3', 'D4'],
        labels: ['♭7', '2', '4'],
        mark: ['G'],
        caption: '♭VII in A major is G major. The 7th of A major is G♯, so lowering it gives G natural.',
      },
    },
    {
      list: [
        'In *C*: ♭VI is A♭, ♭VII is B♭.',
        'In *G*: ♭VI is E♭, ♭VII is F.',
        'In *D*: ♭VI is B♭, ♭VII is C.',
        'In *A*: ♭VI is F, ♭VII is G.',
        'In *E*: ♭VI is C, ♭VII is D.',
      ],
    },
    {
      p: 'This is why rock guitarists love keys like E, A and D: the borrowed chords land on easy open shapes.',
    },
    {
      try: [
        'Find ♭VI and ♭VII in F major. (D♭ and E♭.)',
        'Play I–♭VI–♭VII–I in G: G E♭ F G.',
        'Play the same thing in E: E C D E. Notice there isn’t a single flat in it.',
      ],
    },
  ],

  picardy: [
    { h: 'Why end in major?' },
    {
      p: 'To ears in the 1600s and 1700s, a major chord sounded more stable and final than a minor one, so a minor piece often closed on the tonic with its 3rd raised. Many of Bach’s minor-key chorales end this way. The name is French, *tierce de Picardie*, and nobody is quite sure what Picardy has to do with it.',
    },
    {
      p: 'It’s easy to do because the major V of a minor key is already there. In A minor, E major leads home with its G♯. Instead of resolving to A C E, resolve to A C♯ E. The ear is expecting a minor chord, so the C♯ arrives as a small sunrise.',
    },
    {
      roll: {
        chords: ['G#3+B3+E4', 'A3+C4+E4', '-', 'G#3+B3+E4', 'A3+C#4+E4'],
        names: ['V · E', 'i · Am', '', 'V · E', 'I · A'],
        beats: [2, 4, 1, 2, 4],
        mark: ['C', 'C#'],
        caption: 'The same V chord, resolved two ways. First to A minor, with C. Then to A major, with C♯.',
      },
    },
    { h: 'Using it today' },
    {
      p: 'A Picardy third works best when the piece has been firmly minor up to that point, so the change is a surprise, and when the last chord is held long enough to register. Film scores use it for a hopeful final shot. Songwriters use it on the last chord of a sad song, to suggest things might be all right.',
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'A3+D4+F4', 'G#3+B3+E4', 'A3+C#4+E4'],
        names: ['i · Am', 'iv · Dm', 'V · E', 'I · A'],
        beats: [2, 2, 2, 6],
        mark: ['C#'],
        caption: 'A full cadence in A minor that ends on A major. Hold the last chord and let the C♯ ring.',
      },
    },
    {
      try: [
        'Play Am Dm E Am, then Am Dm E A. Listen to the last chord.',
        'Do the same in C minor: Cm Fm G C.',
        'End a minor loop you’ve written on the major tonic, and hold it for two bars.',
      ],
    },
  ],
}
