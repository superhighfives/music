import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the pentatonic chapter's cards, by card id. */
export const pentatonic: Lessons = {
  'major-pentatonic': [
    {
      p: 'Dropping the 4th and 7th does more than remove half steps. Those are the two notes that clash with the home chord. Over a C chord, F rubs against E, and B pulls hard toward C. Without them, every note of the scale sits comfortably over C, and most sit well over F and G too. That’s why a pentatonic melody is so hard to get wrong.',
    },
    {
      keys: {
        notes: ['C4', 'D4', 'E4', 'G4', 'A4', 'C5'],
        labels: ['1', '2', '3', '5', '6', '1'],
        caption: 'C major pentatonic. The gaps where F and B would be are each a step and a half wide.',
      },
    },
    { h: 'Old tunes, new hooks' },
    {
      p: 'Folk melodies all over the world are pentatonic, or nearly so. “Amazing Grace” and “Auld Lang Syne” both fit. The same scale drives country guitar licks, soul vocal runs and a lot of pop hooks, because it sounds sweet and settled over almost any chord in the key.',
    },
    {
      roll: {
        chords: ['G3', 'C4', 'E4', 'C4', 'E4', 'D4', 'C4', 'A3', 'G3'],
        names: ['5', '1', '3', '1', '3', '2', '1', '6', '5'],
        beats: [1, 2, 0.5, 0.5, 2, 1, 2, 1, 3],
        caption: 'The opening of “Amazing Grace” in C. Every note is from C D E G A.',
      },
    },
    { h: 'Hearing what’s missing' },
    {
      p: 'Without 4 and 7 there’s no leading tone, so a pentatonic tune doesn’t push toward home; it floats there. When you want more pull, add the missing notes back for a moment, as passing notes.',
    },
    {
      try: [
        'Hold a C chord, or loop one, and improvise using only C D E G A.',
        'Play “Amazing Grace” from the figure.',
        'Keep improvising while the chords change to F and G. Notice how few notes ever sound wrong.',
      ],
    },
    {
      aside:
        'Major Pentatonic is in a clip’s scale chooser. Set it to C and turn on Fold to Scale, and the piano roll shows only the five rows C D E G A, so every note you draw fits.',
      label: 'In Live',
    },
  ],

  'minor-pentatonic': [
    {
      p: 'Natural minor’s half steps fall between 2 and 3 and between 5 and 6. Remove the 2nd and 6th and both half steps go. What’s left is five notes that all fit a minor chord, with the ♭3 and ♭7 giving it its dark, tough sound.',
    },
    {
      keys: {
        notes: ['A3', 'C4', 'D4', 'E4', 'G4', 'A4'],
        labels: ['1', '♭3', '4', '5', '♭7', '1'],
        mark: ['C', 'G'],
        caption: 'A minor pentatonic. Blue marks the ♭3 and ♭7, the notes that give it its attitude.',
      },
    },
    { h: 'Why guitarists live here' },
    {
      p: 'On guitar, A minor pentatonic around the 5th fret falls into a simple box: two notes on every string. Players learn that one shape and can solo for years. It isn’t only for minor songs, either. Over the major-sounding chords of a blues, the ♭3 rubs against the chord’s major 3rd, and that rub is the blues sound.',
    },
    {
      roll: {
        chords: ['A3', 'C4', 'D4', 'E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4', 'A3'],
        beats: [0.5, 0.5, 0.5, 0.5, 1, 2, 0.5, 0.5, 0.5, 0.5, 2],
        drone: 'A2',
        caption: 'A simple lick up and down A minor pentatonic, over a low A.',
      },
    },
    { h: 'In basslines and riffs' },
    {
      p: 'The same five notes make strong bass lines in funk, house and hip-hop. Root, ♭3, 4, 5 and ♭7 all sit well under a minor chord, so a bass line can move freely without clashing with the harmony above it.',
    },
    {
      try: [
        'Hold or loop a low A and play A C D E G in any order.',
        'Play the lick from the figure, then make up your own that ends on A.',
        'Move it to C: C E♭ F G B♭. Same shape, new key.',
      ],
    },
  ],

  relative: [
    {
      p: 'This works exactly like C major and A minor. A is degree 6 of C major, and the 6th is one of the five pentatonic notes, so starting the scale on A gives you A minor pentatonic. Same keys, same shape. The only thing that changes is which note the music treats as home.',
    },
    {
      roll: {
        chords: ['G4', 'E4', 'D4', 'E4', 'C4'],
        beats: [1, 1, 1, 1, 4],
        drone: 'C3',
        caption: 'A phrase over a low C, ending on C. It sounds major and settled.',
      },
    },
    {
      roll: {
        chords: ['G4', 'E4', 'D4', 'C4', 'A3'],
        beats: [1, 1, 1, 1, 4],
        drone: 'A2',
        caption: 'Nearly the same notes over a low A, ending on A. Now it sounds minor and bluesy.',
      },
    },
    { h: 'The guitarist’s shortcut' },
    {
      p: 'Players use this every day. For a song in a major key, play the minor pentatonic shape three half steps lower: in G major, use E minor pentatonic. On guitar that’s the same box, moved down three frets. The notes are G major pentatonic, but your fingers already know the shape.',
    },
    { h: 'Two scales on one root' },
    {
      p: 'Don’t mix this up with switching between A major pentatonic, A B C♯ E F♯, and A minor pentatonic, A C D E G. Those share a root, not notes. Blues and country players often slide between the two in one solo, sweet one moment and gritty the next.',
    },
    {
      try: [
        'Play C D E G A over a low C, then over a low A. Listen for the mood to flip.',
        'Play E G A B D over a G chord. Hear it as G major pentatonic.',
        'Over a low A, play a phrase from A major pentatonic, then answer it with A minor pentatonic.',
      ],
    },
  ],

  blues: [
    {
      p: 'Why does such a tense note work? The ♭5 sits a tritone above the root, the least stable place in the octave. It can’t rest there, so it always sounds like it’s on its way somewhere, usually to the 5th, sometimes down to the 4th. Treat it as a doorway, not a room.',
    },
    {
      keys: {
        notes: ['A3', 'C4', 'D4', 'Eb4', 'E4', 'G4', 'A4'],
        labels: ['1', '♭3', '4', '♭5', '5', '♭7', '1'],
        mark: ['Eb'],
        caption: 'The A blues scale. E♭ is squeezed between D and E, the only half steps in the scale.',
      },
    },
    { h: 'In C, and in a classic riff' },
    {
      p: 'In C, the blues scale is C E♭ F *G♭* G B♭. You’ve heard the blue note in one of rock’s most famous riffs. “Smoke on the Water” is in G, and its middle phrase slips through D♭, the ♭5 of G, before landing on C.',
    },
    {
      roll: {
        chords: ['G3', 'Bb3', 'C4', '-', 'G3', 'Bb3', 'Db4', 'C4', '-', 'G3', 'Bb3', 'C4', 'Bb3', 'G3'],
        beats: [1, 1, 2, 1, 1, 1, 0.5, 2.5, 1, 1, 1, 2, 1, 3],
        mark: ['Db'],
        caption: 'The notes of the “Smoke on the Water” riff, rhythm simplified. D♭ is the blue note, passing into C.',
      },
    },
    { h: 'Over the 12-bar blues' },
    {
      p: 'In a blues in A, the chords are A7, D7 and E7, and the A blues scale fits over all three. That’s the magic: one scale, one hand position, a whole song. In production, the same notes power riffs and bass lines in rock, funk and hip-hop. Keep the ♭5 short and moving, and let phrases land on 1, ♭3 or 5.',
    },
    {
      try: [
        'Play the A blues scale slowly up and down.',
        'Slide D, E♭, E as one quick gesture, and land on E.',
        'Play the riff from the figure, then make up your own using G B♭ C D♭ D F.',
      ],
    },
  ],

  'black-keys': [
    {
      p: 'Look at the gaps. The black keys come in a group of two and a group of three, with a wider gap between groups where E–F and B–C sit. Those gaps are each a step and a half, and the steps inside each group are whole steps. That’s exactly the shape of a pentatonic scale: whole steps and step-and-a-half gaps, no half steps.',
    },
    {
      keys: {
        notes: ['Gb4', 'Ab4', 'Bb4', 'Db5', 'Eb5'],
        labels: ['1', '2', '3', '5', '6'],
        caption: 'The black keys as G♭ major pentatonic: G♭ A♭ B♭ D♭ E♭.',
      },
    },
    { h: 'Choosing a home' },
    {
      p: 'Any black-key melody sounds fine, but it still needs a home to sound finished. Hold G♭ under it and it’s G♭ major pentatonic, bright and open. Hold E♭ and it’s E♭ minor pentatonic, darker. Chopin wrote a whole étude with the right hand almost entirely on black keys, nicknamed the “Black Key” Étude.',
    },
    {
      roll: {
        chords: ['Bb4', 'Ab4', 'Gb4', 'Ab4', 'Bb4', 'Db5', 'Bb4', 'Ab4', 'Gb4', 'Eb4'],
        names: ['5', '4', '♭3', '4', '5', '♭7', '5', '4', '♭3', '1'],
        beats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 3],
        drone: 'Eb3',
        caption: 'A black-key phrase over a low E♭. With E♭ as home, it’s E♭ minor pentatonic.',
      },
    },
    { h: 'A trick for non-pianists' },
    {
      p: 'If you don’t play keys, the black keys are an easy way in. Improvise a melody on them over a track in E♭ minor or G♭ major. If your track is in C, record the idea anyway and move it six half steps, up or down. G♭ major pentatonic lands exactly on C major pentatonic, C D E G A.',
    },
    {
      try: [
        'Play any black keys in any order for a minute. Try to make it sound wrong.',
        'Hold a low G♭, then a low E♭, under the same black-key noodling. Hear major turn to minor.',
        'Play the phrase from the figure six half steps lower: E D C D E G E D C A, over a low A. It’s all white keys now, and it’s A minor pentatonic.',
      ],
    },
  ],
}
