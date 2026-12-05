import type { Essay } from '~/theory/content/lesson'

export const chordColor: Essay = {
  id: 'chord-color',
  title: 'How a chord changes color',
  dek: 'A triad is three notes. Add a fourth, a fifth or a sixth, or take one away, and the same chord can sound lush, bluesy, unresolved or late-night. Here is how each added note changes it.',
  minutes: 11,
  chapters: ['seventh-chords', 'extended-chords', 'triads'],
  body: [
    {
      p: 'Play C, E and G. Now add B on top. The chord is still C, but it has changed: softer, warmer, a little wistful, like a song from a film about summer. Swap the B for B♭ and it changes again: bluesy, restless, as if it’s about to go somewhere. You added one note each time. The root, the 3rd and the 5th didn’t move.',
    },
    {
      p: 'Triads give you the basic mood: [major or minor](essays/the-third). Everything after that is color. This essay goes up the stack, one note at a time, and then looks at what happens when you take a note away.',
    },
    { h: 'One more 3rd: the 7th' },
    {
      p: 'A triad stacks two 3rds. Stack a third one and you get a *seventh chord*, named for the new note, seven letters up from the root. From C, that’s some kind of B. Like the 3rd, the 7th comes in two sizes. A *major 7th* (B) is one half step below the octave. A *minor 7th* (B♭) is two half steps below.',
    },
    {
      keys: {
        notes: ['C4', 'E4', 'G4', 'B4'],
        labels: ['1', '3', '5', '7'],
        mark: ['B'],
        caption: 'Cmaj7: C major with a major 7th (B) on top. The 7th sits a half step below the C an octave up.',
      },
    },
    {
      p: 'Combine the two kinds of triad with the two kinds of 7th and you get the chords that most music uses. The [seventh chords chapter](seventh-chords#five) builds all five.',
    },
    {
      roll: {
        chords: ['C4+E4+G4+B4', 'C4+E4+G4+Bb4', 'C4+Eb4+G4+Bb4', 'C4+Eb4+Gb4+Bb4'],
        names: ['Cmaj7', 'C7', 'Cm7', 'Cm7♭5'],
        mark: ['B', 'Bb'],
        caption: 'Four seventh chords on C. The 7th is marked in each.',
      },
    },
    {
      list: [
        '*Major 7th (Cmaj7)*: major triad, major 7th. Lush, dreamy, a little bittersweet. The two top notes, B and C, are close enough to rub, and that gentle rub is its whole charm.',
        '*Dominant 7th (C7)*: major triad, minor 7th. Bluesy and restless. It contains a tritone (E to B♭), the most unstable interval there is, so it wants to move. It’s the engine of the blues, and of [V going home](essays/v-goes-home).',
        '*Minor 7th (Cm7)*: minor triad, minor 7th. Smooth, cool, relaxed. Softer than a plain minor triad, because the B♭ blurs its edges. Soul, funk and lo-fi live here.',
        '*Half-diminished (Cm7♭5)*: diminished triad, minor 7th. Dark and searching. It mostly appears as the ii chord in a minor key, on its way to V.',
      ],
    },
    {
      p: 'The *diminished 7th* is a fifth kind: three minor 3rds stacked, C, E♭, G♭ and B𝄫 (it sounds as A). Every note is the same distance from the next, so it has no clear root at all. Silent-film villains and horror stingers use it for exactly that reason.',
    },
    { h: 'Why the 7th makes things softer' },
    {
      p: 'It seems strange that adding a note that clashes, like B against C, makes a chord sound *softer*. The answer is that the 7th weakens the triad’s clean, settled sound. A major triad is so stable it can sound plain, even naive. The 7th gives it a small amount of tension, and the ear hears tension as feeling. That’s why a ballad on maj7 chords sounds more grown-up than the same ballad on triads.',
    },
    {
      p: 'It also explains why some 7ths want to move and others don’t. In Cmaj7, the B is a half step below C, and C is already in the chord, so the B can stay. In C7, the B♭ and the E form a tritone, and the tritone pulls both notes outwards or inwards to the next chord. One 7th is color you can rest on. The other is a push.',
    },
    { h: 'Past the 7th: 9ths, 11ths and 13ths' },
    {
      p: 'Keep stacking 3rds and you run out of new letters. After B comes D (the 9th), then F (the 11th), then A (the 13th). After that you’re back at C. These are the [extensions](extended-chords#extensions), and they are the same notes as the 2nd, 4th and 6th, only an octave higher.',
    },
    {
      roll: {
        chords: ['C3+E4+G4+B4+D5', 'C3+E4+G4+Bb4+D5', 'C3+Eb4+G4+Bb4+D5', 'C3+E4+G4+Bb4+A5'],
        names: ['Cmaj9', 'C9', 'Cm9', 'C13'],
        mark: ['D', 'A'],
        caption: 'Four extended chords, each over a low C. The extension is marked: the 9th (D), or the 13th (A).',
      },
    },
    {
      list: [
        '*The 9th* is the easy one. Add it to almost any chord and the chord gets wider and more open. Cmaj9 and Cm9 are the sound of neo-soul keys and modern film scores.',
        '*The 11th* clashes with a major 3rd (F against E is a half step), so on major chords it’s usually raised to F♯, the ♯11, or the 3rd is dropped. On minor chords it sits well: Cm11 is a classic jazz and ambient sound.',
        '*The 13th* appears mostly on dominant chords. C13 is C7 with an A on top: bright, brassy, very big band.',
      ],
    },
    {
      p: 'You can name the chord after its highest extension, and the name includes the ones below it. C9 means C7 with a 9th, so the B♭ is assumed. The [naming section](extended-chords#names) covers the details, including “add9” for a 9th with no 7th.',
    },
    { h: 'Too many notes' },
    {
      p: 'Play all seven notes of C13 in one hand and it sounds like mud. Big chords need [voicing](extended-chords#voicing): choosing which notes to play and where. Pianists and arrangers follow a few habits.',
    },
    {
      list: [
        '*Drop the 5th.* It adds little color, so it’s the first note to go.',
        '*Let the bass take the root.* Then your hands can leave it out and play only the color notes.',
        '*Keep the 3rd and 7th.* These two decide the chord’s type. Everything else is decoration.',
        '*Spread it out.* Put space between the low notes and keep the close clusters up high.',
      ],
    },
    {
      roll: {
        chords: ['C3+E3+G3+B3+D4', 'C2+E3+B3+D4+G4'],
        names: ['Packed', 'Voiced'],
        beats: 4,
        caption: 'Cmaj9 twice. Packed in one octave it’s thick. With the root low and the colors spread above, it opens up.',
      },
    },
    { h: 'Taking a note away: sus chords' },
    {
      p: 'Color doesn’t only come from adding. A [suspended chord](triads#sus) replaces the 3rd with the 2nd or the 4th. With no 3rd, it’s neither major nor minor.',
    },
    {
      roll: {
        chords: ['C4+D4+G4', 'C4+F4+G4', 'C4+E4+G4'],
        names: ['Csus2', 'Csus4', 'C'],
        mark: ['D', 'F'],
        caption: 'Csus2, then Csus4, then the plain triad. The marked notes stand in for the 3rd.',
      },
    },
    {
      p: '*Sus4* wants to fall back to the 3rd: F down to E. Hymns, rock ballads and stadium anthems use it as a held breath before the resolution. *Sus2* doesn’t pull nearly as hard. It just floats. It’s open, airy and modern, and it’s the go-to chord for ambient pads, because it never asks to be resolved.',
    },
    {
      aside: 'Sus2 and sus4 chords often contain the same notes. Csus2 (C, D, G) has the same notes as Gsus4 (G, C, D). What makes the difference is the bass note under it.',
      label: 'Note',
    },
    { h: 'Choosing a color' },
    {
      p: 'Here’s a short guide to which color to use and when, as a starting point, not a set of rules:',
    },
    {
      list: [
        '*Wistful, warm, cinematic*: maj7 and maj9.',
        '*Smooth, late-night, soulful*: m7, m9, m11.',
        '*Bluesy, gritty, about to move*: 7, 9, 13.',
        '*Open, floating, undecided*: sus2, add9, and 5 (power) chords.',
        '*Anticipation, a breath before home*: sus4 that resolves.',
        '*Dark and searching*: m7♭5, and diminished 7ths in passing.',
      ],
    },
    {
      try: [
        'Play C, E, G. Add B. Swap it for B♭. Swap that for nothing. Listen to how far one note moves the mood.',
        'Play Am7, Dm7, G7 and Cmaj7 in turn (A C E G, D F A C, G B D F, C E G B). This is a ii–V–I with a lead-in, and each chord shows a different color.',
        'Hold Csus4 for two beats, then let the F fall to E. Then try Csus2 and don’t resolve it at all.',
        'Take Cmaj9 and play it three ways: packed in one octave, with the root in the bass and the 5th dropped, and spread over three octaves.',
      ],
    },
    {
      aside: 'The Chord MIDI effect is a fast way to audition colors. With shifts of +4, +7 and +11 every note plays a maj7 chord; change +11 to +10 and you have dominant 7ths. For sus2, try +2 and +7. In Live 12, the Stacks generator in a clip’s MIDI Tools writes chords from a list of shapes, which you can then edit by hand.',
      label: 'In Live',
    },
    { h: 'What to take with you' },
    {
      p: 'A triad sets the mood. The 7th adds feeling: lush with a major 7th, restless with a minor 7th on a major chord. The 9th, 11th and 13th widen the chord, and voicing keeps them clear. Taking the 3rd away makes a chord float. When a progression feels plain, don’t change the chords at first. Change their color.',
    },
  ],
}
