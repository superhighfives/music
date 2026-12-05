import type { Essay } from '~/theory/content/lesson'

export const modesAndMood: Essay = {
  id: 'modes-and-mood',
  title: 'How modes set the mood',
  dek: 'Dreamy, bluesy, soulful, ominous: each mode has a mood, and the moods line up from brightest to darkest, one lowered note at a time. Here is how to choose one, and how to make it sound like itself.',
  minutes: 13,
  chapters: ['modes', 'major-scale', 'minor-scales', 'borrowed-chords', 'triads'],
  body: [
    {
      p: 'Every example below is in C, so you can play it on the white keys and add only the sharps or flats each mode needs. Chords are given as names and as Roman numerals. Upper case is a major chord, lower case is minor, and ° is diminished.',
    },
    { h: 'Major or minor: it’s mostly the 3rd' },
    {
      p: 'The note three steps up from the root does most of the work. A *major 3rd* (C to E) sounds open, stable and bright. A *minor 3rd* (C to E♭) sounds darker, more inward and more tense. Every other note in a scale shades that basic color. That’s what modes are. The essay on [the 3rd](essays/the-third) goes into why.',
    },
    { h: 'Does C sound different from F♯?' },
    {
      p: 'Not really, in modern tuning. Every major key has the same shape, so C major and F♯ major have the same mood. What changes is:',
    },
    {
      list: [
        '*Register*: where the notes sit. A drone on a low E feels heavier than one on a low A.',
        '*Instruments*: open strings on guitar and violin ring more in E, A, D and G. Synths don’t care.',
        '*Vocal range*: pick the key that suits the singer.',
      ],
    },
    { p: 'Put another way: choose the mode for the mood, and the key for where it sits and what plays it.' },
    { h: 'Seven modes, brightest to darkest' },
    {
      p: 'Each mode is the [major scale](major-scale#pattern) started on a different note. In C, it’s easier to keep C as home and change the notes. Going down the list, one note at a time gets lowered, so each mode is a little darker than the one before. The *signature* is the note that gives a mode its character, so lean on it.',
    },
    {
      roll: {
        chords: ['C4+E4+F#4', 'C4+E4+F4', 'C4+E4+Bb4', 'C4+Eb4+A4', 'C4+Eb4+Ab4', 'C4+Db4+Eb4', 'C4+Eb4+Gb4'],
        names: ['Lyd', 'Ion', 'Mix', 'Dor', 'Aeo', 'Phr', 'Loc'],
        mark: ['F#', 'Bb', 'A', 'Ab', 'Db', 'Gb'],
        caption: 'The seven modes on C: Lydian, Ionian, Mixolydian, Dorian, Aeolian, Phrygian and Locrian. Each is shown by its 3rd and its signature note (marked). From left to right, each one lowers one more note.',
      },
    },
    { h: 'Lydian: dreamy, floating, wonder' },
    {
      p: 'C D E F♯ G A B. The signature is the raised 4th (F♯). It sounds like major with the gravity taken away. Think film scores and flying scenes.',
    },
    {
      keys: {
        notes: ['C4', 'D4', 'E4', 'F#4', 'G4', 'A4', 'B4', 'C5'],
        labels: ['1', '2', '3', '♯4', '5', '6', '7', '1'],
        mark: ['F#'],
        caption: 'C Lydian. The F♯ is the only note that differs from C major.',
      },
    },
    {
      list: [
        '*I to II*: C to D, back and forth. This is the classic Lydian sound, because the D chord holds the F♯.',
        '*Imaj7, II/I, iii7, II*: Cmaj7, D/C, Em7, D.',
      ],
    },
    {
      roll: {
        chords: ['C4+E4+G4+B4', 'D4+F#4+A4', 'C4+E4+G4+B4', 'D4+F#4+A4'],
        names: ['Imaj7 · Cmaj7', 'II · D/C', 'Imaj7 · Cmaj7', 'II · D/C'],
        drone: 'C3',
        mark: ['F#'],
        caption: 'Cmaj7 to D over a held low C. The drone keeps C as home, and the F♯ floats above it.',
      },
    },
    { h: 'Ionian (major): happy, settled, resolved' },
    { p: 'C D E F G A B. Nothing is altered. It’s home.' },
    {
      list: [
        '*I, V, vi, IV*: C, G, Am, F. The [pop progression](essays/four-chords).',
        '*I, IV, V, I*: C, F, G, C. Plain resolution.',
      ],
    },
    { h: 'Mixolydian: confident, bluesy, rock' },
    {
      p: 'C D E F G A B♭. The signature is the lowered 7th (B♭). It’s major with a relaxed, swaggering lean. There’s no leading tone, so it never pulls hard back to C; it just strolls home.',
    },
    {
      list: ['*I, ♭VII, IV, I*: C, B♭, F, C.', '*I to ♭VII*: C to B♭, as a vamp.'],
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'Bb3+D4+F4', 'C4+E4+G4', 'Bb3+D4+F4'],
        names: ['I · C', '♭VII · B♭', 'I · C', '♭VII · B♭'],
        mark: ['Bb'],
        caption: 'The Mixolydian vamp: C to B♭ and back. The B♭ is the signature.',
      },
    },
    { h: 'Dorian: soulful, hopeful sadness' },
    {
      p: 'C D E♭ F G A B♭. The signature is the natural 6th (A). Natural minor has A♭ there, so Dorian’s A is a bright spot in a minor scale. It’s minor, but with a light in it. Think jazz, funk and a lot of ambient music.',
    },
    {
      list: ['*i to IV*: Cm7 to F. The Dorian sound in two chords, because F major holds the A.', '*i, ♭VII, IV, i*: Cm, B♭, F, Cm.'],
    },
    {
      roll: {
        chords: ['C4+Eb4+G4+Bb4', 'C4+F4+A4', 'C4+Eb4+G4+Bb4', 'C4+F4+A4'],
        names: ['i · Cm7', 'IV · F/C', 'i · Cm7', 'IV · F/C'],
        drone: 'C3',
        mark: ['A'],
        caption: 'Cm7 to F over a low C. The A in the F chord is what makes it Dorian and not plain minor.',
      },
    },
    { h: 'Aeolian (natural minor): melancholy, serious' },
    {
      p: 'C D E♭ F G A♭ B♭. The lowered 6th (A♭) makes it sadder than Dorian. This is the [natural minor](minor-scales#natural) scale.',
    },
    {
      list: ['*i, ♭VI, ♭III, ♭VII*: Cm, A♭, E♭, B♭. Epic and sad.', '*i, iv, v, i*: Cm, Fm, Gm, Cm.'],
    },
    { h: 'Phrygian: dark, tense, exotic' },
    {
      p: 'C D♭ E♭ F G A♭ B♭. The signature is the lowered 2nd (D♭), which sits a half step above home and feels ominous. Think flamenco, metal and thriller scores.',
    },
    {
      list: ['*i to ♭II*: Cm to D♭. Instant menace.', '*i, ♭II, ♭III, ♭II*: Cm, D♭, E♭, D♭.'],
    },
    {
      roll: {
        chords: ['C4+Eb4+G4', 'Db4+F4+Ab4', 'C4+Eb4+G4', 'Db4+F4+Ab4'],
        names: ['i · Cm', '♭II · D♭', 'i · Cm', '♭II · D♭'],
        drone: 'C3',
        mark: ['Db'],
        caption: 'Cm to D♭, slowly, over a low C. The D♭ hangs a half step above home.',
      },
    },
    { h: 'Locrian: unstable, unresolved, uneasy' },
    {
      p: 'C D♭ E♭ F G♭ A♭ B♭. The lowered 5th (G♭) means the home chord itself is diminished, so nothing ever settles. It’s hard to write whole songs in, but great for unease and horror textures.',
    },
    { list: ['*i° to ♭II*: Cdim to D♭.', '*i°, ♭vii, ♭II*: Cdim, B♭m, D♭.'] },
    { h: 'How to make a mode sound like itself' },
    {
      p: 'Modes are fragile. Your ear knows major and minor so well that it pulls everything back to them. Lydian is the same notes as G major, and Dorian is the same notes as B♭ major. Without help, the ear hears those keys and not the mode. Four habits keep a mode in place. The [keeping it modal](modes#keep-modal) section has more.',
    },
    {
      list: [
        '*Hold a drone or pedal on the root.* Keep a low C under everything. Without it, your ear drifts back to plain major or minor.',
        '*Vamp two chords*: the home chord and the one that holds the signature note. Lydian C to D, Dorian Cm to F, Phrygian Cm to D♭.',
        '*Avoid a strong V to I*, because it pulls everything back towards major or minor. See [why V wants to go home](essays/v-goes-home).',
        '*Put the signature note in the melody*, and land on it often.',
      ],
    },
    { h: 'Other ways to color the sound' },
    {
      list: [
        '*Harmonic minor*: natural minor with a raised 7th (B). This makes the V chord major (G), which feels dramatic, classical or Middle Eastern. Try Cm, Fm, G, Cm.',
        '*Borrowed iv in major*: C, F, Fm, C. Swapping in the minor iv is the quickest bittersweet trick there is. See [the bittersweet trick](essays/borrowed-chords).',
        '*Sus2 and sus4*: Csus2 has no 3rd, so it’s neither major nor minor. These are great for fog and ambient pads.',
        '*7ths and 9ths*: Cmaj7 and Cmaj9 sound lush and wistful. Cm9 sounds smooth and late-night. See [how a chord changes color](essays/chord-color).',
        '*Chromatic mediants*: C to A♭, or C to E. Jumping to a chord a 3rd away that shares only one note sounds cinematic and mysterious.',
      ],
    },
    { h: 'Moods to start from' },
    {
      list: [
        '*Lydian* for eerie wonder, like light through mist: Cmaj7 to D/C over a C drone.',
        '*Dorian* for melancholy that isn’t hopeless: Cm9 to F/C.',
        '*Phrygian* when something’s out there: Cm to D♭, slowly.',
      ],
    },
    {
      try: [
        'Hold a low C. Over it, play the white keys from C to C (Ionian). Then add F♯ (Lydian). Then go back and lower B to B♭ (Mixolydian).',
        'Still over the low C, play C, D, E♭, F, G, A, B♭, C (Dorian). Then lower the A to A♭ (Aeolian). Listen for the light going out.',
        'Vamp Cmaj7 and D/C for a minute. Then vamp Cm and D♭. Same drone, opposite worlds.',
        'Take any of the vamps and add a strong G7 to C at the end. Hear how the mode disappears into plain major or minor.',
      ],
    },
    {
      aside: 'In Live 12 you can set a clip’s scale to any of these modes: Lydian, Mixolydian, Dorian, Phrygian, Locrian and more. The piano roll then highlights the mode’s notes, and the MIDI Tools that generate notes keep them inside it. Put a sustained root note in a second clip and the drone is done.',
      label: 'In Live',
    },
    { h: 'What to take with you' },
    {
      p: 'Choose the mode for the mood, and the key for where it sits. From brightest to darkest: Lydian, Ionian, Mixolydian, Dorian, Aeolian, Phrygian, Locrian. Each one lowers one more note. Give the mode a drone, vamp the chord with its signature note, and keep V to I out of the way. Then the mood comes through.',
    },
  ],
}
