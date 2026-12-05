import type { Essay } from '~/theory/content/lesson'

export const vGoesHome: Essay = {
  id: 'v-goes-home',
  title: 'Why V wants to go home',
  dek: 'Stop a song on its V chord and everyone in the room waits for the next one. The pull from V to I is the strongest force in Western harmony. It comes from two notes and one unstable interval.',
  minutes: 11,
  chapters: ['cadences', 'seventh-chords', 'chords-in-a-key', 'secondary-dominants', 'reharmonization'],
  body: [
    {
      p: 'Sing “Happy Birthday” and stop before the last note: “Happy birthday, dear Sam, happy birthday to…”. It hurts a little to leave it there. The melody wants to land, and the chord under it wants to land too. The chord you stopped on is almost always *V*, built on the 5th note of the key. The landing is *I*, the home chord.',
    },
    {
      p: 'This pull is so strong that whole styles are built on it: hymns, Bach, Motown, jazz standards and nearly every pop chorus. To use it, or to avoid it on purpose, it helps to know where it comes from.',
    },
    { h: 'Three jobs' },
    {
      p: 'In any key, chords do one of [three jobs](cadences#function). The *tonic* (I) is home: stable, restful. The *dominant* (V) is tension: it points back home. The *predominant* (IV or ii) sits in between and leads to V. A huge amount of music is these three jobs in this order, many times over: home, away, tension, home.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+F4+A4', 'B3+D4+G4', 'C4+E4+G4'],
        names: ['I · C', 'IV · F', 'V · G', 'I · C'],
        caption: 'Home, away, tension, home. I–IV–V–I in C, voiced so each note moves as little as possible.',
      },
    },
    { h: 'The leading tone' },
    {
      p: 'Look at the V chord in C: G, B and D. The middle note, *B*, is the 7th note of the scale. It sits a half step below C, the home note. A half step is the smallest move in the scale, and the ear hears a note a half step below home as *leaning* on it. That’s why the 7th degree is called the *leading tone*: it leads to the tonic.',
    },
    {
      keys: {
        notes: ['B3', 'C4'],
        labels: ['7', '1'],
        mark: ['B'],
        caption: 'The leading tone (B) and the tonic (C), a half step apart. B wants to move up to C.',
      },
    },
    {
      p: 'Only V has the leading tone as its 3rd. Play G major going to C major and the B rises to C while the G stays. Most of the pull you feel is that one half step.',
    },
    { h: 'Add the 7th and it pulls harder' },
    {
      p: 'Now add a minor 7th to the V chord: G, B, D and *F*. This is G7, a [dominant 7th](seventh-chords#dominant). The F is a half step above E, the 3rd of the C chord, so it wants to fall to E. Now two notes lean on the home chord from opposite sides: B up to C, and F down to E.',
    },
    {
      roll: {
        chords: ['G3+B3+D4+F4', 'G3+C4+E4'],
        names: ['G7', 'C'],
        beats: 4,
        mark: ['B', 'F'],
        caption: 'G7 to C. The marked notes resolve by half step: B rises to C, and F falls to E. G stays, and D steps down to C.',
      },
    },
    {
      p: 'And B and F together form a special interval: the *tritone*, three whole steps, exactly half an octave. It is the most unstable interval in the scale. It doesn’t sound broken; it sounds like a question. When B moves out to C and F moves in to E, the tritone becomes a major 3rd, the most settled sound in the key. That one resolution is what makes V7 to I feel so final.',
    },
    {
      roll: {
        chords: ['B3+F4', 'C4+E4'],
        names: ['Tritone', 'Major 3rd'],
        beats: 4,
        caption: 'The tritone at the heart of G7, then its resolution. Each note moves one half step.',
      },
    },
    { h: 'Cadences: where phrases end' },
    {
      p: 'A [cadence](cadences#cadences) is how a phrase ends, like punctuation at the end of a sentence. Composers have four main endings, and each one uses V differently.',
    },
    {
      list: [
        '*Authentic* (V to I): a full stop. The song is done, or this section is.',
        '*Half* (ending on V): a question mark. The phrase stops on the tension and waits. Verses often end here so the chorus can answer.',
        '*Deceptive* (V to vi): a surprise. The ear expects I and gets the minor chord that shares two of its notes. It lands, but not at home, and the song keeps going.',
        '*Plagal* (IV to I): the “Amen” at the end of a hymn. It skips V altogether, so it’s gentler, a sigh more than a full stop.',
      ],
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+F4+A4', 'B3+D4+G4', 'C4+E4+A4'],
        names: ['I · C', 'IV · F', 'V · G', 'vi · Am'],
        mark: ['A'],
        caption: 'A deceptive cadence. Everything points at C, then the A arrives where G should have stayed.',
      },
    },
    {
      p: 'Pop songwriters use the deceptive cadence to stretch a chorus. The first time through, V goes to vi and the song goes round again. The last time, V finally goes to I, and it feels earned.',
    },
    { h: 'A V for every chord' },
    {
      p: 'The pull of V to I doesn’t only work on the home chord. Any major or minor chord can have its own V. To make D minor feel like a small home for a moment, put *A7* in front of it. A7 has C♯, the leading tone of D, which isn’t in the key of C at all. That borrowed sharp is what makes the move feel like a strong pull.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C#4+E4+G4+A4', 'D4+F4+A4', 'B3+D4+F4+G4', 'C4+E4+G4'],
        names: ['C', 'A7 (V of ii)', 'Dm', 'G7', 'C'],
        mark: ['C#'],
        caption: 'A7 leads into Dm the way G7 leads into C. The C♯ is the borrowed leading tone.',
      },
    },
    {
      p: 'These are [secondary dominants](secondary-dominants#idea). Chain them, each V resolving to the V of the next chord, and you get the circling progression of jazz standards and ragtime: E7, A7, D7, G7, C. Each one is a small step back towards home. See [chains of dominants](secondary-dominants#chains) for more.',
    },
    { h: 'V in a minor key' },
    {
      p: 'In A minor, the natural scale gives a minor v chord: E, G and B. It has no leading tone, because G is a whole step below A. The pull is weak. So composers raise the G to *G♯*, and v becomes a major V: E, G♯, B. This is where the [harmonic minor](minor-scales#harmonic) scale comes from: it’s a natural minor scale with its 7th raised to make V strong.',
    },
    {
      roll: {
        chords: ['E4+G4+B4', 'A4+C5+E5', 'E4+G#4+B4+D5', 'A4+C5+E5'],
        names: ['v · Em', 'i · Am', 'V7 · E7', 'i · Am'],
        mark: ['G#'],
        caption: 'Em to Am, then E7 to Am. With G♯, the minor key gets its leading tone back.',
      },
    },
    { h: 'Stealing the tritone' },
    {
      p: 'Jazz musicians noticed something useful. The tritone in G7 is B and F. The tritone in *D♭7* is F and C♭, and C♭ is the same key as B. The two chords share their unstable heart. So D♭7 can stand in for G7, and it slides down a half step into C. This is the [tritone substitution](reharmonization#tritone-sub). It keeps all the pull and adds a smooth, chromatic bass line: D, D♭, C.',
    },
    {
      roll: {
        chords: ['D4+F4+A4+C5', 'F4+Ab4+B4+Db5', 'E4+G4+C5'],
        names: ['Dm7', 'D♭7', 'C'],
        mark: ['F', 'B'],
        caption: 'Dm7, D♭7, C. The marked F and C♭ (written B) are the same tritone that G7 has.',
      },
    },
    { h: 'Avoiding V on purpose' },
    {
      p: 'Because V to I is so strong, leaving it out is a choice with an effect. Songs that never use a strong V feel open, circular or modal. That’s the sound of a lot of rock (I, ♭VII, IV), and of ambient and modal music, where a V to I would pull the ear back to plain major or minor. You’ll hear more about that in the essay on modes.',
    },
    {
      try: [
        'Play G7 (G, B, D, F) and hold it. Count to four before you play C. Notice how much you want to move.',
        'Play just B and F together, then C and E. That’s the whole engine of V7 to I, in two notes per hand.',
        'Play C, F, G, Am. Then C, F, G, C. The first ending is deceptive, the second is authentic. Use one, then the other, in a 16-bar loop.',
        'In A minor, play Em then Am. Then E7 then Am. Listen for the G♯.',
      ],
    },
    {
      aside: 'Set a MIDI clip’s scale to A Minor, and the piano roll highlights the notes of the scale. Write E7 (E, G♯, B, D) and the G♯ falls outside the highlighted rows. Change the clip’s scale to Harmonic Minor and it fits. That one note is the whole difference between the two scales.',
      label: 'In Live',
    },
    { h: 'What to take with you' },
    {
      p: 'V pulls to I because of the leading tone, a half step below home. The dominant 7th adds a second half-step pull and a tritone, and resolving the tritone is what makes the ending feel final. Cadences use V to end phrases in four ways. Any chord can borrow its own V, minor keys raise their 7th to get one, and jazz swaps V for the chord that shares its tritone. When you want a song to land, use V. When you want it to float, leave V out.',
    },
  ],
}
