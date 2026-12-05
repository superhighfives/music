import type { Essay } from '~/theory/content/lesson'

export const theThird: Essay = {
  id: 'the-third',
  title: 'Why one note decides major or minor',
  dek: 'Move one note of a chord by a half step and the mood turns from bright to dark. That note is the 3rd, and it does more work than any other note in the chord.',
  minutes: 10,
  chapters: ['triads', 'intervals', 'chords-in-a-key', 'inversions'],
  body: [
    {
      p: 'Play C, E and G together. It sounds open and settled: a *C major* chord. Now move the middle note down one key, to E♭. The chord sounds darker, more inward, a little sad: *C minor*. Two of the three notes stayed where they were. One note moved by the smallest step on the keyboard, and the whole mood turned over.',
    },
    {
      p: 'That note is the *3rd*. To see why it has so much power, we need to see how chords are built, what “major” and “minor” measure, and why your ear treats one of them as home.',
    },
    { h: 'Chords are stacks of 3rds' },
    {
      p: 'Most chords in Western music are built the same way. Start on a note, skip a letter, take the next one, skip a letter, take the next. From C, skip D and take E, then skip F and take G. That gives C, E and G. Each note is a *3rd* above the one below it, so we say chords are built by [stacking 3rds](triads#stacking).',
    },
    {
      keys: {
        notes: ['C4', 'E4', 'G4'],
        labels: ['1', '3', '5'],
        mark: ['E'],
        caption: 'C major: the root (1), the 3rd (3) and the 5th (5). The 3rd is marked. It is the note that tells you major or minor.',
      },
    },
    {
      p: 'The bottom note is the *root*, and it names the chord. The next is the *3rd*, and the top is the *5th*. Three notes, called a *triad*. Every chord in pop, folk, rock and most film music starts from one of these. The 7th chords and 9th chords of jazz are taller stacks of the same 3rds.',
    },
    { h: 'Two sizes of 3rd' },
    {
      p: 'Here is the detail that matters. A 3rd is a letter distance: C to E skips one letter. But the number of keys between the two notes can change. Count the half steps, every key, black and white, from C up to E: C♯, D, D♯, E. That’s *four half steps*, and it’s called a *major 3rd*. From C up to E♭ it’s three: C♯, D, E♭. That’s a *minor 3rd*.',
    },
    {
      keys: {
        notes: ['C4', 'C#4', 'D4', 'D#4', 'E4'],
        labels: ['0', '1', '2', '3', '4'],
        mark: ['D#', 'E'],
        caption: 'Counting up from C in half steps. Three half steps (E♭) is a minor 3rd. Four (E) is a major 3rd.',
      },
    },
    {
      p: 'So “major” and “minor” are not moods in themselves. They are measurements: four half steps or three. The moods come from what those two sizes do to the sound. See the [intervals chapter](intervals#quality) for how every interval gets its quality.',
    },
    { h: 'Four triads from two sizes' },
    {
      p: 'A triad stacks two 3rds. Each one can be major or minor, so there are exactly four ways to build a triad:',
    },
    {
      list: [
        '*Major*: a major 3rd, then a minor 3rd. C, E, G. Bright and stable.',
        '*Minor*: a minor 3rd, then a major 3rd. C, E♭, G. Darker, still stable.',
        '*Diminished*: two minor 3rds. C, E♭, G♭. Tight and tense, it wants to move.',
        '*Augmented*: two major 3rds. C, E, G♯. Stretched and dreamlike, it doesn’t know where it lives.',
      ],
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+Eb4+G4', 'C4+Eb4+Gb4', 'C4+E4+G#4'],
        names: ['C', 'Cm', 'Cdim', 'Caug'],
        mark: ['Eb', 'Gb', 'G#'],
        caption: 'The four triads on C. The marked notes are the ones that moved from C major.',
      },
    },
    {
      p: 'Look at the first two. Major and minor both have a 5th of seven half steps, C to G. The outer frame is the same. Only the inside changes: in major the bigger 3rd is on the bottom, in minor it’s on top. That’s why the two sound related, like the same room in different light. The diminished and augmented chords change the 5th too, and so they sound less stable. They work best as passing chords, a step on the way to somewhere else.',
    },
    { h: 'Why the 5th matters less' },
    {
      p: 'If the 3rd decides the mood, what is the 5th for? The 5th is the most stable interval after the octave. It reinforces the root and makes the chord feel solid, but it says almost nothing about whether the chord is happy or sad. Take the 3rd away and you can hear it.',
    },
    {
      roll: {
        chords: ['C3+G3', 'C3+G3+E4', 'C3+G3+Eb4'],
        names: ['C5', 'C', 'Cm'],
        mark: ['E', 'Eb'],
        caption: 'A root and 5th alone, then with a major 3rd added above, then a minor 3rd. The first is neither major nor minor.',
      },
    },
    {
      p: 'A root and a 5th alone is a *power chord*, written C5. Rock guitar leans on it because it stays strong under heavy distortion, and because it doesn’t commit. The singer’s melody, or the bass, can decide later whether the song is major or minor. [Suspended chords](triads#sus) do something similar: they replace the 3rd with the 2nd or 4th, so the chord floats until the 3rd comes back.',
    },
    { h: 'Why major sounds bright' },
    {
      p: 'Why should four half steps sound brighter than three? Part of the answer is in the sound itself. When you play a low C, the string or the speaker doesn’t only vibrate at C. It also vibrates at quieter notes above it, called *overtones*. For a low C, the first few are another C, a G, another C, then an *E*. A major chord is close to a sound that a single note already makes. Your ear hears it as clean and settled.',
    },
    {
      p: 'The minor 3rd doesn’t appear in that low part of the series. A minor chord is still consonant, but it has a small amount of friction that a major chord doesn’t have. Over centuries, music used that friction for sadness, longing and seriousness, and our ears learned the link. So the mood is part physics and part habit. Both are real.',
    },
    {
      aside: 'Major isn’t always happy and minor isn’t always sad. A slow major chord on a soft pad can feel wistful, and a fast minor riff can feel fierce and joyful. Tempo, rhythm and register shape the mood as much as the 3rd does. The 3rd sets the color; everything else sets the light.',
      label: 'Listen for',
    },
    { h: 'Every key has both' },
    {
      p: 'You don’t pick major or minor chords one by one. A key gives you a set. Build a triad on each note of the C major scale, using only the white keys, and the 3rds fall where the scale puts them. Some come out major, some minor, and one diminished.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'D4+F4+A4', 'E4+G4+B4', 'F4+A4+C5', 'G4+B4+D5', 'A4+C5+E5', 'B4+D5+F5'],
        names: ['I · C', 'ii · Dm', 'iii · Em', 'IV · F', 'V · G', 'vi · Am', 'vii° · Bdim'],
        beats: 1,
        caption: 'The seven triads of C major. Upper-case numerals are major, lower-case are minor, and ° is diminished.',
      },
    },
    {
      p: 'Three major, three minor, one diminished: the pattern is the same in every major key. This is why a song in a major key still has sad moments. When “Let It Be” moves to its minor vi chord, nothing leaves the key. The song only moves its weight onto a chord with a minor 3rd. The [chords in a key](chords-in-a-key#family) chapter goes through each one.',
    },
    { h: 'Where you put the 3rd' },
    {
      p: 'Once you know the 3rd is the important note, you can start to place it on purpose. Three things change how strongly it speaks.',
    },
    {
      list: [
        '*On top.* The highest note is the one people hear most. A chord with the 3rd on top sounds sweet and clear. A chord with the root on top sounds plainer and stronger.',
        '*In the bass.* Put the 3rd in the bass and the chord feels lighter, less settled, as if it’s moving. This is a [first inversion](inversions#inversions), and it’s great for walking bass lines.',
        '*Down low.* Below about C3, a 3rd turns muddy, because the overtones of the two notes clash. Keep roots and 5ths low, and put the 3rd an octave or two up.',
      ],
    },
    {
      roll: {
        chords: ['C2+E2+G2', 'C2+G2+E3', 'C2+G2+C3+E4'],
        names: ['Muddy', 'Clearer', 'Open'],
        mark: ['E'],
        caption: 'The same C major chord, three ways. With the 3rd close to the low root it’s muddy. Lift the 3rd and the chord opens up.',
      },
    },
    {
      p: 'Producers do this all the time without saying so. A big pad will often have the root and 5th in the low register and the 3rd high, sometimes in a separate sound. A bass line often plays only roots and 5ths, and lets the chords above decide the mood.',
    },
    {
      try: [
        'Hold C, E and G. Lower the E to E♭, then back. Do it slowly, and listen to the moment the color changes.',
        'Play a C power chord (C and G). Add E above it, take it away, then add E♭. Which feels more like the song you want to write?',
        'Play the seven chords of C major from the roll above, one per beat. Say “major” or “minor” for each before you play it, then check by ear.',
        'Play C major with the E in the bass (E, G, C). Compare it with C, E, G. Listen for the lift.',
      ],
    },
    {
      aside: 'The Chord MIDI effect adds notes above whatever you play, measured in half steps. Set it to +4 and +7 and every key plays a major triad; set it to +3 and +7 for minor. Switch between the two while a clip plays and you hear the 3rd change the mood in real time.',
      label: 'In Live',
    },
    { h: 'What to take with you' },
    {
      p: 'A chord is a stack of 3rds. The 3rd above the root is major (four half steps) or minor (three), and that one distance gives the chord its color. The 5th makes it solid, the root names it, and the 3rd tells you how it feels. When a chord sounds wrong for a moment in a song, check the 3rd first. When you want a chord to commit less, leave the 3rd out.',
    },
  ],
}
