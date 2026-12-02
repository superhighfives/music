import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the secondary-dominants chapter's cards, by card id. */
export const secondaryDominants: Lessons = {
  idea: [
    { h: 'Where the pull comes from' },
    {
      p: 'G7 pulls to C for two reasons. Its 3rd, *B*, is a half step below C and wants to rise. Its 7th, *F*, is a half step above E and wants to fall. Those two notes form a tritone, the most restless interval in the key, and C major is where both of them come to rest.',
    },
    {
      p: 'Nothing about that is special to C. Build a dominant 7th a 5th above *any* major or minor chord, and you get the same two half-step pulls aimed at that chord instead. The one note the new chord brings in from outside the key is almost always the target’s *leading tone*: the note a half step below its root.',
    },
    { h: 'Tonicization' },
    {
      p: 'Making a chord sound like home for a moment is called *tonicization*. The key doesn’t change. You lean on Dm for a beat, the ear says “ah, D minor”, and then the next chord carries on in C as if nothing happened. That brief detour is what gives a progression a lift in the middle of a phrase.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+E4+A4', 'D4+F4+A4', 'B3+D4+F4+G4', 'C4+E4+G4', '-', 'C4+E4+G4', 'C#4+E4+G4+A4', 'D4+F4+A4', 'B3+D4+F4+G4', 'C4+E4+G4'],
        names: ['C · I', 'Am · vi', 'Dm · ii', 'G7 · V7', 'C · I', '', 'C · I', 'A7 · V7/ii', 'Dm · ii', 'G7 · V7', 'C · I'],
        beats: [2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2],
        mark: ['C#'],
        caption: 'I, vi, ii, V7, I, then the same with A7 in place of Am. The C♯ climbs a half step into D, and Dm suddenly sounds like an arrival.',
      },
    },
    { h: 'What it sounds like' },
    {
      p: 'Secondary dominants sound warm and a little old-fashioned in the best way: they’re all over Tin Pan Alley, Motown, show tunes and Beatles ballads. In film scores they make a plain cue feel like it’s going somewhere. In a modern track, one well-placed secondary dominant can do more than a whole new section.',
    },
    {
      try: [
        'Play C, Am, Dm, G7, C at a slow tempo, two beats each.',
        'Now change Am to A7. Listen for the C♯ at the bottom of your right hand pulling up to D.',
        'Sing a D over the Dm chord in both versions. In the second it feels like you’ve landed somewhere.',
      ],
    },
  ],

  'five-of-five': [
    { h: 'Why V gets the most help' },
    {
      p: 'After the tonic, V is the most important chord in a key, so it’s the one most worth strengthening. In C, the diatonic chord on D is Dm, and Dm to G is already a good move. Raise its F to *F♯* and the chord becomes D or D7, and now G has its own leading tone pushing into it. The approach to V stops being a gentle step and becomes a small cadence of its own.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+D4+F4+A4', 'B3+D4+G4', '-', 'C4+E4+G4', 'C4+D4+F#4+A4', 'B3+D4+G4'],
        names: ['C · I', 'Dm7 · ii7', 'G · V', '', 'C · I', 'D7 · V7/V', 'G · V'],
        beats: [2, 2, 4, 1, 2, 2, 4],
        mark: ['F#'],
        caption: 'Two half cadences, ending on G. With Dm7 the F climbs a whole step to G. With D7 the F♯ is only a half step away, so the pull is much stronger. In both, C falls to B.',
      },
    },
    { h: 'The half cadence’s best friend' },
    {
      p: 'Phrases that stop on V, the *half cadence*, very often arrive there through V/V: the end of a verse, the bar before a chorus, the pause in a hymn. In G major the same move is A7 to D7, the familiar lift at “in a one-horse open sleigh” in “Jingle Bells”.',
    },
    { h: 'With or without the 7th' },
    {
      p: 'You don’t need the 7th. A plain *D major* chord in C, written *II*, does the same job with less urgency. I–II–IV–I and I–II–V–I are everywhere in folk, country and rock, where II sounds bright and open rather than jazzy. Add the C on top and it leans harder toward G.',
    },
    {
      keys: {
        notes: ['D4', 'F#4', 'A4', 'C5'],
        labels: ['1', '3', '5', '♭7'],
        mark: ['F#'],
        caption: 'D7: D F♯ A C. Three of its notes are already in C major. Only F♯ is new, and it’s G’s leading tone.',
      },
    },
    {
      try: [
        'Play C, Dm7, G, then C, D7, G. Hold the last G and notice which version makes you want to resolve to C more.',
        'Try C, D, F, C: the II chord as color, not as a push to V.',
        'In any key, find V, go up a 5th from it, and play a dominant 7th there. That’s V7/V.',
      ],
    },
  ],

  'in-c': [
    { h: 'One recipe, five chords' },
    {
      p: 'To find the secondary dominant of any chord, go up a perfect 5th from its root and build a dominant 7th: major triad plus a minor 7th. Do it for every major and minor chord in C and you get five new chords. Each brings at least one note from outside the key, and that note tells you where it’s going.',
    },
    {
      list: [
        '*A7 → Dm*: C♯ rises to D.',
        '*B7 → Em*: D♯ rises to E. B7 also brings F♯, so it has two outside notes and sounds the most distant.',
        '*C7 → F*: B♭ falls to A. Here the new note is the 7th, not a leading tone, so the pull is downward.',
        '*D7 → G*: F♯ rises to G.',
        '*E7 → Am*: G♯ rises to A.',
      ],
    },
    {
      roll: {
        chords: ['C#4+E4+G4+A4', 'D4+F4+A4', '-', 'D#4+F#4+A4+B4', 'E4+G4+B4', '-', 'C4+E4+G4+Bb4', 'C4+F4+A4', '-', 'C4+D4+F#4+A4', 'B3+D4+G4', '-', 'B3+D4+E4+G#4', 'C4+E4+A4'],
        names: ['A7', 'Dm', '', 'B7', 'Em', '', 'C7', 'F', '', 'D7', 'G', '', 'E7', 'Am'],
        beats: [2, 2, 1, 2, 2, 1, 2, 2, 1, 2, 2, 1, 2, 2],
        mark: ['C#', 'D#', 'F#', 'Bb', 'G#'],
        caption: 'The five secondary dominants in C, each resolving to its target. Blue marks the notes from outside the key, and each one moves by a half step.',
      },
    },
    { h: 'Each has a personality' },
    {
      p: '*E7 → Am* is the most common in pop: a minor target makes the arrival feel dramatic. *C7 → F* sounds bluesy and gospel, since it’s just the tonic with a B♭ added. *A7 → Dm* is the ragtime and doo-wop sound. *B7 → Em* is the rarest and the most surprising, a sudden turn toward E minor.',
    },
    {
      try: [
        'Play each pair in the figure, slowly, and sing the blue note into the next chord.',
        'Play this tour of the key: C, E7, Am, C7, F, D7, G, G7, C.',
        'Then take out one secondary dominant at a time and hear what you lose.',
      ],
    },
  ],

  spot: [
    { h: 'Three clues' },
    {
      list: [
        '*A chord the key doesn’t own.* In C, the only major chords are C, F and G, and the only dominant 7th is G7. A D, E, A or B major chord, or any 7th chord on them, is a suspect.',
        '*A root a 5th above the next chord.* E7 then Am, A7 then Dm. The bass falls a 5th, or rises a 4th.',
        '*An accidental that rises.* The odd note is usually the next chord’s leading tone: G♯ to A, C♯ to D.',
      ],
    },
    { h: 'A worked example' },
    {
      p: 'The Beatles’ “Yesterday” opens, in F: *F, Em7, A7, Dm*. A7 isn’t in F major, which owns only F, B♭ and C as major chords. The next chord, Dm, is a 5th below A. And A7’s C♯ is D’s leading tone. That makes A7 a *V7/vi* in F, and it’s why the line falls so sadly into D minor.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'B3+D4+E4+G#4', 'C4+E4+A4', 'C4+F4+A4', 'C4+D4+F#4+A4', 'B3+D4+G4', 'C4+E4+G4'],
        names: ['C', 'E7', 'Am', 'F', 'D7', 'G', 'C'],
        beats: 2,
        mark: ['G#', 'F#'],
        caption: 'A chart in C with two strangers: E7 and D7. Each is followed by a chord a 5th below, and each blue note rises a half step into it.',
      },
    },
    { h: 'When the clue doesn’t fit' },
    {
      p: 'Not every outside chord is a secondary dominant. B♭ in C is usually *♭VII*, borrowed from C minor, because it doesn’t lead to E♭. And a secondary dominant sometimes dodges its target: E7 to F instead of Am is a *deceptive* resolution, the same trick as V to vi, one level down. You still call it V7/vi, because that’s what it promised.',
    },
    {
      try: [
        'Find a chord chart for a song you know and circle every chord not in the key.',
        'For each, check whether the next chord is a 5th below. If it is, name it: V7/ii, V7/vi and so on.',
        'Play E7 to Am, then E7 to F, and hear the promise kept and broken.',
      ],
    },
    {
      aside:
        'Turn on Scale in a MIDI clip and set it to C Major: the note editor highlights the rows in the scale. A secondary dominant’s outside note sits on an unhighlighted row, so you can spot G♯ or F♯ at a glance.',
      label: 'In Live',
    },
  ],

  chains: [
    { h: 'Why the chain keeps going' },
    {
      p: 'Each chord in E7, A7, D7, G7, C resolves like a V7 to I, except that the I turns out to be another dominant 7th. The arrival is never quite an arrival, so the tension keeps renewing itself until the real tonic. It sounds like a ball bouncing down a staircase.',
    },
    { h: 'The guide tones slide' },
    {
      p: 'The magic is in the 3rds and 7ths, the *guide tones*. In each move, the 7th of one chord falls a half step to become the 3rd of the next, and the 3rd falls a half step to become the next 7th. Two inner voices creep down chromatically while the roots leap around the circle of fifths.',
    },
    {
      roll: {
        chords: ['E3+D4+G#4', 'A3+C#4+G4', 'D3+C4+F#4', 'G3+B3+F4', 'C3+C4+E4'],
        names: ['E7', 'A7', 'D7', 'G7', 'C'],
        beats: 4,
        mark: ['G#', 'C#', 'F#'],
        caption: 'Just roots, 3rds and 7ths. The upper two voices fall a half step at a time: D, C♯, C, B, C and G♯, G, F♯, F, E.',
      },
    },
    { h: 'Where you hear them' },
    {
      p: 'Start the chain one link later and you get *I, VI7, II7, V7, I*: C, A7, D7, G7, C. Bluegrass players call it the “Salty Dog” progression, and it’s the backbone of countless ragtime and swing tunes. The bridge of Gershwin’s “I Got Rhythm” is a four-link chain, and “Sweet Georgia Brown” spends most of its length working down one. Barbershop quartets love chains because every link gives them a ringing dominant 7th to tune.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C#4+E4+G4+A4', 'C4+D4+F#4+A4', 'B3+D4+F4+G4', 'C4+E4+G4'],
        names: ['C · I', 'A7 · VI7', 'D7 · II7', 'G7 · V7', 'C · I'],
        beats: 4,
        mark: ['C#', 'F#'],
        caption: 'The “Salty Dog” turn: C, A7, D7, G7, C, in close voicings. Notice how little the hand moves.',
      },
    },
    {
      try: [
        'Play the guide-tone figure with your right hand and the roots with your left.',
        'Loop C, A7, D7, G7 with a swung, bouncing rhythm. That’s instant ragtime.',
        'Extend the chain backward: put B7 before E7, and hear it start even further from home.',
      ],
    },
  ],
}
