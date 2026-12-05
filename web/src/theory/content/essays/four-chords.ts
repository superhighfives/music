import type { Essay } from '~/theory/content/lesson'

export const fourChords: Essay = {
  id: 'four-chords',
  title: 'Why one progression is everywhere',
  dek: 'I–V–vi–IV is under thousands of hit songs. That isn’t laziness. The four chords share notes, swap between bright and dark, and can start anywhere in the loop. Once you see how it works, you can bend it into something your own.',
  minutes: 11,
  chapters: ['progressions', 'chords-in-a-key', 'inversions', 'melody'],
  body: [
    {
      p: 'In C major, the four chords are C, G, Am and F. In Roman numerals that’s *I–V–vi–IV*, which means the chords on the 1st, 5th, 6th and 4th notes of the scale. You’ve heard it in “Let It Be”, “With or Without You”, “Don’t Stop Believin’” and “Someone Like You”, and in thousands more. One comedy band built a whole medley of hits over these four chords alone.',
    },
    {
      p: 'Why does this loop work so well that it never wears out? It isn’t one reason. It’s four reasons that work together.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'B3+D4+G4', 'C4+E4+A4', 'C4+F4+A4'],
        names: ['I · C', 'V · G', 'vi · Am', 'IV · F'],
        caption: 'I–V–vi–IV in C, voiced so the hand barely moves. Each chord keeps at least one note from the one before.',
      },
    },
    { h: 'Reason one: every chord is in the key' },
    {
      p: 'All four chords come from the C major scale, so nothing sounds out of place. A melody that uses only the white keys will fit over the whole loop. That gives singers a lot of freedom: almost any phrase they hum in the key will sound right somewhere. See [chords in a key](chords-in-a-key#family) for how the seven chords of a key are built.',
    },
    { h: 'Reason two: the chords share notes' },
    {
      p: 'Look at the roll above. C and G share G. G and Am share no notes, but the voicing moves each one by a step. Am and F share A and C. F and C share C. Because neighbors share notes, the hand hardly moves, and the ear hears the loop as one smooth surface, not four separate blocks. This smooth movement of each line is called [voice leading](inversions#voice-leading), and good voice leading is a large part of why a progression feels inevitable.',
    },
    { h: 'Reason three: bright, dark, bright' },
    {
      p: 'The loop has two major chords, then a minor chord, then a major one. The mood goes up and down: confident on C and G, a dip into feeling on Am, then the warm lift of F. That small move from major to minor and back is why the same loop can sound triumphant under a fast drum beat and sad on a slow piano. The progression holds both moods at once, and the arrangement decides which one you hear.',
    },
    { h: 'Reason four: it can start anywhere' },
    {
      p: 'Rotate the loop and you get a different progression with a different feel. Each of these is a famous progression in its own right.',
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'A3+C4+F4', 'G3+C4+E4', 'G3+B3+D4'],
        names: ['vi · Am', 'IV · F', 'I · C', 'V · G'],
        caption: 'vi–IV–I–V. The same four chords, starting on the minor one. It sounds more yearning, and it’s the sound of a great deal of 2000s pop.',
      },
    },
    {
      list: [
        '*I–V–vi–IV*: opens at home, confident. The default.',
        '*vi–IV–I–V*: opens on the minor chord. More emotional; the major chords sound like hope.',
        '*IV–I–V–vi*: opens away from home, so it feels like it’s already moving.',
        '*I–vi–IV–V*: a near relative, the [50s progression](progressions#fifties) of doo-wop: “Stand by Me” and “Every Breath You Take”.',
      ],
    },
    {
      p: 'Ending the loop on V means it never quite settles; it always [wants to go home](essays/v-goes-home), and home is the start of the next bar. A loop that ends on IV, like I–V–vi–IV, settles more gently. Either way, the loop pulls you back round, which is exactly what a chorus needs.',
    },
    { h: 'The melody’s job' },
    {
      p: 'A progression this familiar puts the weight on the melody. The trick is that a melody note can belong to several of the chords. The note C is in C, Am and F. The note G is in C and G. So a singer can hold one note while the chords move under it, and each chord gives that same note a new meaning. See [chord tones](melody#chord-tones) for how melodies land on the notes of each chord.',
    },
    {
      roll: {
        chords: ['C4+E4+G4+G5', 'B3+D4+G4+G5', 'C4+E4+A4+E5', 'C4+F4+A4+C5'],
        names: ['C', 'G', 'Am', 'F'],
        caption: 'A simple top line over the loop. The G stays for two chords, then the line steps down through chord tones.',
      },
    },
    { h: 'Making it your own' },
    {
      p: 'Because everyone uses these four chords, the question is never whether you can use them. It’s how to make them sound like you. A few changes go a long way:',
    },
    {
      list: [
        '*Change the bass.* Put the 3rd of G in the bass (G/B) and the bass walks down: C, B, A, F. One note and the loop sounds like a ballad. See [inversions make bass lines](inversions#bass-lines).',
        '*Change the color.* Make the chords Cadd9, G, Am7 and Fmaj7. Same functions, softer and more modern.',
        '*Borrow one chord.* Swap F for Fm the second time round. The A♭ makes the last bar bittersweet.',
        '*Change the rhythm.* Two chords per bar, or one chord held for two bars, or a push that lands each change an eighth note early. The harmony is the same and the song is different.',
        '*Hold one note.* Keep a high G ringing over all four chords. It’s in C and G, a 9th over F and a 7th over Am. The loop turns hazy and cinematic.',
      ],
    },
    {
      roll: {
        chords: ['C3+G3+E4', 'B2+G3+D4', 'A2+E3+C4', 'F2+C3+A3'],
        names: ['C', 'G/B', 'Am', 'F'],
        mark: ['B'],
        caption: 'With G/B, the bass steps down from C to A, then drops to F. The marked B is what makes the line walk.',
      },
    },
    { h: 'Four chords, a whole song' },
    {
      p: 'Many hit songs use this loop from the first bar to the last. They stay interesting because the arrangement changes even when the harmony doesn’t. Listen to almost any of them and you’ll hear the same plan:',
    },
    {
      list: [
        '*Verse*: thin. Just the bass and one instrument, or the chords held long. The loop is there, but quiet, so the words can lead.',
        '*Pre-chorus*: the loop breaks or slows. Often it sits on IV or V for two bars, which builds tension before the chorus.',
        '*Chorus*: everything plays, often with the chords changing twice as often, or with the drums doubling the energy. Same four chords, much bigger.',
        '*Bridge*: the song leaves the loop for once, often starting on vi or IV, so the return of the chorus feels like coming home.',
        '*Last chorus*: one change to make it new, such as a borrowed chord, a key change up a step, or the band dropping out for a bar.',
      ],
    },
    {
      p: 'The lesson isn’t that harmony doesn’t matter. It’s that a strong loop gives you a stable floor, and the song’s shape comes from what you build on top of it: density, rhythm, register and the moments you take something away.',
    },
    { h: 'Not just four chords' },
    {
      p: 'The loop is a starting point, not a cage. The [progressions chapter](progressions#why) explains what makes any progression work: chords that share notes, roots that move by 4ths and 5ths, and a balance of tension and rest. Once you can hear those things in I–V–vi–IV, you can hear them in [ii–V–I](progressions#two-five-one), in the [12-bar blues](progressions#blues), and in progressions you invent yourself.',
    },
    {
      try: [
        'Play C, G, Am, F, one chord per bar, using the voicings in the first roll. Then start the loop on Am and play the same four chords.',
        'Over the loop, sing or play one note, G, for all four bars. Hear how each chord changes what it means.',
        'Play the loop with G/B in place of G. Listen to the bass.',
        'Play it twice. The second time, swap F for Fm. Decide whether you like the twist.',
      ],
    },
    {
      aside: 'Write C, G, Am and F as four one-bar clips, or as one four-bar clip. Duplicate it and drag the second copy’s notes so the loop starts on Am. Then, in a third copy, transpose only the bass note of the G chord up to B. Three clips side by side are three different songs.',
      label: 'In Live',
    },
    { h: 'What to take with you' },
    {
      p: 'I–V–vi–IV works because every chord is in the key, neighbors share notes, the mood rises and dips, and the loop can start anywhere. It leaves room for the melody. Use it freely, and make it yours with the bass line, the color, one borrowed chord or the rhythm.',
    },
  ],
}
