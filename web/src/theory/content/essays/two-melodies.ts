import type { Essay } from '~/theory/content/lesson'

export const twoMelodies: Essay = {
  id: 'two-melodies',
  title: 'How two melodies fit together',
  dek: 'Two lines played at once can sound like one thick line or like two people talking. The difference is not the notes. It is which way each line moves.',
  minutes: 11,
  chapters: ['counterpoint', 'intervals', 'melody', 'inversions'],
  body: [
    {
      p: 'Play a short tune: E, D, C, D, E. Then play it again with a second line under it, a 5th lower all the way: A, G, F, G, A. It sounds full, but it sounds like one line, played by one thick instrument. Now play the tune a third time, with a different line under it: C, F, A, G, C. When the tune goes down, this line goes up. Suddenly you hear two melodies, two people singing together.',
    },
    {
      roll: {
        chords: ['A3+E4', 'G3+D4', 'F3+C4', 'G3+D4', 'A3+E4', '-', 'C3+E4', 'F3+D4', 'A3+C4', 'G3+D4', 'C3+E4'],
        beats: 1,
        caption: 'The same top line twice. First with a line a 5th below it all the way, then with a line that moves the other way. The second pair sounds like two melodies.',
      },
    },
    {
      p: 'Writing two or more lines that sound good together and still sound like separate lines is called *counterpoint*. It is the oldest craft in Western harmony, and Bach is its most famous master. But it isn’t only for fugues. Every time a bass line moves under a vocal, or a synth line answers a guitar, it is counterpoint. The [counterpoint chapter](counterpoint#what) goes into its history. This essay is about the two ideas that do most of the work: motion and consonance.',
    },
    { h: 'Four ways two lines can move' },
    {
      p: 'When two lines move from one note to the next, they can move in four ways. The [motion section](counterpoint#motion) shows each one:',
    },
    {
      list: [
        '*Parallel.* Both lines move in the same direction by the same interval. A 5th stays a 5th.',
        '*Similar.* Both lines move in the same direction, but by different distances.',
        '*Contrary.* One line goes up and the other goes down.',
        '*Oblique.* One line moves and the other stays on one note.',
      ],
    },
    {
      p: 'The more two lines move together, the more they sound like one line. The more they move apart, the more they sound like two. Contrary motion is the strongest way to make two lines independent, because the ear can follow each one in its own direction. Oblique motion is next: a held note against a moving one is easy to hear as two parts.',
    },
    {
      roll: {
        chords: ['C3+E4', 'C3+F4', 'C3+G4', 'C3+A4', 'C3+G4'],
        mark: ['C'],
        beats: 1,
        caption: 'Oblique motion. The low C holds, and the top line climbs and turns. You hear a melody over a pedal, two parts, not one.',
      },
    },
    { h: 'Why parallel 5ths fuse' },
    {
      p: 'Go back to the first pair: a tune with a line a 5th below it all the way. The 5th, like the octave, is a *perfect* interval. Its two notes blend so well that the ear hears them almost as one sound. This is because a 5th and an octave are already in the overtones of a single note. When the lines move in parallel 5ths or octaves, the ear hears one line with a rich sound, not two lines.',
    },
    {
      p: 'That is why the old rules of counterpoint say: no parallel 5ths and no parallel octaves. It isn’t that they sound bad. It is that they make two parts collapse into one, and the point of counterpoint is to keep the parts separate. The [classic rules](inversions#rules) in the inversions chapter apply the same idea to chords.',
    },
    {
      aside: 'Rock guitar does the opposite on purpose. A power chord is a root and a 5th, and a riff of power chords moves in parallel 5ths all the time. The goal there is one huge, fused line, not two independent ones. The rule depends on what you want.',
      label: 'Listen for',
    },
    { h: 'Consonance keeps it together' },
    {
      p: 'If the lines move apart, what keeps them sounding like they belong together? The intervals between them. Counterpoint sorts intervals into three groups. The [consonance section](counterpoint#consonance) explains each one:',
    },
    {
      list: [
        '*Perfect consonances*: the unison, the 5th and the octave. Very stable, very blended. Good for the start and the end.',
        '*Imperfect consonances*: 3rds and 6ths. Stable, but each note keeps its own color. Good for the middle, where the lines need to be heard.',
        '*Dissonances*: 2nds, 7ths, the tritone, and a 4th above the lowest note. They create tension and need to move to a consonance.',
      ],
    },
    {
      p: 'So the recipe is: start and end on a perfect consonance, use mostly 3rds and 6ths in the middle, and move in contrary motion as much as you can. Look at the second line from the opening roll. The intervals between the two lines are a 10th (a 3rd plus an octave), a 6th, a 3rd, a 5th and a 10th. Every one is consonant, and only one is perfect.',
    },
    {
      p: 'To count those intervals, use the [intervals chapter](intervals#number): count the letter names from the low note to the high note, including both. A 10th is a 3rd an octave higher, and it sounds like a 3rd.',
    },
    { h: 'Parallel 3rds: sweet, but one idea' },
    {
      p: 'Parallel 3rds and 6ths are allowed, and they sound lovely. Play the tune with a line a 3rd below it all the way.',
    },
    {
      roll: {
        chords: ['C4+E4', 'B3+D4', 'A3+C4', 'B3+D4', 'C4+E4'],
        beats: 1,
        caption: 'The tune with a line a 3rd below it all the way. It sounds like a harmony vocal: sweet, and still one idea.',
      },
    },
    {
      p: 'This is the sound of a harmony vocal, and of many duets. Each note keeps a little of its own color, so it doesn’t fuse like a 5th. But the lower line has no shape of its own: it copies the top line exactly. It is harmony, not counterpoint. A few bars of parallel 3rds are beautiful. A whole song of them sounds like one voice with an echo.',
    },
    { h: 'Tension on purpose: the suspension' },
    {
      p: 'Counterpoint doesn’t avoid dissonance. It controls it. The most famous tool is the *suspension*. One line holds a note while the other line moves under it, so the held note becomes a dissonance. Then the held note steps down to a consonance.',
    },
    {
      roll: {
        chords: ['A3+C4', 'G3+C4', 'G3+B3', 'C3+C4'],
        names: ['3rd', '4th', '3rd', 'octave'],
        mark: ['C'],
        caption: 'A 4–3 suspension. The C holds while the bass moves from A to G, so it becomes a 4th above the bass. Then it falls to B, a 3rd. Then both lines go home.',
      },
    },
    {
      p: 'Every suspension has three steps: the *preparation* (the note is consonant), the *suspension* (the other line moves and the note becomes dissonant) and the *resolution* (the note steps down to a consonance). It is a small story of tension and release, and you hear it in hymns, in film scores and in every sus4 chord that resolves. The [suspension section](counterpoint#suspension) has more examples.',
    },
    { h: 'Counterpoint in a modern track' },
    {
      p: 'You don’t need to write a fugue to use this. In most songs, the two most important lines are the top and the bottom: the vocal and the bass. Treat them as a pair. When the vocal climbs, let the bass fall. When the vocal holds a long note, let the bass move. When the vocal moves fast, let the bass hold. Check the intervals between them on the strong beats, and avoid long runs of parallel octaves.',
    },
    {
      aside: 'Put the bass and the lead in one MIDI clip for a moment, so you can see both lines in the piano roll. Look at the shape of each. Where both lines go up together, try moving a few bass notes so that the bass goes down instead. Then move them back to their tracks.',
      label: 'In Live',
    },
    {
      try: [
        'Play E, D, C, D, E with A, G, F, G, A under it. Then with C, F, A, G, C. Which pair sounds like two people?',
        'Hold a low C. Play a melody over it that moves by step. Listen for two parts.',
        'Play the tune with a line a 3rd below. Then change two notes of the lower line so that it moves the other way.',
        'Play A and C, then move the A down to G while you hold C. Let the C fall to B. Listen to the tension and release.',
      ],
    },
    { h: 'What to take with you' },
    {
      p: 'Two melodies fit together when they agree on harmony and disagree on direction. Contrary and oblique motion keep the lines separate. 3rds and 6ths keep them related. Perfect 5ths and octaves blend so well that, in parallel, they turn two lines into one. A dissonance is fine when it is prepared and resolves by step.',
    },
    {
      p: 'The old rules are not about good taste. They exist so that each line stays heard. That is as useful for a bass line under a vocal today as it was for Bach. When two parts sound muddled, don’t add more notes. Change the direction of one of them.',
    },
  ],
}
