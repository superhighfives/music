import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the cadences chapter's cards, by card id. */
export const cadences: Lessons = {
  functions: [
    { h: 'Why the chords group this way' },
    {
      p: 'The three families aren’t arbitrary. They come from shared notes and from two notes with strong pulls: *B*, the leading tone, which wants C, and *F*, the 4th, which wants to fall to E. Chords that share most of their notes with C feel at rest. Chords that hold F lead away from it. Chords that hold B, with D and often F beside it, want to go home.',
    },
    {
      list: [
        '*Tonic*, in C: C (C E G), Am (A C E), Em (E G B). Each shares two notes with C.',
        '*Predominant*: F (F A C) and Dm (D F A). Both hold F and A.',
        '*Dominant*: G (G B D), G7 and B° (B D F). All hold the leading tone, B.',
      ],
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+E4+A4', 'B3+E4+G4', '-', 'C4+F4+A4', 'D4+F4+A4', '-', 'B3+D4+G4', 'B3+D4+F4'],
        names: ['C', 'Am', 'Em', '', 'F', 'Dm', '', 'G', 'B°'],
        beats: [2, 2, 2, 1, 2, 2, 1, 2, 2],
        caption: 'The three families in C: tonic, predominant, dominant. Within each group the chords share most of their notes.',
      },
    },
    { h: 'Same chord, different job' },
    {
      p: 'Function belongs to a chord’s place in the key, not to the chord. G is the dominant in C. In D major, the same G chord is IV, a predominant. In G major it’s home. When a song changes key, its chords change jobs, which is part of why a key change feels like the ground moving.',
    },
    {
      roll: {
        chords: ['C4+F4+A4', 'B3+D4+G4', 'C4+E4+G4', '-', 'D4+F#4+A4', 'D4+G4+B4', 'C#4+E4+A4', 'D4+F#4+A4'],
        names: ['IV', 'V · G', 'I', '', 'I', 'IV · G', 'V', 'I'],
        beats: [2, 2, 4, 1, 2, 2, 2, 4],
        caption: 'The same G major chord as V in C, then as IV in D. In C it builds tension; in D it leads gently away.',
      },
    },
    {
      try: [
        'Play C, then Am, then Em. Notice how little changes: all three feel fairly settled.',
        'Play C to F to G, and stop. Name the job of each chord as you play it.',
        'Play the two phrases in the second figure and listen to the G chord in each.',
      ],
    },
  ],

  cycle: [
    { h: 'A small story' },
    {
      p: 'Tonic, predominant, dominant, tonic is the shape of a story: you’re at home, you head out, things get tense, you come back. Each step raises the tension a little, so the return feels earned. You can swap any chord for another in the same family and the story still holds.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+E4+A4', 'D4+F4+A4', 'B3+D4+F4+G4', 'C4+E4+G4'],
        names: ['I', 'vi', 'ii', 'V7', 'I'],
        beats: [2, 2, 2, 2, 4],
        caption: 'I–vi–ii–V7–I: two tonic chords, a predominant, a dominant, home. Every voice moves by step or stays.',
      },
    },
    { h: 'Many paths, one shape' },
    {
      list: [
        '*I–IV–V–I*: the plainest version, at the heart of folk and early rock.',
        '*ii–V–I*: the jazz version, Dm7 G7 Cmaj7.',
        '*I–vi–IV–V*: the 1950s doo-wop loop, as in “Stand by Me”.',
        '*I–V–vi–IV*: a loop that starts mid-story. Round and round, the IV leads back to I.',
      ],
    },
    { h: 'Running it backward' },
    {
      p: 'Going from V to IV runs the story backward, and classical harmony avoids it. Blues and rock love it. The 12-bar blues goes V, IV, I in bars 9 to 11, and rock songs from the ’60s on lean on V–IV–I for a looser, swaggering return home. Knowing the normal direction is what lets you hear when a song breaks it.',
    },
    {
      try: [
        'Play I–IV–V–I, then I–ii–V–I. Same story, slightly different color.',
        'Play the figure, then swap vi for iii (Em) and ii for IV (F). It still works.',
        'Play C G F C, the backward version, and compare it with C F G C.',
      ],
    },
  ],

  authentic: [
    { h: 'Three forces at once' },
    {
      p: 'V–I sounds final because several things land together. The bass falls a 5th, from the 5th of the key to the root. The leading tone rises a half step to the tonic. With V7, the 7th also falls a half step, F to E. Each one is a small pull; together they close the phrase like a door.',
    },
    {
      roll: {
        chords: ['F2+C4+F4+A4', 'G2+B3+F4+G4', 'C3+C4+E4+G4'],
        names: ['IV', 'V7', 'I'],
        beats: [2, 2, 4],
        mark: ['B'],
        caption: 'IV–V7–I in C. Blue is the leading tone: B rises to C as F falls to E and the bass drops from G to C.',
      },
    },
    { h: 'Perfect and imperfect' },
    {
      p: 'Not every V–I is equally final. A *perfect* authentic cadence has both chords in root position and the melody ending on the tonic. Put a chord in inversion, or end the melody on the 3rd or 5th, and it becomes *imperfect*: still an ending, but one that leaves the door slightly open. Composers often use an imperfect one mid-song and save the perfect one for the very end.',
    },
    {
      roll: {
        chords: ['G2+F4+B4', 'C3+E4+C5', '-', 'B2+D4+G4', 'C3+E4+G4'],
        names: ['G7', 'C', '', 'G/B', 'C'],
        beats: [2, 4, 1, 2, 4],
        caption: 'Perfect: root-position G7 to C, with the top voice rising B to C. Imperfect: G/B to C, the top voice staying on G.',
      },
    },
    { h: 'In songs' },
    {
      p: 'Listen for it at the end of a chorus or the very last bar. A track that fades out on a loop never gives you this moment, which is exactly why a hard ending on I with the bass on the root sounds so decisive.',
    },
    {
      try: [
        'Play IV–V7–I as in the first figure. Then play just the B and F of G7, moving to C and E.',
        'Play both halves of the second figure. Which one sounds more like the last bar of a song?',
        'Hum a tune you know to its end and stop one note early. That unresolved feeling is a missing V–I.',
      ],
    },
  ],

  plagal: [
    { h: 'No leading tone, no push' },
    {
      p: 'IV holds no B, so nothing in it strains toward C. Instead, IV–I is a gentle settling. C stays put, and the other two voices sigh down by step: F to E, A to G. Nothing is demanded and nothing is denied. It’s a resting place reached by drifting rather than by force.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+F4+A4', 'C4+E4+G4'],
        names: ['I', 'IV', 'I'],
        beats: [2, 2, 4],
        drone: 'C3',
        caption: 'I–IV–I over a held C. The C on top stays too, and F and A fall back to E and G.',
      },
    },
    { h: 'Amen, and after' },
    {
      p: 'In hymns the “A-men” usually comes after the real ending: a V–I has already closed the piece, and IV–I adds a soft second ending. Gospel, soul and rock use it the same way, as a warm tag on the last chorus. Because it doesn’t push, it also suits songs that want to sound open-hearted rather than triumphant.',
    },
    { h: 'The minor plagal' },
    {
      p: 'Change F major to F minor and the cadence gets bittersweet: A♭ falls a half step to G. Fm doesn’t belong to C major; it’s borrowed from C minor, which a later chapter covers. But iv–I is so common in pop and film music that it’s worth playing now.',
    },
    {
      roll: {
        chords: ['C4+F4+A4', 'C4+F4+Ab4', 'C4+E4+G4'],
        names: ['IV', 'iv', 'I'],
        beats: [2, 2, 4],
        mark: ['Ab'],
        caption: 'IV, iv, I. The A drops to A♭, then to G: a slow chromatic sigh into home.',
      },
    },
    {
      try: [
        'Play the first figure slowly and sing “A-men” over the last two chords.',
        'Play G7–C, then add F–C after it. Hear the second ending as a tag.',
        'Play F, Fm, C, and then end a song you know with it.',
      ],
    },
  ],

  half: [
    { h: 'A comma, not a period' },
    {
      p: 'A half cadence stops on tension and leaves it hanging. Any chord can lead to the V: I–V, ii–V, IV–V. What makes it a half cadence is that the phrase ends there, with the ear holding its breath. The usual answer is a second phrase that starts the same way and ends on I. Classical theory calls the pair a *period*, a question and its answer.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+E4+A4', 'D4+F4+A4', 'B3+D4+G4', '-', 'C4+E4+G4', 'C4+E4+A4', 'B3+D4+F4+G4', 'C4+E4+G4'],
        names: ['I', 'vi', 'ii', 'V', '', 'I', 'vi', 'V7', 'I'],
        beats: [2, 2, 2, 4, 1, 2, 2, 2, 4],
        caption: 'A question that stops on V, then an answer that comes home through V7.',
      },
    },
    { h: 'Where you hear it' },
    {
      p: 'Half cadences are the engine of song sections. A verse or pre-chorus that ends on V makes the chorus feel like the answer when it lands on I. In dance music, a build often sits on the V chord, or on a chord with the same pull, while the riser climbs, so the drop releases two kinds of tension at once.',
    },
    { h: 'In minor' },
    {
      p: 'In a minor key the half cadence lands on the major V, with the raised 7th. In A minor: Am, Dm, E. The G♯ hangs a half step below home, which makes the question sound even more urgent.',
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'A3+D4+F4', 'G#3+B3+E4'],
        names: ['i · Am', 'iv · Dm', 'V · E'],
        beats: [2, 2, 4],
        mark: ['G#'],
        caption: 'A half cadence in A minor, ending on E major. The G♯ is waiting to rise to A.',
      },
    },
    {
      try: [
        'Play the first phrase of the first figure and stop. Count to four before you play the answer.',
        'Write a four-chord verse in C that ends on G, and a chorus that starts on C.',
        'Play Am, Dm, E, and let the E ring. Then resolve it to Am.',
      ],
    },
  ],

  deceptive: [
    { h: 'Why vi works as a stand-in' },
    {
      p: 'Am shares two notes with C, so when V moves to vi, most of the resolution still happens. The leading tone still rises from B to C. What changes is the bass: instead of falling to C, it steps up from G to A. The ear gets almost everything it wanted, but on the wrong floor.',
    },
    {
      roll: {
        chords: ['G2+D4+G4+B4', 'A2+C4+E4+C5', '-', 'G2+D4+G4+B4', 'C3+E4+G4+C5'],
        names: ['V', 'vi', '', 'V', 'I'],
        beats: [2, 4, 1, 2, 4],
        mark: ['A'],
        caption: 'V–vi, then V–I. In both, B rises to C on top. Blue marks the A, the note that turns home into a surprise.',
      },
    },
    { h: 'What it’s for' },
    {
      p: 'A deceptive cadence buys time. It promises an ending and postpones it, so the phrase has to go around again. Songwriters use it to repeat the last line of a chorus: the first time it ends V–vi and keeps going, the second time it lands V–I. Ballads use it to turn into a bridge, and film music uses it whenever the story isn’t over yet.',
    },
    { h: 'Darker surprises' },
    {
      p: 'vi isn’t the only possible surprise. V to *♭VI*, G to A♭ in C, swaps in a chord from C minor and sounds bigger and more dramatic. The principle is the same: set up home clearly, then step somewhere that shares the leading tone’s resolution but not the bass.',
    },
    {
      try: [
        'Play the figure. Notice how the vi wants to keep going.',
        'Play a line that ends F, G, Am, then repeat it ending F, G, C. That’s the double ending of countless choruses.',
        'Try G to A♭ (A♭ C E♭) instead of G to Am, and listen to how much darker the surprise gets.',
      ],
    },
  ],
}
