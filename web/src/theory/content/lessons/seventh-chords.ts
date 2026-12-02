import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the seventh-chords chapter's cards, by card id. */
export const seventhChords: Lessons = {
  'four-notes': [
    { h: 'Keep skipping letters' },
    {
      p: 'A seventh chord is spelled the same way as a triad, just one letter longer: C E G B, D F A C, G B D F. The notes are the *root*, *3rd*, *5th* and *7th*. On the staff, all four sit on lines in a row or spaces in a row: a taller snowman.',
    },
    {
      keys: {
        notes: ['C4', 'E4', 'G4', 'B4'],
        labels: ['1', '3', '5', '7'],
        mark: ['B'],
        caption: 'Cmaj7: the C triad with B on top. The B is a 7th above C, a half step short of the octave.',
      },
    },
    { h: 'What the 7th adds' },
    {
      p: 'The 7th sits a step below the octave of the root, so it rubs gently against it. That mild friction makes the chord richer and a little less final. A triad sounds like a plain statement; a seventh chord sounds like the same statement with a feeling attached. In jazz, soul, R&B, neo-soul and lo-fi, sevenths aren’t decoration: they’re the default.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+E4+G4+B4', 'A3+C4+E4', 'A3+C4+E4+G4'],
        names: ['C', 'Cmaj7', 'Am', 'Am7'],
        beats: 3,
        caption: 'Each triad, then the same triad with its 7th: B on C, G on A. Same chord, softer edges.',
      },
    },
    { h: 'Four notes, two hands' },
    {
      p: 'Four notes stacked tightly can sound thick in the low range. Pianists often play the root alone in the left hand and the rest in the right. If you need to thin it out, drop the 5th: it adds the least color. *Root, 3rd and 7th* are enough to say exactly what the chord is, a voicing jazz players call a *shell*.',
    },
    {
      roll: {
        chords: ['C3+E4+G4+B4', 'C3+E4+B4'],
        names: ['Cmaj7', 'Cmaj7, no 5th'],
        beats: 4,
        caption: 'Root low, the rest up high. Leaving out the G barely changes the chord’s identity.',
      },
    },
    {
      try: [
        'Play C, then add B on top. Play Am, then add G. Listen for the softening.',
        'Spell and play the seventh chord on D in C major: D F A C.',
        'Play C in your left hand and E and B in your right. Then add G and decide whether you miss it.',
      ],
    },
  ],

  'five-types': [
    { h: 'One half step at a time' },
    {
      p: 'Lay the five out in order and each one is the last with a single note lowered by a half step. From *maj7*, lower the 7th to get the dominant *7*. Lower the 3rd to get *m7*. Lower the 5th to get *ø7*. Lower the 7th once more to get *°7*. Every step is a shade darker.',
    },
    {
      roll: {
        chords: ['C4+E4+G4+B4', 'C4+E4+G4+Bb4', 'C4+Eb4+G4+Bb4', 'C4+Eb4+Gb4+Bb4', 'C4+Eb4+Gb4+Bbb4'],
        names: ['Cmaj7', 'C7', 'Cm7', 'Cø7', 'C°7'],
        beats: 3,
        mark: ['Bb', 'Eb', 'Gb', 'Bbb'],
        caption: 'The five seventh chords on C. Blue marks every note that has been lowered from Cmaj7.',
      },
    },
    { h: 'Where each one lives' },
    {
      list: [
        '*maj7* sits on I and IV in a major key: Cmaj7 and Fmaj7 in C. Dreamy: bossa nova, soft rock, city pop.',
        '*7* sits on V: G7 in C. The blues puts one on every chord, C7, F7 and G7.',
        '*m7* sits on ii, iii and vi: Dm7, Em7, Am7. Smooth: funk vamps, neo-soul, the chord stabs of deep house.',
        '*ø7* sits on vii in major, and on ii in minor, where it leads into V: Bø7, E7, Am.',
        '*°7* sits on the raised 7th of harmonic minor: G♯°7 in A minor, pulling hard to Am.',
      ],
    },
    { h: 'The odd one out' },
    {
      p: 'The diminished 7th is four minor 3rds stacked evenly, so it splits the octave into four equal parts. Like the augmented triad, it has no clear root. Play C°7, E♭°7, G♭°7 or A°7 and you’re playing the same four sounds. That’s why there are only three different °7 chords, and why they make such good doorways to other keys.',
    },
    {
      try: [
        'Play the figure slowly, saying which note drops each time.',
        'Build all five on G: Gmaj7, G7, Gm7, Gø7, G°7. G7 is G B D F; Gø7 is G B♭ D♭ F.',
        'Play Bø7 to E7 to Am, the minor ii–V–i, and listen to how dark and pulling it sounds.',
      ],
    },
  ],

  c7: [
    { h: 'Why the short name goes to the dominant' },
    {
      p: 'The dominant 7th was the first seventh chord to become common, and it’s still the one you meet most, so it got the shortest symbol. A plain *7* means a major triad with a *minor* 7th. Every other seventh chord has to say what it is: *maj7*, *m7*, *ø7*, *°7*.',
    },
    {
      keys: {
        notes: ['C4', 'E4', 'G4', 'Bb4'],
        labels: ['1', '3', '5', '♭7'],
        mark: ['Bb'],
        caption: 'C7: C E G B♭. The 7th is a whole step below the octave.',
      },
    },
    { h: 'Reading the variants' },
    {
      list: [
        '*Cmaj7*, *CΔ7*, *CM7* (capital M): C E G B.',
        '*Cm7*, *C−7*, *Cmin7*: C E♭ G B♭. Watch for M versus m.',
        '*C7*: C E G B♭. Bigger dominant numbers, like C9 and C13, include this same B♭.',
        '*Cm(maj7)*: C E♭ G B. A minor triad with a major 7th, the spy-movie chord.',
      ],
    },
    { h: 'They go to different places' },
    {
      p: 'The difference isn’t just color. C7 contains a tritone, E and B♭, so it wants to resolve, and its favorite target is F: it acts as the V7 of F. Cmaj7 has no tritone. It can sit still for as long as you like, which is why it often ends jazz tunes and starts dreamy ones.',
    },
    {
      roll: {
        chords: ['C4+E4+G4+Bb4', 'C4+F4+A4', '-', 'C4+E4+G4+B4', 'C4+F4+A4'],
        names: ['C7', 'F', '', 'Cmaj7', 'F'],
        beats: [2, 4, 1, 2, 4],
        mark: ['Bb', 'B'],
        caption: 'C7 to F: B♭ falls to A and E rises to F, a real resolution. Cmaj7 to F just changes chord.',
      },
    },
    {
      try: [
        'Play C7 and Cmaj7 back to back. The only difference is the top note.',
        'Play C7 to F, then Cmaj7 to F. Which one felt like it arrived?',
        'Read these and play them: G7, Gmaj7, Dm7, D7.',
      ],
    },
  ],

  dominant: [
    { h: 'Two half steps at once' },
    {
      p: 'G7 holds two notes that each sit a half step from a note of C major. *B*, the leading tone, rises to C. *F*, the chord’s 7th, falls to E. Half steps are the strongest pulls in tonal music, and the dominant 7th has two of them pulling in opposite directions. Add the bass falling a 5th, G to C, and you have three forces landing on one chord.',
    },
    {
      roll: {
        chords: ['G2+B3+F4+G4', 'C3+C4+E4+G4'],
        names: ['G7', 'C'],
        beats: 4,
        mark: ['B', 'F'],
        caption: 'G7, with its 5th left out as players often do, to C. B rises to C, F falls to E, the top G stays, and the bass drops G to C.',
      },
    },
    { h: 'The same pull in minor' },
    {
      p: 'In a minor key, V7 needs the raised 7th to work. In A minor, E7 is E G♯ B D. G♯ rises to A, D falls to C, and the tritone resolves just as it does in major. Without the G♯, Em7 has no tritone and the pull is gone.',
    },
    {
      roll: {
        chords: ['E2+G#3+D4+E4', 'A2+A3+C4+E4'],
        names: ['E7', 'Am'],
        beats: 4,
        mark: ['G#', 'D'],
        caption: 'E7 to Am. G♯ rises to A and D falls to C: the same tritone move, landing on a minor chord.',
      },
    },
    { h: 'Using the pull' },
    {
      p: 'The 7th turns V from a request into a demand. Play plain G to C and it sounds clean and folk-like; play G7 to C and it sounds final, even old-fashioned. Hold a V7 for a whole bar at the end of a pre-chorus and the listener leans forward, waiting for the chorus to land on I.',
    },
    {
      try: [
        'Play G7 to C as in the figure. Then play only B and F, and move them to C and E. The two notes alone almost do the job.',
        'Play E7 to Am, then Em7 to Am. Listen for what the G♯ adds.',
        'Hold G7 for four slow beats before resolving. Then hold it for eight.',
      ],
    },
  ],

  'in-a-key': [
    { h: 'Four notes, all from the key' },
    {
      p: 'Stack four notes on each degree of C major, white keys only, and you get *Cmaj7 Dm7 Em7 Fmaj7 G7 Am7 Bø7*. The qualities fall out of the scale just as the triads did: the major triads on I and IV get major 7ths, the one on V gets a minor 7th, the minor triads get minor 7ths, and the diminished triad becomes half-diminished.',
    },
    {
      roll: {
        chords: ['C4+E4+G4+B4', 'D4+F4+A4+C5', 'E4+G4+B4+D5', 'F4+A4+C5+E5', 'G4+B4+D5+F5', 'A4+C5+E5+G5', 'B4+D5+F5+A5'],
        names: ['Imaj7', 'ii7', 'iii7', 'IVmaj7', 'V7', 'vi7', 'viiø7'],
        beats: 1,
        caption: 'The seven seventh chords of C major: Cmaj7, Dm7, Em7, Fmaj7, G7, Am7, Bø7.',
      },
    },
    { h: 'Only one dominant' },
    {
      p: 'G7 is the only chord in the key with a major triad and a minor 7th, so it’s the only one with the B–F tritone that resolves to C. That makes a dominant 7th a signpost: hear G7 and your ear knows where home is. When a song uses a dominant 7th on some other degree, like A7 in C, it’s pointing somewhere new. That’s the secondary dominants chapter.',
    },
    { h: 'ii7, V7, Imaj7' },
    {
      p: 'The most famous use of these chords is *ii–V–I*: Dm7, G7, Cmaj7. It’s the backbone of jazz standards, and voiced closely it hardly moves at all. Two notes step down each time while the others hold.',
    },
    {
      roll: {
        chords: ['D4+F4+A4+C5', 'D4+F4+G4+B4', 'C4+E4+G4+B4'],
        names: ['Dm7 · ii7', 'G7 · V7', 'Cmaj7 · Imaj7'],
        beats: [2, 2, 4],
        caption: 'ii7–V7–Imaj7 in C. C falls to B and A to G; then D falls to C and F to E. Every move is a step.',
      },
    },
    {
      try: [
        'Play the seven chords up the white keys, naming each one.',
        'Play ii–V–I exactly as in the figure, and loop it.',
        'Make a lo-fi loop from the key’s sevenths: Fmaj7, Em7, Dm7, Cmaj7, one bar each.',
      ],
    },
  ],

  colors: [
    { h: 'Where each mood comes from' },
    {
      list: [
        '*maj7*: the 7th sits a half step under the octave, a sweet, close rub. Soft and dreamy, never urgent.',
        '*7*: the tritone between the 3rd and 7th, E and B♭ in C7, keeps it restless. Bluesy, and always ready to move.',
        '*m7*: two triads in one. C E♭ G is C minor and E♭ G B♭ is E♭ major, so it’s dark and bright at once. Mellow.',
        '*ø7*: a diminished triad, with its tritone, softened by a minor 7th. Dark and searching, but less harsh than °7.',
      ],
    },
    {
      roll: {
        chords: ['C4+E4+G4+B4', 'C4+E4+G4+Bb4', 'C4+Eb4+G4+Bb4', 'C4+Eb4+Gb4+Bb4'],
        names: ['Cmaj7', 'C7', 'Cm7', 'Cø7'],
        beats: 4,
        drone: 'C3',
        caption: 'The four moods on C over a low C. Give each one a full bar.',
      },
    },
    { h: 'Two chords inside one' },
    {
      keys: {
        notes: ['C4', 'Eb4', 'G4', 'Bb4'],
        labels: ['1', '♭3', '5', '♭7'],
        mark: ['Bb'],
        caption: 'Cm7. The lower three keys are C minor; the upper three, with the B♭, are E♭ major.',
      },
    },
    {
      p: 'That overlap explains a lot of production habits. A pad playing Cm7 under a bass on C sounds minor; move the bass to E♭ and the same chord sounds like E♭ major with a 6th. Choose the chord by the mood you want, and remember the bass gets a vote.',
    },
    { h: 'Choosing one' },
    {
      p: 'For a still, glowing chord to sit on, reach for maj7. For tension that needs to go somewhere, a dominant 7th. For a loop that can repeat for minutes without tiring, m7. For a darker turn on the way to a minor chord, ø7.',
    },
    {
      try: [
        'Play the four on C, one bar each, and write one word for each.',
        'Loop Cm7 for eight bars with the bass on C, then eight with the bass on E♭.',
        'Pick the one that fits a rainy night, and the one that fits a sunny road trip.',
      ],
    },
    {
      aside:
        'The Chord MIDI effect can play these for you. Set three shifts to +4, +7 and +11 for maj7, +4, +7 and +10 for a dominant 7, or +3, +7 and +10 for m7, then play single notes.',
      label: 'In Live',
    },
  ],
}
