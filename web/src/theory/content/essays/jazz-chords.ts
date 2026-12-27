import type { Essay } from '~/theory/content/lesson'

export const jazzChords: Essay = {
  id: 'jazz-chords',
  title: 'Why jazz chords sound expensive',
  dek: 'The same three chords can sound plain or rich. The rich version isn’t only more notes. It is more of the scale at once, voiced so that almost nothing moves.',
  minutes: 11,
  chapters: ['extended-chords', 'seventh-chords', 'reharmonization', 'progressions', 'triads'],
  body: [
    {
      p: 'Play Dm, G and C as plain triads, with the root at the bottom of each. It is a good, clear cadence. Now play the same three chords as a jazz pianist would: Dm9, G13 and Cmaj9, with the notes close together in the middle of the keyboard. The roots are the same, and the progression goes to the same place. But the second version sounds like a different room, with soft lights and good chairs.',
    },
    {
      roll: {
        chords: ['D3+F3+A3', 'G2+B2+D3', 'C3+E3+G3', '-', 'D3+F3+A3+C4+E4', 'G2+F3+A3+B3+E4', 'C3+E3+G3+B3+D4'],
        names: ['Dm', 'G', 'C', '', 'Dm9', 'G13', 'Cmaj9'],
        caption: 'Dm, G, C as triads, then as Dm9, G13 and Cmaj9. The roots and the direction are the same. The color is not.',
      },
    },
    {
      p: 'The [chord color essay](essays/chord-color) shows what each added note does by itself: the 7th, the 9th, the 13th. This essay is about something else. It is about how jazz players put those notes together across a whole progression, so the rich chords connect. That is where the expensive sound comes from.',
    },
    { h: 'The progression underneath' },
    {
      p: 'Dm, G, C is ii, V, I in C major. It is the most common progression in jazz, and you hear it in pop and soul too. Each chord root is a 5th above the next, so the bass falls by 5ths towards home. The [ii–V–I section](progressions#two-five-one) explains why it pulls so strongly.',
    },
    {
      p: 'In jazz, every chord in a ii–V–I is a [seventh chord](seventh-chords#in-a-key) at least: Dm7, G7, Cmaj7. Those are the triads with one more 3rd on top. The 7th is not decoration here. It is half of what makes each chord what it is.',
    },
    { h: 'Two notes carry the chord' },
    {
      p: 'In a seventh chord, the root names the chord and the 5th makes it solid. But the 3rd and the 7th tell you what kind of chord it is: major or minor, settled or restless. Jazz players call them the *guide tones*. Play only the 3rd and the 7th of each chord in a ii–V–I, and listen to how little they move.',
    },
    {
      roll: {
        chords: ['F3+C4', 'F3+B3', 'E3+B3'],
        names: ['Dm7', 'G7', 'Cmaj7'],
        caption: 'Only the 3rd and the 7th of each chord. F and C, then F and B, then E and B. One note moves a half step each time.',
      },
    },
    {
      p: 'From Dm7 to G7, the F stays and the C falls a half step to B. From G7 to Cmaj7, the B stays and the F falls a half step to E. Two notes, and only one of them moves each time, by the smallest step there is. The 7th of each chord falls to the 3rd of the next. That small line, F to E and C to B, is the sound of the progression. Everything else is color around it.',
    },
    { h: 'Leave the root to the bass' },
    {
      p: 'If the guide tones carry the chord, the root is free. In a band, the bass player plays it. So the piano or guitar can leave it out and use those fingers for color. This is a *rootless voicing*: the guide tones, plus extensions in place of the root and the 5th.',
    },
    {
      list: [
        '*The 9th* replaces the root. It is the same letter as the 2nd, one step above the root, and it makes the chord wider.',
        '*The 13th* replaces the 5th on a dominant chord. It is the same letter as the 6th, and it makes V sound warm, not harsh.',
        '*The 5th* can stay or go. It adds little color, so it is often the first note left out.',
      ],
    },
    {
      roll: {
        chords: ['D2+F3+A3+C4+E4', 'G2+F3+A3+B3+E4', 'C3+E3+G3+B3+D4'],
        names: ['Dm9', 'G13', 'Cmaj9'],
        caption: 'Rootless voicings over a bass. Dm9 is F, A, C, E. G13 is F, A, B, E. Cmaj9 is E, G, B, D. The bass plays the roots.',
      },
    },
    {
      p: 'Look at what moves. From Dm9 to G13, only one note changes: C falls to B. From G13 to Cmaj9, every note falls one step: F to E, A to G, B stays, E to D. The chords are dense, but the hands hardly move. The [voicing section](extended-chords#voicing) gives more of these shapes, and the [names section](extended-chords#names) explains how to read them.',
    },
    { h: 'Why it sounds rich' },
    {
      p: 'Three things make these voicings sound expensive, and none of them is volume.',
    },
    {
      list: [
        '*More of the scale at once.* A triad uses three of the seven notes in the key. Dm9 uses five. The chord is closer to the whole key sounding together, so it sounds full but not wrong.',
        '*A close step inside.* In G13, the A and the B are a whole step apart. A close step in the middle of a chord makes it shimmer. Played low, it would be mud. Played in the middle of the keyboard, it glows.',
        '*Smooth motion.* Each note moves to the nearest note of the next chord. The ear hears the progression as one sound that changes shape, not as blocks that start and stop.',
      ],
    },
    {
      aside: 'Rich voicings need space below them. Keep the bass on the root and alone in the low register, and start the upper voicing around the F below middle C or higher. If the chords sound cloudy, move the voicing up, not the bass down.',
      label: 'Listen for',
    },
    { h: 'One melody note, many chords' },
    {
      p: 'Once you hear chords as colors around a melody, you can change the chords under a melody that stays the same. This is *reharmonization*. Take one note, E, and hold it. Under it, play chords that contain E. Each one makes the E mean something different.',
    },
    {
      roll: {
        chords: ['C3+G3+B3+E4', 'A2+G3+C4+E4', 'F2+A3+C4+E4', 'D3+F#3+C4+E4'],
        names: ['Cmaj7', 'Am7', 'Fmaj7', 'D9'],
        mark: ['E'],
        caption: 'E on top of four chords. It is the 3rd of Cmaj7, the 5th of Am7, the 7th of Fmaj7 and the 9th of D9.',
      },
    },
    {
      p: 'Over Cmaj7, E is the 3rd, and it sounds settled. Over Am7, it is the 5th, plain and open. Over Fmaj7, it is the 7th, and it aches a little. Over D9, it is the 9th, bright and lifted. The melody didn’t move. The [one note section](reharmonization#one-note) of the reharmonization chapter shows how to find every chord that fits under a note.',
    },
    {
      p: 'This is how jazz players make an old song sound new. They keep the melody and choose new chords under it, often with the melody as a 9th or a 13th, because those are the brightest colors. The [tritone substitution](reharmonization#tritone-sub), which the [V essay](essays/v-goes-home) explains, is one more of these choices.',
    },
    {
      try: [
        'Play Dm, G, C as triads. Then play only F and C, F and B, E and B. Sing the two lines.',
        'Add a bass note under each guide tone pair: D, G, C. That is already a jazz ii–V–I.',
        'Play the rootless voicings from the roll: F A C E, F A B E, E G B D. Move only the notes that have to move.',
        'Hold E on top. Play Cmaj7, Am7, Fmaj7 and D9 under it. Which one sounds like the end of a song?',
      ],
    },
    { h: 'What to take with you' },
    {
      p: 'Jazz chords sound expensive because they put more of the scale into each chord and still move smoothly. The 3rd and the 7th carry the progression, and they move by half steps. The root goes to the bass. The 9th and the 13th take the free places, voiced in the middle of the keyboard, where close notes glow instead of blur.',
    },
    {
      p: 'So when a progression sounds plain, don’t change where it goes. Find its guide tones, give the root to the bass, and fill the space with 9ths and 13ths. Then try a new chord under a melody note you thought you knew.',
    },
  ],
}
