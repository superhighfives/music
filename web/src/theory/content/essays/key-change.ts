import type { Essay } from '~/theory/content/lesson'

export const keyChange: Essay = {
  id: 'key-change',
  title: 'How a song changes key without you noticing',
  dek: 'Some key changes jump out at you, and some slip past. The quiet ones use a chord that already points at the new key, so the ear arrives before it knows it moved.',
  minutes: 11,
  chapters: ['modulation', 'secondary-dominants', 'cadences', 'chords-in-a-key'],
  body: [
    {
      p: 'Play C, Am, F, G and loop it a few times. You are in C major, and C is home. Now play C, Am, then D7 where the F would be, then G, C, D and G. Listen to the last chord. It sounds like home. Play a C chord after it, and the C now sounds like it is on the way somewhere. Home has moved, and nothing jumped to tell you so.',
    },
    {
      roll: {
        chords: ['C3+E3+G3', 'A2+C3+E3', 'D3+F#3+C4', 'G2+B2+D3', 'C3+E3+G3', 'D3+F#3+A3', 'G2+B2+D3'],
        names: ['C', 'Am', 'D7', 'G', 'C', 'D', 'G'],
        mark: ['F#'],
        beats: 1,
        caption: 'A loop in C that turns into G. The D7 brings in F♯, the one note that G major has and C major doesn’t. After it, G sounds like home.',
      },
    },
    {
      p: 'Moving from one key to another is called *modulation*. Some modulations are loud on purpose. Others are so smooth that you only notice them when you try to sing the song from the start and the first note feels wrong. To see how the quiet ones work, we need to know what a key really is, and what the ear needs to hear before it accepts a new one.',
    },
    { h: 'A key is a home, not a set of notes' },
    {
      p: 'A key has two parts. One is a set of seven notes, the scale. The other is a home note, the *tonic*, that the music returns to. C major uses the white keys, with C as home. A minor uses the same white keys, with A as home. Same notes, different home, different key. So a key change doesn’t always need new notes. It needs a new home. The [modulation chapter](modulation#what) starts from this idea.',
    },
    {
      p: 'This is why some key changes are easy and some are hard. Keys that share most of their notes are *close keys*. C major and G major share six of their seven notes. Only one is different: G major has F♯ where C major has F.',
    },
    {
      keys: {
        notes: ['G3', 'A3', 'B3', 'C4', 'D4', 'E4', 'F#4'],
        mark: ['F#'],
        caption: 'The G major scale. Six of its notes are in C major too. The marked F♯ is the only new one.',
      },
    },
    {
      p: 'Every major key has two neighbors like this: the key a 5th above (G, for C) and the key a 5th below (F, for C). Each one changes one note. To move from C to G, you only need to bring in F♯ and give the ear a reason to treat G as home. The [close keys section](modulation#close-keys) shows the neighbors of every key.',
    },
    { h: 'The loud way: just move' },
    {
      p: 'The simplest key change doesn’t prepare anything. The song stops in one key and starts again in another, often a half step or a whole step higher. This is a *direct modulation*, and in pop it has a nickname: the *truck driver’s gear change*. The last chorus jumps up, and the energy jumps with it.',
    },
    {
      roll: {
        chords: ['C3+E3+G3', 'G2+B2+D3', 'C3+E3+G3', 'D3+F#3+A3', 'A2+C#3+E3', 'D3+F#3+A3'],
        names: ['C', 'G', 'C', 'D', 'A', 'D'],
        beats: 1,
        caption: 'The truck driver’s gear change. The chorus in C stops, and the same chorus starts again a whole step higher, in D. No chord prepares it.',
      },
    },
    {
      p: 'You can’t miss it, and that is the point. Michael Jackson’s “Man in the Mirror” lifts a half step on the word “Change!”. Beyoncé’s “Love on Top” does it four times in a row at the end. The [truck driver section](modulation#truck-driver) has more. It is a good tool, but it says “key change” in big letters. The quiet way is different.',
    },
    { h: 'The quiet way: a pivot chord' },
    {
      p: 'Look at the chords in C major and the chords in G major. Some of them are the same. Am is the vi chord in C and the ii chord in G. Em is iii in C and vi in G. C itself is I in C and IV in G. A chord that belongs to both keys can be a *pivot*: the ear hears it in the old key, and then the music treats it as part of the new one.',
    },
    {
      roll: {
        chords: ['C3+E3+G3', 'F2+A2+C3', 'A2+C3+E3', 'D3+F#3+C4', 'G2+B2+D3'],
        names: ['I in C', 'IV in C', 'vi in C = ii in G', 'V7 in G', 'I in G'],
        mark: ['F#'],
        caption: 'A pivot modulation from C to G. Am belongs to both keys. In C it is vi, and in G it is ii, the chord that leads to V.',
      },
    },
    {
      p: 'When you hear Am, nothing has changed yet. It is a normal chord in C. But the chord after it is D7, and D7 is the V of G. Now the ear looks back and hears Am as ii, D7 as V and G as I: a [ii–V–I](progressions#two-five-one) in the new key. The pivot is the moment the old key and the new one overlap. The [pivot section](modulation#pivot) shows how to find the pivots between any two keys.',
    },
    { h: 'A chord that points at the new home' },
    {
      p: 'The D7 is doing most of the work. It is the chord that brings in F♯, and it has the strongest pull in music: a V chord wants to resolve to its I. D7 is the V of G, so it points straight at G.',
    },
    {
      p: 'In C major, a D7 is a *secondary dominant*. It is the V of V, a chord borrowed from G to make G sound more important for a moment. Songs in C use it all the time, and they usually go straight back to C. The [V of V section](secondary-dominants#five-of-five) explains how it works. A secondary dominant is a short visit. A modulation is the same move, but the song stays.',
    },
    {
      aside: 'Whether a key change has happened is often a question of time. One D7 to G is a visit to G. A D7 to G, then a few bars of music that only uses G major, and then a cadence in G is a move. Listen for the moment you stop waiting for F natural to come back.',
      label: 'Listen for',
    },
    { h: 'The cadence makes it real' },
    {
      p: 'One chord doesn’t make a new key. The ear accepts a new home when it hears a *cadence* there: a phrase that ends on the new I. The strongest is the [authentic cadence](cadences#authentic), V to I. So a smooth modulation usually has three steps:',
    },
    {
      list: [
        '*Pivot.* A chord that is in both keys, so nothing sounds wrong.',
        '*New note.* A chord with the note that the new key has and the old one doesn’t, usually in the new key’s V.',
        '*Cadence.* V to I in the new key, at the end of a phrase, so the arrival sounds like a full stop.',
      ],
    },
    {
      p: 'The [chords in a key](chords-in-a-key#family) chapter is the map for this. To find a pivot between two keys, write out the chords of both and look for the ones they share.',
    },
    { h: 'One note can carry you far' },
    {
      p: 'A pivot chord works between close keys. For keys that are far apart, there is another way: hold one note and change everything under it. This is a *common-tone modulation*. The held note is the bridge.',
    },
    {
      roll: {
        chords: ['C3+E3+G3+C4', 'C3+E3+G3+C4', 'Ab2+Eb3+Ab3+C4', 'Ab2+Eb3+Ab3+C4'],
        names: ['C', 'C', 'A♭', 'A♭'],
        mark: ['C'],
        caption: 'C major to A♭ major, holding C on top. A♭ is far from C, but the held note makes the move sound like a door that opens, not a jump.',
      },
    },
    {
      p: 'C major and A♭ major share only three notes: C, F and G. But the C on top doesn’t move, so the ear has something to hold on to while the floor changes. Film scores do this a lot, because it sounds like a change of scene: the same melody note, in a new light. The [common-tone section](modulation#common-tone) has more pairs of keys that work this way.',
    },
    {
      aside: 'Try a truck driver’s gear change in a MIDI clip. Duplicate your last chorus, select all the notes in the copy and move them up two semitones. Then try a pivot: before the copy, put in one bar of the old key’s ii chord, then a bar of the new key’s V7.',
      label: 'In Live',
    },
    {
      try: [
        'Play C, Am, F, G four times. Then play C, Am, D7, G, C, D, G. Stop and sing the note that feels like home.',
        'Play C, G, C, then the same three chords a whole step higher. Listen for the lift.',
        'Write out the triads of C major and G major. Circle the four chords they share. Each one can be a pivot.',
        'Hold C on top. Play a C chord under it, then an A♭ chord. Try F minor and A minor under the same C too.',
      ],
    },
    { h: 'What to take with you' },
    {
      p: 'A key is a home note, and a key change moves the home. A direct modulation moves it in one step, and you hear the jump. A quiet modulation uses a chord that belongs to both keys, then a V that points at the new home, then a cadence that confirms it. The ear follows the pull of V, and it accepts the new home because the new home is where V goes.',
    },
    {
      p: 'So when you want a key change to sound like a lift, move without warning. When you want it to sound like it was always there, find a pivot, bring in the new note on the new V, and end a phrase on the new I.',
    },
  ],
}
