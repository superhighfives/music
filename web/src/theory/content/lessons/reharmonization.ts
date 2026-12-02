import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the reharmonization chapter's cards, by card id. */
export const reharmonization: Lessons = {
  what: [
    { h: 'What stays and what changes' },
    {
      p: 'Listeners recognize a song by its *melody* and its *form*. The chords are the lighting. Keep the tune and the shape of the phrases, change what’s underneath, and the song is still itself, only seen in a different mood: darker, warmer, jazzier, sadder.',
    },
    { h: 'A worked example' },
    {
      p: 'Take the opening of “Twinkle, Twinkle, Little Star” in C: C C G G A A G. It’s usually harmonized with C, C, F, C. Now keep every melody note and choose new chords that make most of them the *3rd* instead of the root or 5th.',
    },
    {
      roll: {
        chords: ['C4+E4+G4+C5', 'C4+E4+G4+G5', 'C4+F4+A4+A5', 'C4+E4+G4+G5', '-', 'A3+C4+E4+G4+C5', 'B3+D4+E4+G4+G5', 'F3+A3+C4+E4+A5', 'G3+C4+E4+G5'],
        names: ['C', 'C', 'F', 'C', '', 'Am7', 'Em7', 'Fmaj7', 'C/G'],
        beats: [2, 2, 2, 2, 1, 2, 2, 2, 2],
        caption: 'The same melody, C G A G on top, twice. First with the nursery chords, then with Am7, Em7, Fmaj7 and C/G. The tune hasn’t changed; the mood has.',
      },
    },
    {
      p: 'The second version sounds wistful, like a lullaby in a film rather than a nursery. That’s the whole idea in miniature. Jazz players do it to standards every night. Movie trailers do it with slowed-down piano covers, putting minor chords under a cheerful pop melody to make it sound haunting.',
    },
    { h: 'Three questions for every new chord' },
    {
      list: [
        '*Does the melody note fit?* It should be a chord tone or a pleasing extension, not a clash.',
        '*Does the bass move well?* Steps and strong leaps beat random jumps.',
        '*Does the phrase still end where it should?* Keep the cadences, or change them on purpose.',
      ],
    },
    {
      try: [
        'Play both halves of the figure and describe each in one word.',
        'Pick a nursery rhyme or a simple chorus and find one chord to change. Only one.',
        'Then find a second. Stop before it stops sounding like the song.',
      ],
    },
  ],

  'one-note': [
    { h: 'Beyond the key' },
    {
      p: 'The card’s five chords for E are all diatonic. Step outside the key and the menu grows. E is the *5th* of A major, brighter than A minor. It’s the *13th* of G13, which pulls toward C. It’s the *♯11* of B♭maj7♯11, floating and strange. Same note, same pitch, four very different feelings.',
    },
    {
      roll: {
        chords: ['C4+G4+E5', 'A3+E4+A4+C#5+E5', 'G3+F4+B4+E5', 'Bb3+D4+F4+A4+E5'],
        names: ['C', 'A', 'G13', 'B♭maj7♯11'],
        beats: 4,
        mark: ['E'],
        caption: 'E on top of four chords: the 3rd of C, the 5th of A, the 13th of G13, the ♯11 of B♭maj7♯11. Blue is the melody note that never moves.',
      },
    },
    { h: 'A ladder of tension' },
    {
      p: 'Roughly, the lower a melody note sits in the chord’s stack, the calmer it sounds. *Root, 3rd and 5th* are at rest. The *6th and 7th* are soft colors. *9ths, 11ths and 13ths* are richer still. *Altered notes* like ♯11 and ♭9 are tense and want to move. Reharmonizing is choosing how much tension each melody note should carry.',
    },
    { h: 'Matching tension to the phrase' },
    {
      p: 'A good rule: stable chords where the phrase *ends*, colorful ones in the *middle*. A ballad’s last held note is a classic place to play: the singer holds the tonic while the band moves under it, IV, then ♭VI, then I, and the note seems to change color three times before it settles. Film composers do the same with a sustained string note under shifting harmony.',
    },
    {
      try: [
        'Hold an E on top, or loop it on a synth.',
        'Under it, play C, Am, Em, Fmaj7, Dm9, A, G13 and B♭maj7♯11, a bar each.',
        'Sort them from calmest to tensest. Then pick two that you’d want under the last note of a song.',
      ],
    },
  ],

  diatonic: [
    { h: 'Why the swap works' },
    {
      p: 'Chords a 3rd apart share two notes. C is C E G; Am is A C E; Em is E G B. So Am and Em each keep two-thirds of C, and most melody notes over C still fit. The same goes for F (F A C) and Dm (D F A). Chords that share notes tend to share a *job*, and the jobs come in three families:',
    },
    {
      list: [
        '*Tonic*, at rest: I, vi, iii.',
        '*Predominant*, moving away: IV, ii.',
        '*Dominant*, pulling home: V, vii°.',
      ],
    },
    {
      roll: {
        chords: ['C4+E4+G4+E5', 'C4+F4+A4+F5', 'B3+D4+G4+D5', 'C4+E4+G4+C5', '-', 'C4+E4+A4+E5', 'D4+F4+A4+F5', 'B3+D4+G4+D5', 'C4+E4+A4+C5'],
        names: ['C · I', 'F · IV', 'G · V', 'C · I', '', 'Am · vi', 'Dm · ii', 'G · V', 'Am · vi'],
        beats: [2, 2, 2, 4, 1, 2, 2, 2, 4],
        caption: 'A melody of E, F, D, C, harmonized twice. Every melody note fits both versions. The second is darker, and its last chord is a deceptive surprise.',
      },
    },
    { h: 'Check the melody note' },
    {
      p: 'Before you swap, check the note on top. If the melody sings G over a C chord, Am won’t hold it, but Am7 will, since its 7th is G. Em holds it too. Adding a 7th to the substitute often rescues a swap that almost works.',
    },
    { h: 'Swapping the last chord' },
    {
      p: 'The most dramatic diatonic swap is the last one. A phrase that should end V–I but goes V–vi instead is a *deceptive cadence*: the music says “not yet”, and earns another phrase. Songwriters use it to stretch a final chorus, repeating the last line once more before the real ending.',
    },
    {
      try: [
        'Play both halves of the figure, singing the melody on top.',
        'Take I–IV–V–I and try every combination of swaps: iii for I, ii for IV, vi for the last I.',
        'Hum a melody note over C, then try Am7 and Em7 under it. Which one still holds it?',
      ],
    },
  ],

  'tritone-sub': [
    { h: 'Same tritone, upside down' },
    {
      p: 'G7’s 3rd and 7th are B and F. D♭7’s 3rd and 7th are F and C♭, which sounds as B. The two chords swap roles: G7’s 3rd is D♭7’s 7th, and vice versa. Since that tritone is what makes a dominant pull, both chords lean into C in exactly the same way: B (or C♭) rises to C, and F falls to E.',
    },
    {
      roll: {
        chords: ['G3+F4+B4', 'C4+E4+C5', '-', 'Db4+F4+Cb5', 'C4+E4+C5'],
        names: ['G7', 'C', '', 'D♭7', 'C'],
        beats: [4, 4, 1, 4, 4],
        mark: ['F', 'B'],
        caption: 'G7 to C, then D♭7 to C. The blue notes, F and B (spelled C♭ in D♭7), are the same keys and resolve the same way. Only the bass changes.',
      },
    },
    { h: 'It’s an altered dominant in disguise' },
    {
      p: 'Look at D♭7’s other notes against a G bass. D♭ is G’s *♭5*, and A♭ is its *♭9*. So D♭7 is just G7♭5♭9 with the root left out. That’s why tritone subs sound dark and sophisticated rather than wrong: they’re the altered dominant from the last chapter, with a new bass note.',
    },
    { h: 'Sliding bass lines' },
    {
      p: 'Subs really shine in chains. Take the chain of dominants E7, A7, D7, G7, C and replace every other chord: *E7, E♭7, D7, D♭7, C*. The upper voices are identical, but the roots now walk down by half steps. It’s a favorite of jazz, bossa nova and neo-soul, where a smooth chromatic bass is half the charm.',
    },
    {
      roll: {
        chords: ['E3+D4+G#4', 'Eb3+Db4+G4', 'D3+C4+F#4', 'Db3+Cb4+F4', 'C3+C4+E4'],
        names: ['E7', 'E♭7', 'D7', 'D♭7', 'C'],
        beats: 4,
        caption: 'A chain of dominants with every other chord replaced by its tritone sub. The 3rds and 7ths slide down as before, and now the bass does too.',
      },
    },
    {
      try: [
        'Play Dm7, G7, Cmaj7, then Dm7, D♭7, Cmaj7. Listen to the bass slide D, D♭, C.',
        'Play the chain in the second figure, roots in the left hand.',
        'Find any dominant 7th in a song and play the chord a tritone away instead. Check the melody note still fits.',
      ],
    },
  ],

  mediants: [
    { h: 'The four mediants of C' },
    {
      p: 'Go up or down a major or minor 3rd from C and build a major chord: *E, A♭, A and E♭*. Each shares exactly one note with C major. E and A share E; A♭ shares C; E♭ shares G. That one shared note holds still, while the other two notes move by half steps or whole steps.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C#4+E4+A4', 'C4+E4+G4', 'Bb3+Eb4+G4', 'C4+E4+G4'],
        names: ['C', 'A', 'C', 'E♭', 'C'],
        beats: 4,
        mark: ['C#', 'Eb', 'Bb'],
        caption: 'C to A and back, then C to E♭ and back. E holds in the first move, G in the second. Blue marks the notes from outside C major.',
      },
    },
    { h: 'Why it sounds like film' },
    {
      p: 'A chromatic mediant has no functional pull. It isn’t a dominant, it isn’t a predominant, it doesn’t point anywhere. What it gives you is pure *color shift*: smooth voice leading with a surprising result. That’s exactly what a film composer wants for a reveal, a vast landscape or a spaceship gliding into frame. Major chord after major chord, bright but strange.',
    },
    {
      p: 'Pop uses it too. Radiohead’s “Creep” moves from G to B, a chromatic mediant, before going on to C and Cm. The B chord’s D♯ is what makes the song sound so uneasy.',
    },
    { h: 'Circling the octave' },
    {
      roll: {
        chords: ['C4+E4+G4', 'B3+E4+G#4', 'C4+Eb4+Ab4', 'C4+E4+G4'],
        names: ['C', 'E', 'A♭', 'C'],
        beats: 4,
        caption: 'Three major 3rds make an octave, so C, E, A♭, C comes right back home. Each move keeps one note: E, then G♯ becoming A♭, then C.',
      },
    },
    {
      try: [
        'Play C to E slowly on a soft pad, holding E with one finger. Then C to A♭, holding C.',
        'Play the circle C, E, A♭, C, a bar each, and imagine a camera rising over a landscape.',
        'Take a chorus that ends on C and follow it with A♭ instead of the next expected chord.',
      ],
    },
  ],

  passing: [
    { h: 'A dominant in disguise' },
    {
      p: 'C♯°7 is C♯ E G B♭. Now look at A7♭9: A C♯ E G B♭. Take away the root and they’re identical. So C♯°7 is really a *V7♭9 of Dm* without its root, which is why it pulls so firmly into Dm. Its C♯ is Dm’s leading tone, and its B♭ falls to A.',
    },
    { h: 'More places to put one' },
    {
      p: 'Any time the bass could rise a whole step between two chords, try filling the gap. Dm to Em takes *D♯°7*. And F to C/G takes *F♯°7*, a move all over gospel, stride piano and old standards. Each time the bass climbs chromatically and the next chord feels approached by a dominant.',
    },
    {
      roll: {
        chords: ['C3+E4+G4+C5', 'C#3+E4+G4+Bb4', 'D3+F4+A4+C5', 'D#3+F#4+A4+C5', 'E3+G4+B4+D5'],
        names: ['C · I', 'C♯°7', 'Dm7 · ii7', 'D♯°7', 'Em7 · iii7'],
        beats: 2,
        mark: ['C#', 'Bb', 'D#', 'F#'],
        caption: 'C, C♯°7, Dm7, D♯°7, Em7. The bass climbs by half steps from C to E, and each diminished chord leans into the chord above it.',
      },
    },
    {
      roll: {
        chords: ['F3+F4+A4+C5', 'F#3+Eb4+A4+C5', 'G3+E4+G4+C5', 'G3+F4+G4+B4', 'C3+E4+G4+C5'],
        names: ['F · IV', 'F♯°7', 'C/G · I', 'G7 · V7', 'C · I'],
        beats: [2, 2, 2, 2, 4],
        mark: ['F#', 'Eb'],
        caption: 'The gospel move: F, F♯°7, C/G, G7, C. The bass walks F, F♯, G, and E♭ falls to E.',
      },
    },
    { h: 'Why it’s worth knowing' },
    {
      p: 'Passing diminished chords turn a static bass into a walking line, which is a lot of the energy in swing and gospel playing. They work at slow tempos too: one °7 chord between two held chords is enough to make a plain ballad sound like it was arranged.',
    },
    {
      try: [
        'Play C, Dm7, Em7, then fill the gaps: C, C♯°7, Dm7, D♯°7, Em7.',
        'Play F, F♯°7, C/G, G7, C with a slow, churchy swing.',
        'Find two chords a whole step apart in a song you know and slide a °7 between them.',
      ],
    },
  ],
}
