import type { Essay } from '~/theory/content/lesson'

export const upsideDownChords: Essay = {
  id: 'upside-down-chords',
  title: 'Why the same chord sounds different upside down',
  dek: 'Put a different note of a chord at the bottom and it keeps its name but changes its weight. Which note is lowest decides whether a chord sits, leans or waits.',
  minutes: 11,
  chapters: ['inversions', 'triads', 'intervals', 'cadences', 'progressions'],
  body: [
    {
      p: 'Play C, E and G with C at the bottom. It sounds settled, like a full stop. Now move the C up an octave, so E is the lowest note: E, G, C. The chord is lighter, as if it has lifted off the floor. Move the E up too, so G is at the bottom: G, C, E. This one sounds like it is waiting for something. You played the same three notes each time. Only the lowest one changed.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'E4+G4+C5', 'G4+C5+E5'],
        names: ['C', 'C/E', 'C/G'],
        beats: 4,
        caption: 'C major three ways: C, then E, then G at the bottom. All three are C major. Listen to how the last one hangs.',
      },
    },
    {
      p: 'These are the three *positions* of a C major chord. The name stays the same in all three, because the notes are the same. But the ear doesn’t hear a chord as a bag of notes. It hears every note against the lowest one. To see why, we need to look at what the bottom note does and what the other notes measure from it.',
    },
    { h: 'Three ways to stack the same notes' },
    {
      p: 'A triad is a [stack of 3rds](triads#stacking): a root, a 3rd above it and a 5th above that. When the root is at the bottom, the chord is in *root position*. When the 3rd is at the bottom, it is in *first inversion*. When the 5th is at the bottom, it is in *second inversion*. The notes above the bass can go in any order and in any octave. Only the bass note decides the position.',
    },
    {
      p: 'Chord symbols show an inversion with a slash. *C/E* means “C major with E in the bass,” and *C/G* means “C major with G in the bass.” A guitarist or a keyboard player reads the letter before the slash as the chord, and the letter after it as the bass note. The [inversions chapter](inversions#inversions) goes through every position, for 7th chords too.',
    },
    { h: 'The bass is the floor' },
    {
      p: 'Why does the lowest note matter so much? Low notes carry more energy, and they ring longer. In a band, the bass and the left hand of the piano fill the bottom of the sound, and everything else sits on top. The ear treats the lowest note as the floor of the chord, and it hears the other notes as distances above it.',
    },
    {
      p: 'Those distances change when you invert a chord. In root position, the notes above C are a major 3rd (E) and a perfect 5th (G). Those are the two most settled intervals there are. Put E in the bass, and the notes above it are a minor 3rd (G) and a minor 6th (C). Put G in the bass, and the notes above it are a perfect 4th (C) and a major 6th (E).',
    },
    {
      list: [
        '*Root position*: a 3rd and a 5th above the bass. Settled.',
        '*First inversion*: a 3rd and a 6th above the bass. Light, and still consonant.',
        '*Second inversion*: a 4th and a 6th above the bass. Unstable, because of the 4th.',
      ],
    },
    {
      p: 'This is the same thing that happens when you [turn an interval upside down](intervals#inversion). A 3rd turned over becomes a 6th, and a 5th turned over becomes a 4th. The notes are the same, but the distance is new, and the new distance has its own sound.',
    },
    { h: 'First inversion: a chord that keeps moving' },
    {
      p: 'A 6th above the bass is sweet and open, but it is less final than a 5th. So a chord in first inversion still sounds like the chord, but it sounds like it is on the way somewhere. It is not quite home.',
    },
    {
      p: 'Composers use that. A phrase that ends on C in root position sounds finished. The same phrase on C/E sounds like a comma: the music can stop for a breath, but you expect more. First inversion is where chords go in the middle of a phrase, and it is the reason why a chord in a song can sound right but not final.',
    },
    {
      aside: 'The diminished chord on the 7th degree, Bdim in C major, is almost always played in first inversion, with D in the bass. In root position, the B and the F above it make a tritone against the bass, which is harsh. With D at the bottom, the tritone is hidden in the upper notes and the chord sounds smooth.',
      label: 'Listen for',
    },
    { h: 'Second inversion: a chord that waits' },
    {
      p: 'The 4th is the problem in second inversion. A perfect 4th by itself sounds open and pure. But a 4th above the *bass* sounds like it wants to fall to a 3rd. For centuries, theory treated a 4th above the bass as a dissonance, and a chord in second inversion as unstable.',
    },
    {
      keys: {
        notes: ['G3', 'C4', 'E4'],
        labels: ['5', '1', '3'],
        mark: ['C'],
        caption: 'C major in second inversion. The C is a 4th above the G in the bass, and it wants to step down to B.',
      },
    },
    {
      p: 'So C/G doesn’t sound like a C chord that is resting. It sounds like a G in the bass with two notes above it that are about to move. Let the C fall to B and the E fall to D, and you have a G major chord. The chord that was waiting has arrived on V, and V [wants to go home](essays/v-goes-home).',
    },
    {
      roll: {
        chords: ['C3+G3+C4+E4', 'F2+A3+C4+F4', 'G2+G3+C4+E4', 'G2+G3+B3+D4', 'C3+G3+C4+E4'],
        names: ['C', 'F', 'C/G', 'G', 'C'],
        mark: ['C', 'E'],
        caption: 'The cadential 6-4. The C/G has G in the bass, and its C and E step down to B and D to make G. Then G goes home to C.',
      },
    },
    {
      p: 'This move has a name: the *cadential 6-4*. The 6-4 is the 6th and the 4th above the bass. It comes at the end of phrases in almost every classical piece, and in a lot of hymns, ballads and film scores. It makes the [authentic cadence](cadences#authentic) longer. The bass lands on G and stays there, and the music above it waits one more beat before it gives you V.',
    },
    { h: 'Inversions make bass lines' },
    {
      p: 'The most useful thing about inversions is what they do to the bass line. Play a progression with every chord in root position, and the bass has to jump from root to root. The jumps are strong, but they can sound heavy. Take C, G, Am, C, F. In root position, the bass jumps: C down to G, up to A, up to C, down to F. Play two of the chords in inversion, and the bass can step.',
    },
    {
      roll: {
        chords: ['C3+G3+C4+E4', 'B2+G3+B3+D4', 'A2+A3+C4+E4', 'G2+G3+C4+E4', 'F2+A3+C4+F4'],
        names: ['C', 'G/B', 'Am', 'C/G', 'F'],
        beats: 1,
        caption: 'C, G, Am, C, F with G/B and C/G. The bass steps down the scale: C, B, A, G, F.',
      },
    },
    {
      p: 'The chords are the same in both versions. But with the inversions, the bass sounds like one line that walks down. In root position, it sounds like five separate blocks. A falling bass line like this one is in “A Whiter Shade of Pale” and in many Bach chorales. The [bass lines section](inversions#bass-lines) has more of them, and the [progressions chapter](progressions#your-own) shows how to build your own.',
    },
    { h: 'Inversions keep the upper notes still' },
    {
      p: 'Inversions help the notes above the bass too. When two chords share a note, an inversion can keep that note in the same place, so only the other notes move. This is *voice leading*: each note moves to the nearest note of the next chord. It makes a progression sound smooth, even when the chords are far apart in the key.',
    },
    {
      roll: {
        chords: ['C3+G3+C4+E4', 'C3+A3+C4+F4', 'C3+G3+C4+E4'],
        names: ['C', 'F/C', 'C'],
        mark: ['C'],
        caption: 'C, F/C, C. The C stays in the bass and in the middle, and the other two notes move by one step each.',
      },
    },
    {
      p: 'F/C is F major in second inversion. Here it doesn’t sound unstable, because the bass doesn’t move. The C holds still under the whole phrase, so the ear hears a C chord that turns to F and back. This is the [plagal cadence](cadences#plagal), the “Amen” at the end of a hymn, played over a pedal. Gospel and soul piano use it all the time. The [voice leading section](inversions#voice-leading) explains the rules that make moves like this work.',
    },
    { h: 'Who plays the bass note' },
    {
      p: 'In a band, an inversion is often not one player’s choice. The keyboard plays a C chord, and the bass player decides to play E. Together they make C/E. That means a bass player can change the weight of every chord in a song without changing the chords. A bass line that plays only roots sounds solid and simple. A bass line that plays some 3rds and 5ths sounds like it is moving and singing.',
    },
    {
      aside: 'Put your chords on one MIDI track and your bass on another. Play the chords with roots in the bass first. Then move one bass note in the bass clip to the chord’s 3rd and play the two clips together. The chord track stays the same, but the progression starts to walk.',
      label: 'In Live',
    },
    {
      try: [
        'Play C, E and G with C at the bottom, then E, then G. Stop on each and ask: does it sound finished?',
        'Play C/G and hold it. Then let C fall to B and E fall to D. Listen to the chord arrive on G.',
        'Play C, G, Am, C, F with roots in the bass. Then play it with G/B and C/G. Sing the two bass lines.',
        'Hold a low C with your left hand. With your right hand, play C, then F, then C again. Listen for the “Amen.”',
      ],
    },
    { h: 'What to take with you' },
    {
      p: 'A chord keeps its name when you invert it, but it doesn’t keep its weight. The ear hears every note against the lowest one. With the root in the bass, the chord sits. With the 3rd in the bass, it leans and keeps moving. With the 5th in the bass, the 4th above it makes the chord wait for what comes next.',
    },
    {
      p: 'So the bass note is a choice, not a detail. Use root position when you want a chord to land. Use first inversion to keep a phrase moving and to let the bass step. Use second inversion to make the music wait before a cadence, or over a held bass note. When a progression sounds right but stiff, don’t change the chords. Change the bass.',
    },
  ],
}
