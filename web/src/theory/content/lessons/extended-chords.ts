import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the extended-chords chapter's cards, by card id. */
export const extendedChords: Lessons = {
  extensions: [
    { h: 'The whole scale in one chord' },
    {
      p: 'Stack 3rds from C using only C major’s notes and something neat happens: after seven notes you’ve used every note of the scale exactly once. C E G B is the seventh chord. D, F and A on top are the 9th, 11th and 13th. One more 3rd and you’re back on C. A full 13th chord is the scale folded into a stack.',
    },
    {
      keys: {
        notes: ['C4', 'E4', 'G4', 'B4', 'D5', 'F5', 'A5'],
        labels: ['1', '3', '5', '7', '9', '11', '13'],
        mark: ['D', 'F', 'A'],
        caption: 'Every 3rd above C, in C major. The lower four are Cmaj7. Blue marks the extensions: the 2nd, 4th and 6th of the scale, an octave up.',
      },
    },
    { h: 'Why they sound lush' },
    {
      p: 'The 3rd and 7th tell the ear what kind of chord it is. Extensions don’t change that. They sit on top and add *color*: more intervals ringing against each other, with no new instruction about where to go. That’s why a 9th sounds rich rather than tense. The harmony stays the same; the light on it changes.',
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'A3+C4+E4+G4', 'A3+C4+E4+G4+B4', 'A3+C4+E4+G4+B4+D5'],
        names: ['Am', 'Am7', 'Am9', 'Am11'],
        beats: 4,
        mark: ['B', 'D'],
        caption: 'A minor growing one 3rd at a time. The 9th, B, and the 11th, D, make it softer and more open, not more restless.',
      },
    },
    { h: 'Where you hear them' },
    {
      p: 'Extended chords are the home sound of jazz, soul, neo-soul and R&B, usually on Rhodes or a warm pad. Lo-fi beats live on m9 and maj9 chords. Film composers use them for warmth and nostalgia, and house music uses a single minor 9th or 11th chord, stabbed on the offbeat, as a whole harmonic world.',
    },
    {
      try: [
        'Play Am, Am7, Am9 and Am11, holding each for a bar. Notice the chord never stops sounding like A minor.',
        'Find the 9th, 11th and 13th of G: count up the scale from G, past the octave.',
        'Loop Dm9 and Am9, two bars each, and listen to how little either one wants to go anywhere.',
      ],
    },
  ],

  add9: [
    { h: 'The 7th changes the room' },
    {
      p: 'A 9th over a plain triad sounds bright and open: acoustic pop, folk and rock. The same 9th over a 7th chord sounds jazzy and sophisticated. The 7th is what moves the chord from one world to the other, which is why the symbols keep them apart so strictly.',
    },
    {
      roll: {
        chords: ['C4+D4+G4', 'C4+E4+G4+D5', 'C4+Eb4+G4+D5', 'C4+E4+G4+B4+D5', 'C4+E4+G4+Bb4+D5'],
        names: ['Csus2', 'Cadd9', 'Cm(add9)', 'Cmaj9', 'C9'],
        beats: 4,
        mark: ['D'],
        caption: 'The same D in five chords. Csus2 replaces the 3rd. Cadd9 and Cm(add9) keep the triad and add D. Cmaj9 and C9 add D on top of a 7th.',
      },
    },
    { h: 'add9, sus2 and friends' },
    {
      list: [
        '*Csus2*: C D G. The D replaces the 3rd, so it’s neither major nor minor.',
        '*Cadd9*: C E G D. The 3rd stays, so it’s still clearly major.',
        '*Cm(add9)*: C E♭ G D. The D rubs a half step against E♭, aching and beautiful.',
        '*C6/9*: C E G A D. A 6th and a 9th, no 7th. The classic final chord of a jazz tune.',
      ],
    },
    {
      p: 'Chord charts sometimes write *C2*, which can mean Cadd9 or Csus2 depending on who wrote it. Let your ear, and the melody, decide.',
    },
    { h: 'On guitar' },
    {
      keys: {
        notes: ['C3', 'E3', 'G3', 'D4', 'G4'],
        labels: ['1', '3', '5', '9', '5'],
        mark: ['D'],
        caption: 'The open-position Cadd9 guitarists love, x32033: C E G D G. The 9th rings out on the B string.',
      },
    },
    {
      try: [
        'Play each chord in the roll for a full bar. Say whether it sounds pop, jazz or somewhere between.',
        'Loop Cadd9 and Fadd9 (F A C G). The 9ths keep a shimmer going over the change.',
        'End a progression on C6/9 instead of C, and hear it turn into a jazz ending.',
      ],
    },
  ],

  eleven: [
    { h: 'Why the natural 11th rubs' },
    {
      p: 'Over C, the 11th is F. In a major chord, the 3rd is E, and F sits a *minor 9th* above E: a half step, stretched over an octave. That’s the harshest interval in harmony, and it makes the chord sound like a mistake rather than a color. In a minor chord the 3rd is E♭, and F sits a comfortable major 9th above it. No clash.',
    },
    {
      roll: {
        chords: ['C4+E4+G4+B4+F5', 'C4+E4+G4+B4+F#5', 'C4+Eb4+G4+Bb4+D5+F5', 'C4+Bb4+D5+F5'],
        names: ['Cmaj7 + F', 'Cmaj7♯11', 'Cm11', 'B♭/C'],
        beats: 4,
        mark: ['F', 'F#'],
        caption: 'F over a major chord grinds against E. Raised to F♯ it floats. Over a minor chord it sits easily. And with no 3rd at all, as B♭/C, it becomes the smooth “eleven” of gospel and R&B.',
      },
    },
    { h: 'Three ways out' },
    {
      list: [
        '*Make the chord minor.* Cm11, C E♭ G B♭ D F, is a staple of neo-soul and house: soft and wide.',
        '*Raise the 11th.* Cmaj7♯11 puts F♯ on top, the Lydian sound from the modes chapter. Film scores use it for wonder and flight.',
        '*Drop the 3rd.* On a dominant, players often write C11 or C9sus4 and play *B♭/C*: a B♭ triad over a C bass. The 11th replaces the 3rd instead of fighting it.',
      ],
    },
    { h: 'Sus chords as a sound' },
    {
      p: 'That third option became a style of its own. Herbie Hancock’s “Maiden Voyage” is built almost entirely from these suspended 11th chords, and gospel and R&B keyboard players use B♭/C to approach F all the time. Without a 3rd, the chord is ambiguous and spacious, and it can hover for bars without needing to resolve.',
    },
    {
      try: [
        'Play C E G B with F on top, then F♯ on top. Hear the second one open up.',
        'Play Cm11 as a slow pad for four bars. Then play the same notes with E instead of E♭, and hear the 11th turn sour.',
        'Play B♭/C, then F. That’s the gospel “eleven” resolving.',
      ],
    },
  ],

  voicing: [
    { h: 'What the ear needs' },
    {
      p: 'Of the seven notes in G13, the ear needs surprisingly few. The *3rd and 7th*, B and F, say “dominant”. The *13th*, E, says “13”. The root is the bass player’s job. The 5th, D, is already implied by the root’s overtones. Everything else adds mud, especially low down, where close intervals blur into a growl.',
    },
    {
      roll: {
        chords: ['G3+B3+D4+F4+A4+C5+E5', 'G3+B3+F4', 'G3+F4+B4+E5'],
        names: ['all seven', 'shell', 'G13'],
        beats: 4,
        mark: ['E'],
        caption: 'G13 three ways: every 3rd stacked (with the clashing 11th, C), a bare shell of root, 3rd and 7th, and a working voicing: root, 7th, 3rd and the 13th on top.',
      },
    },
    { h: 'Rootless voicings' },
    {
      p: 'Jazz pianists playing with a bassist leave the root out entirely and use four notes: 3rd, 7th and two extensions. The trick is to keep the hand still. In a ii–V–I, each chord’s 7th falls a half step to the next chord’s 3rd, so the voicings barely move.',
    },
    {
      roll: {
        chords: ['F4+A4+C5+E5', 'F4+A4+B4+E5', 'E4+G4+B4+D5'],
        names: ['Dm9', 'G13', 'Cmaj9'],
        beats: [4, 4, 8],
        mark: ['C', 'B'],
        caption: 'A rootless ii–V–I. Dm9 is F A C E, G13 is F A B E, Cmaj9 is E G B D. Only one note moves between the first two; C falls to B.',
      },
    },
    { h: 'In a mix' },
    {
      p: 'The same thinking keeps a production clean. Let the bass own the root, keep keys and pads above about C3, and put extensions at the top of the voicing where they can sparkle. If a lush chord sounds muddy, the problem is usually a 3rd or 5th sitting too low, not too many notes.',
    },
    {
      try: [
        'Play the three voicings of G13 in the first figure, with a low G in your left hand under the last two.',
        'Play the rootless ii–V–I with your right hand while your left plays D, G, C in the bass.',
        'Take any 13th chord and cut it to four notes: root, 3rd, 7th, 13th. Then try it with the 13th on top and the 3rd under it.',
      ],
    },
  ],

  altered: [
    { h: 'Bent notes want to move' },
    {
      p: 'An altered note sits a half step from a note of the chord it’s heading to, so it has somewhere obvious to go. On G7 going to C: the *♭9*, A♭, falls to G. The *♯5*, D♯, rises to E. The *♭5*, D♭, falls to C. The *♯9*, A♯, usually slips down to A or rises to B. The tension is built to resolve.',
    },
    {
      roll: {
        chords: ['G3+B3+F4+Ab4', 'C4+E4+G4', '-', 'G3+F4+B4+D#5', 'C4+E4+C5+E5'],
        names: ['G7♭9', 'C', '', 'G7♯5', 'C'],
        beats: [4, 4, 1, 4, 4],
        mark: ['Ab', 'D#'],
        caption: 'G7♭9 to C: A♭ falls to G, F to E, B to C. Then G7♯5 to C: D♯ rises to E. Each blue note moves by a half step.',
      },
    },
    { h: 'Minor keys get one free' },
    {
      p: 'In A minor, the V7 is E7, and A minor’s own F is the ♭9 of E. So *E7♭9* uses only notes from harmonic minor. That dark, dramatic sound is why ♭9 chords feel so at home in minor-key tangos, flamenco and film noir. Jazz charts often just write *G7alt* and leave the choice of alterations to the player.',
    },
    { h: 'The ♯9: major and minor at once' },
    {
      keys: {
        notes: ['C3', 'E3', 'Bb3', 'D#4'],
        labels: ['1', '3', '♭7', '♯9'],
        mark: ['D#'],
        caption: 'C7♯9: C E B♭ D♯. The D♯ sounds like E♭, a minor 3rd, ringing above the major 3rd E.',
      },
    },
    {
      p: 'The ♯9 is spelled as a 9th but heard as a minor 3rd on top of a major chord. That rub is the blues in one chord, and it doesn’t need to resolve at all. It’s Hendrix’s E7♯9 in “Purple Haze”, and a staple of funk rhythm guitar, where a 7♯9 can sit for a whole groove.',
    },
    {
      try: [
        'Play G7 to C, then G7♭9 to C. Follow the A♭ down to G.',
        'Play E7♭9 to Am a few times. Hear how minor it already sounds.',
        'Loop C7♯9 for four bars with a funky, choppy rhythm. Then try it on E.',
      ],
    },
  ],
}
