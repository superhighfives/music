import type { Essay } from '~/theory/content/lesson'

export const melodiesThatStick: Essay = {
  id: 'melodies-that-stick',
  title: 'Why some melodies stick',
  dek: 'Some tunes stay in your head for days, and some are gone before they end. The ones that stick balance what you expect with one thing you don’t.',
  minutes: 10,
  chapters: ['melody', 'intervals', 'steps', 'major-scale', 'cadences'],
  body: [
    {
      p: 'Play C, then jump up to the A above it, then walk down: G, F, E, D, E, C. Sing it back. Now play it again with the jump taken out: C, D, E, F, E, D, E, C. The second tune is easy to sing, and it is gone a minute later. The first one has a moment in it, the leap, and the leap is what you remember.',
    },
    {
      roll: {
        chords: ['C4', 'A4', 'G4', 'F4', 'E4', 'D4', 'E4', 'C4', '-', 'C4', 'D4', 'E4', 'F4', 'E4', 'D4', 'E4', 'C4'],
        beats: 1,
        caption: 'A tune with a leap of a 6th, C up to A, then the same tune with only steps. Most of both tunes is steps. Only the first has a moment.',
      },
    },
    {
      p: 'A melody that sticks is not an accident, and it is not only talent. It is a balance. The ear wants a pattern it can follow, and it wants a reason to keep listening. Too much pattern is boring. Too much surprise is hard to follow. To see how good tunes hold that balance, look at four things: steps and leaps, shape, repetition and endings.',
    },
    { h: 'Mostly steps' },
    {
      p: 'Most of the notes in most melodies are *steps*: the next note up or down the scale, a [half step or a whole step](steps#whole-step) away. Steps are easy to sing, because the voice moves a small distance. They are easy to follow, because the ear expects the next note to be near the last one.',
    },
    {
      p: 'A *leap* is any move bigger than a step: a 3rd, a 4th, a 6th, an octave. Leaps are harder to sing and harder to predict. That is what makes them useful. A melody made only of steps can sound like a scale exercise. A melody made only of leaps can sound like a puzzle. The tunes people remember are mostly steps, with a few leaps where the words or the feeling need them. The [steps and leaps section](melody#steps-leaps) has more examples.',
    },
    {
      aside: 'Listen to the first two notes of “Somewhere Over the Rainbow”: an octave leap, on “Some-where.” Then the melody steps down. The opening of “My Bonnie Lies Over the Ocean” is a 6th up, then steps. Big leaps at the start of a tune are a hook, because they are the first thing you hear and the hardest thing to forget.',
      label: 'Listen for',
    },
    { h: 'A leap, then a step back' },
    {
      p: 'Look again at the first tune. After the leap up to A, the melody doesn’t keep climbing. It turns round and steps down: G, F, E. This is one of the oldest habits in melody. After a big leap, move the other way, by step.',
    },
    {
      p: 'Why? A leap leaves a gap, the notes it skipped. The ear notices the gap, and stepping back fills it in. It also keeps the voice in a comfortable range. A melody that leaps up and keeps going up runs out of voice. A melody that leaps and steps back sounds like it went somewhere and came home. To measure the size of a leap, see the [intervals chapter](intervals#number). The bigger the interval, the stronger the need to step back.',
    },
    { h: 'A shape with one high point' },
    {
      p: 'Draw a melody as a line, from note to note, and it has a *contour*: a shape. Many good melodies have a simple one. An arch, up to a high point and back down. A slope, falling from a high start. A wave, up and down around one note.',
    },
    {
      p: 'One detail matters a lot: the highest note often comes only once, near the middle or the end of the phrase. It is the climax. If the melody hits the top note again and again, the top stops being special. If it saves the top note for one moment, that moment becomes the line people sing loudest. The [contour section](melody#contour) shows the common shapes.',
    },
    {
      roll: {
        chords: ['C4', 'D4', 'E4', 'G4', 'E4', 'A4', 'G4', 'C5', 'A4', 'G4', 'E4', 'D4', 'C4'],
        beats: 1,
        caption: 'An arch. The melody climbs, steps back, climbs again and reaches C, its highest note, only once. Then it steps down home.',
      },
    },
    { h: 'Notes that belong, and notes that pass' },
    {
      p: 'A melody sits on top of chords. On the strong beats, good melodies usually land on a note of the chord: the root, the 3rd or the 5th. Between strong beats, they can use other notes from the scale to get from one chord tone to the next. These are *passing notes*.',
    },
    {
      roll: {
        chords: ['C4', 'D4', 'E4', 'F4', 'G4', 'F4', 'E4', 'D4', 'C4'],
        mark: ['D', 'F'],
        drone: 'C3',
        beats: 1,
        caption: 'A melody over a C drone. C, E and G are in the chord. The marked D and F are passing notes between them, on the weak beats.',
      },
    },
    {
      p: 'This gives the melody a firm footing and freedom at the same time. The chord tones lock it to the harmony, so it sounds like it belongs to the song. The passing notes give it motion, so it sounds like a line and not a list of chord tones. The [chord tones section](melody#chord-tones) explains how to check a melody against its chords. The [major scale](major-scale#degrees) gives the passing notes their names.',
    },
    { h: 'Repeat, repeat, change' },
    {
      p: 'The strongest tool for a memorable melody is the *motif*: a short idea, three to six notes, that comes back. The ear finds patterns quickly. Play a motif once and it is a fragment. Play it twice and it is a pattern. Play it a third time with one change, and the change is the hook.',
    },
    {
      roll: {
        chords: ['E4', 'E4', 'G4', '-', 'E4', 'E4', 'G4', '-', 'E4', 'E4', 'A4', 'G4'],
        beats: 1,
        caption: 'A three-note motif, played twice, then a third time with the top note raised to A before it falls back to G.',
      },
    },
    {
      p: 'This pattern, repeat, repeat, change, is everywhere: in nursery rhymes, in Beethoven’s Fifth, in pop choruses. The repeats teach the ear what to expect, so it is ready. The change breaks the pattern at the exact moment the ear is paying the most attention. The [motif section](melody#motif) shows how to develop a motif: move it up, turn it upside down, stretch it out.',
    },
    { h: 'A question and an answer' },
    {
      p: 'Melodies come in *phrases*, usually two or four bars, like the lines of a lyric. Phrases often go in pairs. The first ends on a note that isn’t home, often the 5th of the scale, and it sounds like a question. The second answers it by ending on the root.',
    },
    {
      roll: {
        chords: ['E4', 'D4', 'E4', 'F4', 'G4', '-', 'G4', 'F4', 'E4', 'D4', 'C4', '-'],
        beats: 1,
        caption: 'A question that ends on G, the 5th, and an answer that ends on C, home. The answer uses the same rhythm as the question.',
      },
    },
    {
      p: 'An ending on the 5th works like a [half cadence](cadences#half): a comma. An ending on the root works like a full stop. The pair gives the listener a small story, tension and release, in a few seconds. The [phrases section](melody#phrases) has more ways to pair them.',
    },
    {
      try: [
        'Sing the two tunes from the first roll. Wait a minute, and try to sing each one again. Which one is still there?',
        'Write a four-bar melody using only steps. Then change one note into a leap, and step back after it.',
        'Write a three-note motif. Play it twice. Change one note the third time.',
        'Write a question phrase that ends on G. Then write the answer, with the same rhythm, ending on C.',
      ],
    },
    { h: 'What to take with you' },
    {
      p: 'Melodies stick when they balance the expected and the unexpected. Steps, chord tones and repeats give the ear a path to follow. One leap, one high point or one change in a pattern gives it something to remember. A question phrase and an answer give it a reason to wait for the end.',
    },
    {
      p: 'None of this needs a gift. Write mostly steps. Save your leap and your highest note for one moment. Repeat your idea before you change it. End the first phrase away from home and the second at home. Then sing it a day later and see what is left.',
    },
  ],
}
