import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the melody chapter's cards, by card id. */
export const melody: Lessons = {
  contour: [
    { h: 'Where the peak goes' },
    {
      p: 'A phrase with one high point has a goal, and the ear follows it there. Where you put the peak matters. Most phrases climb for a while and reach it somewhere past the middle, often about two-thirds of the way through, then come down to rest. Peak too early and the rest of the phrase sounds like an afterthought. Peak on the very last note and the phrase sounds unresolved, which can be exactly what you want at the end of a pre-chorus.',
    },
    {
      roll: {
        chords: ['C4', 'E4', 'D4', 'F4', 'E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4'],
        beats: [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 4],
        mark: ['A'],
        caption: 'A phrase in C that climbs in little waves to one peak, A, about two-thirds of the way in, then falls home.',
      },
    },
    {
      p: 'Notice that the line doesn’t climb in a straight ramp. It goes up, dips back a step, and goes up again. Small dips on the way up make the climb feel like effort, and the peak feel earned.',
    },
    { h: 'Contour across a whole song' },
    {
      p: 'The same idea works at the size of a song. A verse that sits in the lower middle of the singer’s range leaves room for the chorus to go higher. Many songs keep their single highest note back for the last chorus, or for the bridge just before it.',
    },
    {
      roll: {
        chords: ['E4', 'E4', 'D4', 'C4', 'D4', 'E4', 'D4', '-', 'G4', 'C5', 'C5', 'D5', 'E5', 'D5', 'C5'],
        beats: [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 2, 1, 3],
        caption: 'A verse line that circles between C and E, then a chorus line that starts on G and reaches up to E an octave higher.',
      },
    },
    {
      p: 'This is also a production decision. A higher vocal cuts through a fuller mix, so the arrangement and the melody tend to rise together into the chorus.',
    },
    {
      try: [
        'Sing or play a melody you know and draw its shape on paper as a line. Mark its highest note.',
        'Write a four-bar phrase in C with one peak in bar 3. Then move the peak to bar 1 and compare.',
        'Take a verse melody you’ve written and move the chorus up a 3rd or a 4th. Does it lift?',
      ],
    },
  ],

  leaps: [
    { h: 'Why the gap wants filling' },
    {
      p: 'Steps are the default because they’re easy to sing and easy to follow: each note is a neighbor of the last. A leap breaks the pattern, so it grabs attention. It also leaves a stretch of notes skipped over, and the ear expects the melody to go back and visit them. That’s why a step back in the opposite direction sounds so right after a big jump.',
    },
    {
      roll: {
        chords: ['C4', 'C5', 'B4', 'G4', 'A4', 'B4', 'C5'],
        names: ['Some', 'where', 'o', 'ver', 'the', 'rain', 'bow'],
        beats: [2, 2, 1, 0.5, 0.5, 1, 1],
        mark: ['C'],
        caption: 'The opening of “Over the Rainbow”, moved to C. An octave leap up, then the line drops back down into the gap before climbing to the top again.',
      },
    },
    { h: 'Big leaps, small leaps' },
    {
      list: [
        '*3rds* barely count as leaps. They sound almost as smooth as steps.',
        '*4ths and 5ths* sound open and strong, like a call or a fanfare.',
        '*6ths and octaves* sound emotional and are best saved for an important word.',
      ],
    },
    {
      p: 'Several leaps in the same direction can work if they spell out a chord, like C E G C. The ear hears that as one harmony, an arpeggio, rather than as a string of jumps. Random leaps that don’t outline anything make a line sound like an instrument exercise.',
    },
    {
      roll: {
        chords: ['C4', 'A4', 'F5', '-', 'C4', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4'],
        beats: [1, 2, 3, 1, 1, 2, 1, 1, 1, 1, 2],
        caption: 'Left: two big leaps up in a row, and the line is stranded at the top. Right: one leap to A, then steps back down to fill the gap.',
      },
    },
    {
      p: 'Place a leap where the lyric needs weight. Leap onto the word that carries the feeling, and let the steps carry the rest.',
    },
    {
      try: [
        'Play C up to A, then step down G F E D C. Then play C up to A and keep climbing. Which feels balanced?',
        'Sing the first two notes of “Over the Rainbow” and listen for the pull to come back down.',
        'Write a phrase that is all steps except for one leap of a 6th, placed on the most important beat.',
      ],
    },
  ],

  'chord-tones': [
    { h: 'Why the strong beats' },
    {
      p: 'The ear checks the melody against the harmony on the strong beats, the way you notice where someone’s foot lands. A chord tone there sounds settled and correct. Between the strong beats, the ear is more forgiving, so other notes can pass through as long as they step smoothly into the next chord tone.',
    },
    {
      roll: {
        chords: ['C3+G3+E4', 'F4', 'C3+G3+G4', 'E4', 'G2+D3+D4', 'E4', 'G2+D3+D4', 'B3', 'C3+G3+C4'],
        names: ['E', 'pass', 'G', 'E', 'D', 'nbr', 'D', 'B', 'C'],
        beats: [1, 1, 1, 1, 1, 1, 1, 1, 4],
        caption: 'A bar of C, a bar of G, then C. Chord tones on beats 1 and 3, a passing tone and a neighbor between. When the chord changes to G, the melody moves to its nearest note, D.',
      },
    },
    {
      p: 'Look at the change from C to G. The melody was on E, and instead of leaping it moves one step to D, the nearest note of the new chord. Melodies that move to the closest chord tone sound like they belong to the chords, not like a separate line laid on top.',
    },
    { h: 'Breaking the rule on purpose' },
    {
      p: 'Put a non-chord tone *on* the strong beat and let it step into a chord tone afterward, and you get an *appoggiatura*: a little ache that resolves. It’s one of the most expressive moves in melody writing, and ballads use it constantly. The clash is the point, so it needs to resolve by step, usually down.',
    },
    {
      roll: {
        chords: ['C3+G3+F4', 'E4', 'C3+G3+D4', 'C4'],
        names: ['F', 'E', 'D', 'C'],
        beats: 2,
        mark: ['F', 'D'],
        caption: 'Over C, F and D land on the beat and clash with the chord, then each steps down into a chord tone. Two small sighs.',
      },
    },
    {
      try: [
        'Loop C to G, one bar each. Improvise with only chord tones on beats 1 and 3, and anything stepwise in between.',
        'Each time the chord changes, move to the nearest note of the new chord.',
        'Now put an F on beat 1 of the C bar and resolve it to E. Feel the difference between a passing clash and a held one.',
      ],
    },
  ],

  motif: [
    { h: 'Repeat, then vary' },
    {
      p: 'A motif is memorable because you hear it more than once. But exact repetition gets dull fast, so melodies repeat an idea and then change something. The simplest pattern is *say it, say it again, change it*. “Happy Birthday” does it in its first two lines: the same short idea twice, with only the ending moved.',
    },
    {
      roll: {
        chords: ['G4', 'G4', 'A4', 'G4', 'C5', 'B4', 'G4', 'G4', 'A4', 'G4', 'D5', 'C5'],
        names: ['Hap', 'py', 'birth', 'day', 'to', 'you', 'Hap', 'py', 'birth', 'day', 'to', 'you'],
        beats: [0.75, 0.25, 1, 1, 1, 2, 0.75, 0.25, 1, 1, 1, 2],
        mark: ['B', 'D'],
        caption: '“Happy Birthday” in C. The motif plays twice. The first time it ends on B, open. The second time it reaches one step higher, to D, and lands on C.',
      },
    },
    { h: 'Ways to change a motif' },
    {
      list: [
        '*Sequence*: the same shape, starting on a different note.',
        '*New ending*: keep the start, change the last note or two.',
        '*Same rhythm, new pitches*: the rhythm alone is often enough to recognize it.',
        '*Fragment*: repeat just the first few notes, faster, to build energy.',
      ],
    },
    {
      roll: {
        chords: ['E4', 'F4', 'G4', 'C4', 'D4', 'E4', 'F4', 'B3', 'E4', 'F4', 'G4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
        names: ['idea', '', '', '', 'seq', '', '', '', 'frag', '', '', 'frag', '', '', 'end', '', ''],
        beats: [0.5, 0.5, 1, 2, 0.5, 0.5, 1, 2, 0.5, 0.5, 1, 0.5, 0.5, 1, 0.5, 0.5, 3],
        caption: 'Four bars from one idea: the idea, the same shape a step lower, its first three notes twice, then a run up to high C.',
      },
    },
    {
      p: 'In production, a motif is often a riff or a synth hook rather than a sung line. The same rules hold. Loop it, and change the last note every fourth bar, and a loop starts to sound like a phrase.',
    },
    {
      try: [
        'Make up a motif of three or four notes with a clear rhythm.',
        'Play it twice, then a third time starting one step higher.',
        'Keep its rhythm but change every pitch. Can you still hear that it’s the same idea?',
      ],
    },
  ],

  'question-answer': [
    { h: 'Phrases end like cadences' },
    {
      p: 'The end of a phrase works like the end of a chord progression. Stop on V, or on a note of V like the 2nd or the 5th, and it sounds like a comma: the music has paused, not finished. Stop on I, on the tonic note, and it sounds like a full stop. A question and answer pairs one of each.',
    },
    {
      roll: {
        chords: ['C4', 'C4', 'G4', 'G4', 'A4', 'A4', 'G4', 'F4', 'F4', 'E4', 'E4', 'D4', 'D4', 'C4'],
        names: ['C', '', '', '', 'F', '', 'C', 'F', '', 'C', '', 'G', '', 'C'],
        beats: [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2],
        mark: ['G'],
        caption: '“Twinkle, Twinkle, Little Star”. The first phrase stops on G, the 5th, still in the air. The second walks down and lands on C.',
      },
    },
    { h: 'The answer starts like the question' },
    {
      p: 'The strongest pairs begin the same way. Because the answer opens like the question, the ear knows it’s hearing a reply, and the different ending is what it notices. Here the first phrase ends on D over G, the second on C over C:',
    },
    {
      roll: {
        chords: ['E4', 'G4', 'A4', 'G4', 'F4', 'E4', 'D4', 'E4', 'G4', 'A4', 'G4', 'F4', 'D4', 'C4'],
        names: ['C', '', 'F', '', 'G', '', '', 'C', '', 'F', '', 'G', '', 'C'],
        beats: [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2],
        caption: 'Question: two bars ending on D over G. Answer: the same opening, ending on C. Chord names sit under the beats where the chord changes.',
      },
    },
    {
      p: 'The idea goes beyond one melody. In blues and gospel, a singer’s line is answered by the band or a choir. In pop production, a vocal phrase is often answered by a guitar lick or a synth fill in the gap that follows. Leaving that gap is part of writing the question.',
    },
    {
      try: [
        'Sing “Twinkle, Twinkle” and stop after “little star”. Feel how it hangs.',
        'Over C F G G, write a two-bar phrase that ends on D. Then repeat its start over C F G C and end on C.',
        'Loop a vocal or melody phrase and fill each gap after it with a short answer on another instrument.',
      ],
    },
  ],
}
