import type { Essay } from '~/theory/content/lesson'

export const borrowedChordsEssay: Essay = {
  id: 'borrowed-chords',
  title: 'The bittersweet trick: borrowing from minor',
  dek: 'Some of the most moving moments in pop come from one chord that doesn’t belong to the key. It is borrowed from the minor key on the same home note, and it brings a little shadow with it.',
  minutes: 10,
  chapters: ['borrowed-chords', 'minor-scales', 'chords-in-a-key', 'reharmonization'],
  body: [
    {
      p: 'Play C, then F, then *F minor*, then C. On the third chord something catches in the throat. The song was plainly happy, and for one bar it remembers something. Then it’s home again, but home sounds different now. That chord, F minor in the key of C major, doesn’t belong to the key. It’s *borrowed*.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+F4+A4', 'C4+F4+Ab4', 'C4+E4+G4'],
        names: ['I · C', 'IV · F', 'iv · Fm', 'I · C'],
        mark: ['Ab'],
        caption: 'C, F, Fm, C. The A♭ in F minor falls a half step to G as the music returns home.',
      },
    },
    {
      p: 'You’ve heard this move in Beatles songs, in Radiohead’s “Creep”, and at the end of countless ballads. This essay explains where borrowed chords come from, why they hit so hard, and which ones to use for which feeling.',
    },
    { h: 'Two keys, one home' },
    {
      p: 'C major and C minor share their home note, C. They’re called [parallel keys](minor-scales#parallel). Their scales differ in three places: C minor lowers the 3rd (E♭), the 6th (A♭) and the 7th (B♭).',
    },
    {
      keys: {
        notes: ['C4', 'D4', 'Eb4', 'F4', 'G4', 'Ab4', 'Bb4', 'C5'],
        labels: ['1', '2', '♭3', '4', '5', '♭6', '♭7', '1'],
        mark: ['Eb', 'Ab', 'Bb'],
        caption: 'C natural minor. The three marked notes are the ones that differ from C major.',
      },
    },
    {
      p: 'Because the home note is the same, a song in C major can reach into C minor for one chord and come straight back, and it still sounds like the same key. This is called *modal mixture*, or just borrowing. The [borrowed chords chapter](borrowed-chords#mixture) has the full list. Most of them use one or more of those three notes.',
    },
    { h: 'The minor iv: a sigh' },
    {
      p: 'The most common borrowed chord is the minor *iv*: F, A♭, C in the key of C. Compare it with the normal IV, F, A, C. Only the middle note changes, by a half step, from A down to A♭. But A♭ is a half step above G, the 5th of the home chord, so when the music goes back to C, the A♭ sinks to G. That small, slow fall sounds like a sigh.',
    },
    {
      p: 'Use it after the normal IV, as in the roll above, and the listener hears the change happen: the bright chord, then its shadow. Use it in place of IV and the effect is quieter, just a tint of sadness. Either way, it works best near the end of a phrase, where a sigh makes sense. See [the minor iv](borrowed-chords#minor-four).',
    },
    { h: '♭VII: the rock chord' },
    {
      p: 'Borrow the lowered 7th, B♭, and build a major chord on it: B♭, D, F. In C, that chord is called *♭VII*, and it’s all over rock. It replaces V with something less pushy. Instead of a leading tone pulling up to C, you get B♭ stepping up to C, a whole step, which is relaxed and confident, not urgent.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'Bb3+D4+F4', 'C4+F4+A4', 'C4+E4+G4'],
        names: ['I · C', '♭VII · B♭', 'IV · F', 'I · C'],
        mark: ['Bb'],
        caption: 'C, B♭, F, C. The ♭VII–IV–I move is the sound of a thousand anthems, such as the long coda of “Hey Jude”.',
      },
    },
    {
      p: 'That loose, swaggering sound is very close to the Mixolydian mode, which is major with a lowered 7th. In a way, ♭VII doesn’t borrow from minor so much as from a [neighboring mode](essays/modes-and-mood). See [♭VII: the rock chord](borrowed-chords#flat-seven).',
    },
    { h: '♭VI: the heroic ending' },
    {
      p: 'Borrow A♭ and build a major chord on it: A♭, C, E♭. In C major, this is *♭VI*, and it is big. Its root is a major 3rd below the tonic, and two of its three notes aren’t in C major at all. Followed by ♭VII and then I, it makes the classic film-score and power-ballad ending: ♭VI, ♭VII, I.',
    },
    {
      roll: {
        chords: ['Ab3+C4+Eb4', 'Bb3+D4+F4', 'C4+E4+G4'],
        names: ['♭VI · A♭', '♭VII · B♭', 'I · C'],
        beats: [2, 2, 4],
        mark: ['Ab', 'Eb', 'Bb'],
        caption: 'A♭, B♭, C: the heroic ending. The bass climbs by whole steps to home.',
      },
    },
    {
      p: 'The bass rises A♭, B♭, C, two whole steps up to home. It’s triumphant without being as final as V to I. The video game victory jingle, the last chorus of a stadium song, the moment the hero turns round: often it’s this. See [♭VI and the heroic ending](borrowed-chords#flat-six).',
    },
    { h: 'Going the other way' },
    {
      p: 'Borrowing works in both directions. A song in a minor key can borrow from major. The oldest example is the [Picardy third](borrowed-chords#picardy): a piece in A minor that ends on A *major*. After minutes of minor, the C♯ in the last chord sounds like the sun coming out. Bach did it constantly, and it still works on a modern sad song’s very last chord.',
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'D4+F4+A4', 'E4+G#4+B4', 'A3+C#4+E4'],
        names: ['i · Am', 'iv · Dm', 'V · E', 'I · A'],
        mark: ['C#'],
        beats: [2, 2, 2, 4],
        caption: 'A minor, ending on A major. The C♯ is the borrowed note.',
      },
    },
    { h: 'One step further: chromatic mediants' },
    {
      p: '♭VI is a chord whose root is a 3rd from home. Jump straight from C to A♭, or from C to E major, and you get a [chromatic mediant](reharmonization#mediants): two chords a 3rd apart that share only one note. These moves don’t pull like V to I. They shift the light, suddenly and strangely. Film composers use them for wonder, mystery and space.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+Eb4+Ab4', 'C4+E4+G4', 'B3+E4+G#4'],
        names: ['C', 'A♭', 'C', 'E'],
        mark: ['Eb', 'Ab', 'B', 'G#'],
        caption: 'C to A♭, then C to E. Each pair shares only one note: C, then E. The rest move by half step.',
      },
    },
    { h: 'Why the shadow works' },
    {
      p: 'Why should one note from outside the key feel so emotional? Three things happen at once.',
    },
    {
      list: [
        '*It breaks an expectation.* By the time a borrowed chord arrives, your ear has learned the key. It expects A, and it hears A♭. The surprise is small, a half step, so it doesn’t sound wrong. It sounds like something changed.',
        '*It moves by half steps.* The borrowed note usually sits a half step from a note in the chords around it: A to A♭ to G in the minor iv. Half steps are the smallest moves in the scale, and a line that sinks by half steps sounds like a voice that’s about to break.',
        '*It’s minor inside major.* A minor chord in a minor song is normal. The same chord in a bright major song stands out, because everything around it is light. The contrast does as much work as the chord itself.',
      ],
    },
    {
      p: 'This is also why borrowed chords lose their power when you overuse them. The surprise depends on the key being clear. If every other bar borrows from minor, the ear stops hearing major as home, and the shadow becomes the room.',
    },
    { h: 'Using borrowed chords well' },
    {
      list: [
        '*One at a time.* A single borrowed chord is a surprise. Three in a row and the song has changed key.',
        '*Near the end.* Borrowed chords hit hardest in the last bar of a phrase, or in a song’s final chorus, when the ear is listening for home.',
        '*Set it up.* Play the normal chord first, then the borrowed one, so the listener hears the change.',
        '*Watch the melody.* If the melody sings A over Fm, it clashes with A♭. Move the melody to A♭ or C, or let the clash be the point.',
      ],
    },
    {
      try: [
        'Play C, F, Fm, C. Then play the same loop with Fm in place of F the whole way through. Which do you prefer?',
        'Play C, B♭, F, C and sing along. Notice that it never needs G.',
        'End a phrase with A♭, B♭, C. Then with F, G, C. Compare the two endings.',
        'Play a short A minor loop, Am, Dm, E, Am. Then change the last chord to A major.',
      ],
    },
    {
      aside: 'With a clip’s scale set to C Major, the piano roll highlights the scale. Borrowed chords show up as notes in the unhighlighted rows: A♭ in Fm, B♭ in ♭VII. Live 12’s scale-aware devices and MIDI Tools can snap notes to the clip’s scale, which pulls a borrowed note back into the key. Turn that option off when you want the borrowed chord.',
      label: 'In Live',
    },
    { h: 'What to take with you' },
    {
      p: 'Major and minor keys on the same home note share most of their notes, so a song can borrow a chord from the other and come straight back. The minor iv sighs, ♭VII swaggers, ♭VI and ♭VII climb to a heroic ending, and the Picardy third lets the sun out at the end of a minor piece. One borrowed chord, in the right place, is often the most memorable moment in a song.',
    },
  ],
}
