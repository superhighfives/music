import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the inversions chapter's cards, by card id. */
export const inversions: Lessons = {
  inversions: [
    { h: 'The bass decides' },
    {
      p: 'Rearranging the upper notes of a chord changes its sound only a little. Changing the *lowest* note changes it a lot, because the ear hears the whole chord in relation to the bass. That’s why inversions are named by the bass alone. C E G, C G E and C E G C are all root position C; E G C is first inversion however the notes above are stacked.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'E4+G4+C5', 'G4+C5+E5', '-', 'G3+B3+D4+F4', 'B3+D4+F4+G4', 'D4+F4+G4+B4', 'F4+G4+B4+D5'],
        names: ['C', 'C/E', 'C/G', '', 'G7', 'G7/B', 'G7/D', 'G7/F'],
        beats: [2, 2, 2, 1, 2, 2, 2, 2],
        mark: ['F'],
        caption: 'C in root position and its two inversions, then G7 in all four positions. Blue is G7’s 7th, which takes the bass in third inversion.',
      },
    },
    { h: 'Three different weights' },
    {
      list: [
        '*Root position* sounds solid and grounded. Songs usually start and end on it.',
        '*First inversion* sounds lighter, as if it’s in motion. It’s the easy way to soften a chord without changing it.',
        '*Second inversion* puts a 4th right above the bass, G up to C, and classical ears hear that 4th as a clash. It rarely sits still.',
      ],
    },
    { h: 'Where second inversion goes' },
    {
      p: 'The classic home for second inversion is just before the final cadence. C/G sits on the dominant’s bass note, then its upper notes slip down to G, and the whole thing resolves to C. It sounds like the end of a hymn or a concerto, because it so often is.',
    },
    {
      roll: {
        chords: ['G2+C4+E4', 'G2+B3+D4', 'C3+C4+E4'],
        names: ['C/G', 'G', 'C'],
        beats: [2, 2, 4],
        caption: 'Over a G in the bass, C and E step down to B and D. Then the bass falls to C and they step back up.',
      },
    },
    {
      try: [
        'Play C, C/E and C/G with a low bass note in your left hand: C, then E, then G. Describe each in a word.',
        'Play G7 in its four positions as in the figure, and say which note is on the bottom each time.',
        'Play C/G, G, C slowly, and listen for the “amen” of a finished piece.',
      ],
    },
  ],

  slash: [
    { h: 'Two kinds of slash chord' },
    {
      p: 'Read the slash as “over”: *C/E* is C over E. When the bass note belongs to the chord, the slash chord is just an inversion: C/E, G/B, F/A. When it doesn’t, you get a new sound: an upper chord floating over a foreign bass. *D/C*, which you met in the modes chapter, is D major over C. *Am/G* puts the 7th of Am in the bass, so it’s Am7 in third inversion.',
    },
    {
      keys: {
        notes: ['E3', 'C4', 'E4', 'G4'],
        labels: ['bass', 'C', 'E', 'G'],
        mark: ['E'],
        caption: 'C/E: a C triad in the right hand, E alone in the left.',
      },
    },
    { h: 'The soul and gospel favorite' },
    {
      p: 'One slash chord deserves its own mention: *F/G*, an F triad over a G bass. It works as a V chord, since the bass is on 5, but it has no B in it, so there’s no leading tone tugging at the ear. The result is a soft, open dominant that resolves to C gently. It’s all over gospel, soul and smooth pop.',
    },
    {
      roll: {
        chords: ['G2+C4+F4+A4', 'C3+C4+E4+G4', '-', 'G2+B3+F4+G4', 'C3+C4+E4+G4'],
        names: ['F/G', 'C', '', 'G7', 'C'],
        beats: [3, 4, 1, 3, 4],
        caption: 'F/G to C, then G7 to C. Both have G in the bass; only G7 has the B that pulls up to C.',
      },
    },
    { h: 'Playing them' },
    {
      p: 'On piano: bass note in the left hand, chord in the right. In a band, the bass player reads the letter after the slash and the chord players read the letter before it. In a track, the same split works: the slash note goes in the bass part, the chord goes in the pad or keys.',
    },
    {
      try: [
        'Play C/E, G/B and F/A with the bass in your left hand.',
        'Play F/G to C, then G7 to C, as in the figure. Which ending is softer?',
        'Play D/C over and over, holding the C. Then play it as plain D. Hear how the C bass changes the mood.',
      ],
    },
  ],

  'bass-lines': [
    { h: 'A bass that walks' },
    {
      p: 'In root position, the bass jumps from root to root: C up to G, down to A, down to F. Inversions let you pick a chord note that’s one step from the last bass note, so the bass becomes a melody of its own. The chords above barely move, and the progression starts to feel like it’s going somewhere. Procol Harum’s “A Whiter Shade of Pale” is built on a descending line like this one.',
    },
    {
      roll: {
        chords: ['C3+E4+G4+C5', 'B2+D4+G4+B4', 'A2+C4+E4+A4', 'G2+C4+E4+A4', 'F2+C4+F4+A4', 'E2+C4+E4+G4', 'D2+C4+F4+A4', 'G2+B3+D4+G4'],
        names: ['C', 'G/B', 'Am', 'Am/G', 'F', 'C/E', 'Dm7', 'G'],
        beats: 2,
        caption: 'The bass walks down the scale, C B A G F E D, then lands on G. Up top, the chords hardly move.',
      },
    },
    { h: 'Climbing lines and pedals' },
    {
      list: [
        '*Rising*: C, Dm, C/E, F. The bass climbs C D E F, building energy into a chorus.',
        '*In minor*: Am, Am/G, F, E. The bass walks A G F E, a descent heard everywhere from flamenco to rock.',
        '*Pedal*: the opposite trick. Keep one bass note while the chords change: F/C and G/C over a held C.',
      ],
    },
    { h: 'Writing it in a track' },
    {
      p: 'Write the pad or keys first in simple, close voicings. Then write the bass on its own, choosing for each chord the chord tone nearest the last bass note. You don’t need to know the slash names in advance; they fall out of the line you’ve written.',
    },
    {
      try: [
        'Play the figure with the bass in your left hand and the chords in your right.',
        'Play C, Dm, C/E, F, G with the bass climbing C D E F G.',
        'Take a four-chord loop you like, keep the chords, and rewrite the bass so it moves only by step.',
      ],
    },
  ],

  'common-tones': [
    { h: 'Find what stays' },
    {
      p: 'Before moving from one chord to the next, look for shared notes. C to Am: C and E stay, G steps up to A. C to F: C stays, E steps up to F, G steps up to A. C to G: G stays, C steps down to B, E steps down to D. In each case only one or two voices move, and none moves more than a step.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+E4+A4', 'C4+F4+A4', 'B3+D4+G4', 'C4+E4+G4'],
        names: ['I · C', 'vi · Am', 'IV · F', 'V · G', 'I · C'],
        beats: 2,
        caption: 'I–vi–IV–V–I with common tones kept. The C holds through three chords; everything else moves by step.',
      },
    },
    { h: 'Compare the jumpy version' },
    {
      roll: {
        chords: ['C4+E4+G4', 'A4+C5+E5', 'F4+A4+C5', 'G4+B4+D5', 'C4+E4+G4'],
        names: ['I · C', 'vi · Am', 'IV · F', 'V · G', 'I · C'],
        beats: 2,
        caption: 'The same chords, all in root position. Every voice leaps with every change.',
      },
    },
    {
      p: 'The chords are identical, but the first version sounds like one connected piece and the second like a list. Each voice in the first could be sung by a person, which is the test arrangers use for vocal and string parts.',
    },
    { h: 'Why producers should care' },
    {
      p: 'Pads, strings and keys with long releases blur every leap into a smear, and a pad that jumps a 4th on each change sounds clumsy against a vocal. Smooth voicings also keep a part in one register, so it stays out of the way of the bass below and the lead above.',
    },
    {
      try: [
        'Play both figures back to back. Which is easier to play? Which sounds better?',
        'Voice C, F, G, C yourself, keeping C in the same voice from C to F and G from C to G.',
        'Take a progression from a song you know and rewrite its voicings so no voice moves more than two half steps.',
      ],
    },
  ],

  parallels: [
    { h: 'What parallel motion is' },
    {
      p: 'Two voices move in *parallel* when they go the same way and keep the same interval. Parallel 3rds and 6ths are lovely: that’s a harmony vocal following the melody. Parallel 5ths and octaves are different. Those intervals are so consonant that the two voices fuse, and the ear hears one thicker line instead of two. In four-part writing, that means you’ve quietly lost a voice.',
    },
    {
      roll: {
        chords: ['C3+E4+G4+C5', 'D3+F4+A4+D5', '-', 'C3+E4+G4+C5', 'D3+D4+F4+A4'],
        names: ['C', 'Dm', '', 'C', 'Dm'],
        beats: [2, 2, 1, 2, 2],
        caption: 'C to Dm twice. First, every voice moves up together, so the bass and top go C–C to D–D in octaves, and G above C goes to A above D in 5ths. Second, the upper voices move down against the rising bass, and the parallels vanish.',
      },
    },
    { h: 'Contrary motion fixes it' },
    {
      p: 'The cure is usually *contrary motion*: when the bass goes up, move the upper voices down, or the other way round. It’s the same habit as keeping common tones and moving by step, and it makes each part sound independent.',
    },
    { h: 'When the blur is the point' },
    {
      p: 'Rock power chords are pure parallel 5ths, and that fused, massive sound is exactly what a distorted guitar wants. Producers do the same thing on purpose: doubling a synth lead an octave up, or stacking it in 5ths, makes one fat tone. Sliding whole chord shapes in parallel, from Debussy to house organ stabs, is a style of its own.',
    },
    {
      roll: {
        chords: ['E2+B2', 'G2+D3', 'A2+E3', 'E2+B2'],
        names: ['E5', 'G5', 'A5', 'E5'],
        beats: 2,
        caption: 'A power-chord riff: every move is a parallel 5th, and it sounds like one huge note.',
      },
    },
    {
      try: [
        'Play both halves of the first figure. Listen for whether you can follow four separate lines.',
        'Play C to Dm with the bass going up and your right hand moving down.',
        'Play the power-chord riff with a distorted or bright synth sound, and hear the 5ths fuse into one tone.',
      ],
    },
  ],
}
