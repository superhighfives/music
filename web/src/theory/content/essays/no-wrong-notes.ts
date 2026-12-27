import type { Essay } from '~/theory/content/lesson'

export const noWrongNotes: Essay = {
  id: 'no-wrong-notes',
  title: 'Why the pentatonic scale can’t sound wrong',
  dek: 'Play only the black keys, in any order, and nothing clashes. That isn’t magic. The pentatonic scale leaves out the two notes that cause the most friction.',
  minutes: 10,
  chapters: ['pentatonic', 'major-scale', 'steps', 'intervals', 'keyboard'],
  body: [
    {
      p: 'Hold down a low F♯ with your left hand. With your right hand, play only the black keys, in any order, at any speed. Play two or three at once. Play a fast run, or jump around at random. It will sound like music: a folk tune, a film score, a bit of a blues solo. Try to make it sound wrong. You can’t.',
    },
    {
      keys: {
        notes: ['F#3', 'G#3', 'A#3', 'C#4', 'D#4', 'F#4'],
        labels: ['1', '2', '3', '5', '6', '1'],
        caption: 'The five black keys, starting on F♯. They make the F♯ major pentatonic scale: degrees 1, 2, 3, 5 and 6.',
      },
    },
    {
      p: 'The black keys make a *pentatonic scale*, a scale of five notes. Every one of the five fits with every other one. To see why, we need to look at what the pentatonic scale leaves out, and why those notes are the ones that cause trouble.',
    },
    { h: 'Five notes, not seven' },
    {
      p: 'Look at the [keyboard](keyboard#pattern). The black keys come in groups of two and three. Five black keys in each octave, seven white keys. The white keys from C to C make the C major scale, seven notes. The black keys make a scale of five.',
    },
    {
      p: 'You can make the same scale on the white keys. Take the C major scale, C D E F G A B, and remove two notes: F and B, the 4th and the 7th. What is left is C, D, E, G, A. That is the *C major pentatonic*, the same pattern as the black keys, starting on C. The [major pentatonic section](pentatonic#major) shows it in every key.',
    },
    {
      keys: {
        notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4'],
        mark: ['F', 'B'],
        caption: 'The C major scale. The marked F and B are the 4th and the 7th, the two notes the pentatonic scale leaves out.',
      },
    },
    { h: 'The two notes that rub' },
    {
      p: 'Why those two? The major scale has a pattern of whole steps and half steps: whole, whole, half, whole, whole, whole, half. The [major scale pattern](major-scale#pattern) puts the two *half steps* between E and F, and between B and C. A half step is the smallest distance on the keyboard, and two notes a half step apart rub against each other when they sound together.',
    },
    {
      p: 'Take out F and B, and both half steps are gone. The closest any two notes of the pentatonic scale can be is a whole step. Every gap in the scale is a whole step or a minor 3rd. The scale has no notes that are a [half step](steps#half-step) from their neighbors.',
    },
    {
      list: [
        '*No half steps.* No two notes in the scale make the sharp rub of a minor 2nd.',
        '*No tritone.* F and B are also the two notes that make a tritone, the most tense interval in the major scale. Without them, it is gone too.',
        '*Only mild intervals.* Any two pentatonic notes make a 2nd, a 3rd, a 4th, a 5th, a 6th or a minor 7th. All of them are consonant or only mildly dissonant.',
      ],
    },
    {
      p: 'This is the whole secret. The scale can’t sound wrong because it has no notes that clash with each other. Play them all at once, and you get a soft, open cluster, not a crunch. The [intervals chapter](intervals#quality) explains which intervals sound stable and why.',
    },
    { h: 'It fits over many chords' },
    {
      p: 'The pentatonic scale also fits over more chords than the major scale does. In C major, the F is a problem note over a C chord: it is a half step above E, the chord’s 3rd, and it sounds like it needs to move. The B is a half step below C, the root. Leave them out, and no note of the scale is a half step from any note of a C chord or an Am chord. Over G and F, one note each makes a color, not a clash: C over G sounds like a sus4, and E over F sounds like a major 7th.',
    },
    {
      roll: {
        chords: ['C4', 'D4', 'E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'E4', 'G4', 'A4', 'C5'],
        drone: 'C3',
        beats: 1,
        caption: 'A melody in C major pentatonic over a held C. Any order works, because no note rubs against the drone or against the notes around it.',
      },
    },
    {
      p: 'This is why the pentatonic scale is everywhere. Many folk traditions around the world, from Scotland to West Africa to East Asia, use it as their main scale. “Amazing Grace” is almost all pentatonic. Guitar players learn it first, because they can solo over a whole song in one shape and not hit a bad note.',
    },
    { h: 'The same notes in minor' },
    {
      p: 'Start the C major pentatonic on A instead of C, and you have A, C, D, E, G. These are the same five notes, with A as home. This is the *A minor pentatonic*, the scale of rock and blues guitar. Major and minor pentatonic share notes the same way that [C major and A minor](pentatonic#minor) share the white keys.',
    },
    {
      p: 'Add one note to the minor pentatonic, E♭ between D and E, and you get the [blues scale](pentatonic#blues). That note brings back a half step on each side, D to E♭ and E♭ to E. It is the friction the pentatonic scale took out, put back on purpose. That is what makes the blues sound bent and expressive.',
    },
    {
      aside: 'Live 12 can fit a MIDI clip to a scale. Choose a major pentatonic scale for the clip, and the MIDI editor can highlight only those five notes in each octave. Draw or play notes in those rows only, and every note will fit.',
      label: 'In Live',
    },
    { h: 'What the scale gives up' },
    {
      p: 'The half steps that the pentatonic scale leaves out aren’t only problems. They do a job. B, the 7th, is the *leading tone*: it is a half step below C, and it pulls up to C. F, the 4th, is a half step above E, and it pulls down to E. Those pulls are what make a melody want to go home, and what make the end of a phrase sound finished.',
    },
    {
      roll: {
        chords: ['E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'C4', '-', 'E4', 'G4', 'A4', 'G4', 'D4', 'B3', 'C4'],
        mark: ['B'],
        beats: 1,
        caption: 'The same pentatonic phrase twice. The second time, B comes just before the last C. The half step pulls the melody home, and the ending sounds stronger.',
      },
    },
    {
      p: 'Without them, the pentatonic scale floats. It is relaxed, open and a little vague. That is perfect for a melody that wants to sound simple, old or calm. When you want a stronger pull to home, add the 4th or the 7th back, for one note, at the point where you want tension.',
    },
    {
      try: [
        'Hold a low F♯. Play the black keys at random for a minute. Then add one white key, F or C, and listen for the first rub.',
        'Play C, D, E, G, A on the white keys. Check that it is the same pattern as the black keys.',
        'Play A, C, D, E, G over a held A. Then add E♭ between D and E. Listen for the blues.',
        'Write a short pentatonic tune that ends on C. Then put B just before the last C.',
      ],
    },
    { h: 'What to take with you' },
    {
      p: 'The pentatonic scale is the major scale without its 4th and 7th. Those are the two notes that make half steps and the tritone, so taking them out removes almost all of the friction. Every note fits with every other one, and with the main chords of the key. That is why you can’t play a wrong note.',
    },
    {
      p: 'It is also the scale’s limit. The notes it leaves out are the ones that pull a melody home. Use the pentatonic scale when you want a line that is safe, open and easy to sing. Add the missing notes back when you want the line to lean, ache or land.',
    },
  ],
}
