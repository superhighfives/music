import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the major-scale chapter's cards, by card id. */
export const majorScale: Lessons = {
  pattern: [
    {
      p: 'The pattern matters more than the starting note. Every major scale is the same shape slid up or down the keyboard, which is why they all sound like the same do re mi, just higher or lower.',
    },
    { h: 'Two matching halves' },
    {
      p: 'Split the scale in the middle and you get two groups of four notes: C D E F and G A B C. Each one goes *whole, whole, half*, and a whole step, F to G, joins them. Each group is called a *tetrachord*. Remember one shape, play it twice, and you have the whole scale.',
    },
    {
      roll: {
        chords: ['C4', 'D4', 'E4', 'F4', '-', 'G4', 'A4', 'B4', 'C5'],
        names: ['1', '2', '3', '4', '', '5', '6', '7', '8'],
        beats: 1,
        mark: ['F', 'C'],
        caption: 'C major as two tetrachords. Each climbs whole, whole, half, and blue marks the top of each half step.',
      },
    },
    { h: 'Building D major' },
    {
      p: 'Start on D and walk the pattern. D to E is a whole step. E to F is only a half, and you need a whole, so F becomes *F♯*. F♯ to G is the half step you want. G, A, B are whole steps apart, but B to C is a half, so C becomes *C♯*. C♯ to D closes the scale with the last half step.',
    },
    {
      keys: {
        notes: ['D4', 'E4', 'F#4', 'G4', 'A4', 'B4', 'C#5', 'D5'],
        labels: ['1', '2', '3', '4', '5', '6', '7', '8'],
        mark: ['F#', 'C#'],
        caption: 'D major. The pattern forces two black keys, F♯ and C♯, and they land right where the half steps need them.',
      },
    },
    {
      p: 'Play it and it sounds exactly like C major, a step higher. That’s the point: one recipe, twelve keys, one sound.',
    },
    {
      try: [
        'Play C major up and down, saying “whole, whole, half” for each half of the scale.',
        'Build D major from the pattern without looking at the figure, then check.',
        'Now try E major. You should find four sharps: F♯, G♯, C♯ and D♯.',
      ],
    },
  ],

  'c-major': [
    {
      p: 'The keyboard is laid out around this scale. The seven white keys are the *natural* notes, and the five black keys fill in the gaps where a whole step needs a note in the middle. So C major is the one key you can play without thinking about sharps or flats at all.',
    },
    { h: 'Seeing the half steps' },
    {
      p: 'Find any group of two black keys. The white key just left of it is C. Now look for places where two white keys touch with no black key between: there are only two, E to F and B to C. Those are the half steps, and they fall exactly where the pattern wants them, between 3 and 4 and between 7 and 8.',
    },
    {
      keys: {
        notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
        labels: ['1', '2', '3', '4', '5', '6', '7', '8'],
        mark: ['E', 'F', 'B', 'C'],
        caption: 'C major on the white keys. Blue marks the two pairs with no black key between them: E–F and B–C.',
      },
    },
    { h: 'A sketchpad key' },
    {
      p: 'Because it’s all white keys, C is where many people sketch ideas, on a keyboard or in a piano roll. Write it in C, then transpose to whatever key suits the singer or the track: the shape stays the same. Even the three most important chords are white keys only.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+F4+A4', 'B3+D4+G4', 'C4+E4+G4'],
        names: ['C · I', 'F · IV', 'G · V', 'C · I'],
        beats: 4,
        caption: 'C, F, G, C: the three main chords of C major, played without touching a black key.',
      },
    },
    {
      p: 'One catch: white keys only make C major if C feels like home. Start and end on A and the same keys sound minor. A strong ending on C is what makes it C major.',
    },
    {
      try: [
        'Find every C on your keyboard using the groups of two black keys.',
        'Play C major up and down, and say “half” out loud on E to F and B to C.',
        'Make up a short tune on white keys and end it on C. Then end it on A instead, and hear the mood change.',
      ],
    },
    {
      aside:
        'Set a MIDI clip’s scale to C Major and the piano roll highlights the rows that belong to it. Turn on Fold to Scale and only those seven note names are shown, so anything you draw stays on the white keys.',
      label: 'In Live',
    },
  ],

  'one-letter': [
    {
      p: 'The rule isn’t fussiness. Each letter has its own line or space on the staff, so a scale with one of each letter climbs the staff one step at a time, with no two notes crowded onto the same spot. It also keeps chords readable: in D major, the D chord is *D F♯ A*, every other letter. Spelled D G♭ A, it would look like a different chord.',
    },
    { h: 'Spell the letters first' },
    {
      p: 'Here’s a method that never fails. Write out the seven letters starting on the key note, then fix each one so the steps match the pattern. For E♭ major: E F G A B C D. E♭ to F is whole, F to G whole, G to A must be half, so *A♭*. A♭ to B must be whole, so *B♭*. B♭ C D are whole steps, and D to E♭ is the last half step.',
    },
    {
      keys: {
        notes: ['Eb4', 'F4', 'G4', 'Ab4', 'Bb4', 'C5', 'D5', 'Eb5'],
        labels: ['1', '2', '3', '4', '5', '6', '7', '8'],
        mark: ['Eb', 'Ab', 'Bb'],
        caption: 'E♭ major: seven letters, three flats. Never D♯ or G♯, because the letters D and G are already in use.',
      },
    },
    { h: 'Sharps or flats, never both' },
    {
      p: 'A side effect of the rule: every major key uses only sharps or only flats. F major gets *B♭* because it already has an A, and its fourth note must be some kind of B. In F♯ major the rule even asks for *E♯*, which you play on the F key. It looks odd, but F is already taken by F♯, and E still needs a place.',
    },
    {
      keys: {
        notes: ['F4', 'G4', 'A4', 'Bb4', 'C5', 'D5', 'E5', 'F5'],
        labels: ['1', '2', '3', '4', '5', '6', '7', '8'],
        mark: ['Bb'],
        caption: 'F major. The black key is B♭, not A♯, so the letters run F G A B C D E with none repeated.',
      },
    },
    {
      try: [
        'Spell A major: write A B C D E F G, then fix it. You should get three sharps: C♯, F♯, G♯.',
        'Spell B♭ major the same way. You should get two flats: B♭ and E♭.',
        'Play each scale and check that your fingers land on one key for each letter.',
      ],
    },
  ],

  degrees: [
    {
      p: 'Numbers let you talk about music without a key. “It goes 3, 2, 1” describes the opening of “Three Blind Mice” in C, in G, or in whatever key a singer picks. Chords work the same way: a session player who hears “one, four, five” knows the chords in any key.',
    },
    { h: 'The names and their jobs' },
    {
      list: [
        '*1, tonic* (do): home, where melodies come to rest.',
        '*2, supertonic* (re): the step above home.',
        '*3, mediant* (mi): decides major or minor.',
        '*4, subdominant* (fa): a half step above 3, often falls to it.',
        '*5, dominant* (so): the strongest note after home, and the root of the V chord.',
        '*6, submediant* (la): the home of the relative minor.',
        '*7, leading tone* (ti): a half step below home, pulling up.',
      ],
    },
    {
      keys: {
        notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
        labels: ['do', 're', 'mi', 'fa', 'so', 'la', 'ti', 'do'],
        mark: ['C', 'G'],
        caption: 'C major with its solfège. Blue marks the two pillars: the tonic, C, and the dominant, G.',
      },
    },
    { h: 'Same tune, any key' },
    {
      p: 'Because degrees don’t care about letters, a tune moves to a new key by keeping its numbers. “Three Blind Mice” is 3 2 1, 3 2 1. In C that’s E D C. In G it’s B A G. Different notes, same tune.',
    },
    {
      roll: {
        chords: ['E4', 'D4', 'C4', '-', 'B4', 'A4', 'G4'],
        names: ['3', '2', '1', '', '3', '2', '1'],
        beats: [1, 1, 2, 1, 1, 1, 2],
        caption: '“Three Blind Mice” in C, then in G. The numbers under it don’t change.',
      },
    },
    {
      try: [
        'Sing 1 2 3 2 1 starting on C, then starting on G.',
        'Play 5 4 3 2 1 in F major. You should play C B♭ A G F.',
        'Pick a song you know and work out its first five notes as numbers.',
      ],
    },
  ],

  'leading-tone': [
    {
      p: 'Why does 7 pull so hard? A half step is the smallest move on the keyboard, and a note that close to home sounds as if it has almost arrived. Degree 4 sits a half step above 3 and leans down onto it, but 7 is even stronger, because the note it leans toward is the tonic itself.',
    },
    {
      roll: {
        chords: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', '-', 'C5'],
        names: ['1', '2', '3', '4', '5', '6', '7', '', '8'],
        beats: [1, 1, 1, 1, 1, 1, 3, 1, 2],
        mark: ['B'],
        caption: 'Up the scale, holding on B. The pause before the last C is where you feel the pull.',
      },
    },
    { h: 'The pull inside chords' },
    {
      p: 'The leading tone is in the V chord. In C, the G chord is *G B D*, and when it moves to C, the B steps up to C. That half step is much of why V to I sounds like an ending. Play the two chords with the B on the bottom and you can hear it rise.',
    },
    {
      roll: {
        chords: ['B3+D4+G4', 'C4+E4+G4', 'B3+D4+G4', 'C4+E4+G4'],
        names: ['G · V', 'C · I', 'G · V', 'C · I'],
        beats: 4,
        mark: ['B'],
        caption: 'G to C. B, the leading tone, rises a half step to C each time.',
      },
    },
    { h: 'Hearing it in songs' },
    {
      p: 'The Sound of Music spells it out: “Ti, a drink with jam and bread, that will bring us back to do.” Pop writers use it the same way, holding a 7 at the end of a pre-chorus so the chorus lands like an arrival. Natural minor has no leading tone, which is one reason it sounds less settled. The minor scales chapter shows how composers add one back.',
    },
    {
      try: [
        'Play up the C major scale and stop on B. Count to four before playing C.',
        'Play B to C, then B to A. Hear how only one of them sounds finished.',
        'Loop G to C, and sing the bottom note of each chord: B, C, B, C.',
      ],
    },
  ],
}
