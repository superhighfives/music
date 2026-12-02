import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the counterpoint chapter's cards, by card id. */
export const counterpoint: Lessons = {
  what: [
    { h: 'Thinking in lines' },
    {
      p: 'Most of the time we hear harmony as blocks: a C chord, then an F chord. Counterpoint hears the same music sideways, as melodies that happen to line up. A chord is just the moment where several lines meet. That change of view matters, because lines have *direction*, and direction is what makes music feel like it’s going somewhere.',
    },
    {
      roll: {
        chords: ['C4+E4', 'A3+F4', 'G3+G4', 'F3+A4', 'D3+B4', 'C3+C5'],
        names: ['3', '6', '8', '10', '13', '15'],
        beats: 2,
        caption: 'Two lines opening like a fan: the upper one climbs E, F, G, A, B, C while the lower one falls C, A, G, F, D, C. Each is a melody, and together they outline C, F, G, F, G, C.',
      },
    },
    { h: 'Independent, but fitting' },
    {
      p: 'Good counterpoint balances two pulls. Each line needs its own *shape*: its own high point, its own rhythm, its own moments of rest. But the lines must *agree* where it counts, landing on consonant intervals on strong beats and at the ends of phrases. Too much agreement and the lines melt into one. Too little and you hear two songs at once.',
    },
    { h: 'You already know it' },
    {
      p: 'Bach’s two-part Inventions are counterpoint at its purest: two hands, two melodies, nothing else. But so is a Motown bass line that answers the vocal, a string line weaving around a ballad, or the two guitars in a twin-lead rock solo. Film scores lean on it constantly: a horn melody over a moving cello line sounds richer than the same tune over held chords.',
    },
    {
      try: [
        'Play the upper line of the figure alone, then the lower line alone. Each is a small tune.',
        'Now play them together, slowly, one in each hand.',
        'Listen to a song you love with only the bass line in your head. Does it have a shape of its own?',
      ],
    },
  ],

  motion: [
    { h: 'All four, side by side' },
    {
      roll: {
        chords: ['E4+C5', 'F4+D5', 'G4+E5', '-', 'C4+E4', 'D4+A4', 'E4+C5', '-', 'E4+C5', 'D4+D5', 'C4+E5', '-', 'C4+E4', 'C4+G4', 'C4+A4'],
        names: ['6', '6', '6', '', '3', '5', '6', '', '6', '8', '10', '', '3', '5', '6'],
        beats: 1,
        caption: 'Parallel 6ths, then similar motion (both rise, the gap widens), then contrary motion (they spread apart), then oblique motion over a held C.',
      },
    },
    { h: 'Why contrary motion separates voices' },
    {
      p: 'The ear groups sounds that move together. When two lines rise and fall in step, it starts to hear them as one thick line. That’s great for *parallel 3rds and 6ths*, the sound of close vocal harmony from the Everly Brothers to modern pop. But it’s a problem with *perfect* intervals: parallel octaves and 5ths blend so completely that one voice seems to disappear.',
    },
    {
      p: 'In *contrary motion*, the lines can’t be grouped, so the ear has to follow both. That’s why the outer voices of a good arrangement, the melody and the bass, so often move in opposite directions.',
    },
    { h: 'Each motion as a tool' },
    {
      list: [
        '*Parallel*: thickening. Harmony vocals, doubled synth lines, horn sections.',
        '*Similar*: energy. Both voices climbing toward a chorus.',
        '*Contrary*: independence and breadth. Bass falling as the melody rises.',
        '*Oblique*: stability. A pedal or drone under a moving line, or a held melody note while the bass walks.',
      ],
    },
    {
      try: [
        'Play a C major scale in your right hand, and the same scale a 3rd lower in your left. That’s parallel motion.',
        'Now play the left hand going down from C while the right goes up. Contrary motion: notice how both lines stay audible.',
        'Hold a C on top and walk the left hand C, D, E, F under it. Oblique motion.',
      ],
    },
  ],

  consonance: [
    { h: 'A ladder of stability' },
    {
      roll: {
        chords: ['C4+C5', 'C4+G4', 'C4+E4', 'C4+A4', 'C4+F4', 'C4+D4', 'C4+B4', 'C4+F#4'],
        names: ['8', '5', '3', '6', '4', '2', '7', '♯4'],
        beats: 2,
        mark: ['F', 'D', 'B', 'F#'],
        caption: 'Intervals above C, from most stable to least: octave, 5th, 3rd, 6th, then the 4th, 2nd, 7th and tritone. Blue marks the dissonances in two-voice writing.',
      },
    },
    { h: 'The strange case of the 4th' },
    {
      p: 'A perfect 4th is the 5th turned upside down, so why is it dissonant? Above the *bass*, it sounds like it wants to move: C and F together suggest F is a suspended note that should fall to E. Between two *upper* voices, with something else underneath, the same 4th sounds perfectly calm. In a C major chord, G and C are a 4th apart and nobody complains.',
    },
    { h: 'Dissonance on the move' },
    {
      p: 'Counterpoint lets dissonance in under control. The most common way is the *passing tone*: a note that fills the gap between two consonances by step, on a weak beat. You hear the clash, but it’s gone before it can settle.',
    },
    {
      roll: {
        chords: ['C4+E4', 'C4+F4', 'B3+G4', 'B3+A4', 'G3+B4', 'C3+C5'],
        names: ['3', '4', '6', '7', '3', '8'],
        beats: [1, 1, 1, 1, 2, 2],
        mark: ['F', 'A'],
        caption: 'The upper line walks up by step against a slower bass. The 4th and the 7th, in blue, fall on weak beats between consonances: passing tones.',
      },
    },
    {
      try: [
        'Play each interval in the first figure and hold it. Rate it from calm to restless.',
        'Play C and F together low on the keyboard, then let F fall to E. Hear the 4th resolve.',
        'Play the second figure slowly, then put the F and the A on the strong beats instead. Notice how much harsher they sound.',
      ],
    },
  ],

  'first-species': [
    { h: 'Why each rule exists' },
    {
      list: [
        '*Only consonances*: with one note against one, every interval is exposed, so each one must sound good.',
        '*Start and end perfect*: an octave or unison says “home” more plainly than anything.',
        '*3rds and 6ths in between*: they’re full and stable, but not final, so the music keeps moving.',
        '*Contrary motion*: it keeps the voices independent.',
        '*No parallel 5ths or octaves*: two voices moving in perfect intervals fuse into one, and the counterpoint collapses.',
      ],
    },
    { h: 'A worked example' },
    {
      p: 'Here’s a short *cantus firmus* in C, the fixed melody in the lower voice: C E D F E D C. Above it is a counterpoint that follows the rules. Notice the leap down at the start, balanced by a move back up, and the B rising to C at the end.',
    },
    {
      roll: {
        chords: ['C4+C5', 'E4+G4', 'D4+B4', 'F4+A4', 'E4+C5', 'D4+B4', 'C4+C5'],
        names: ['8', '3', '6', '3', '6', '6', '8'],
        beats: 2,
        caption: 'Cantus C E D F E D C below, counterpoint C G B A C B C above. Octave, then only 3rds and 6ths, then octave. Almost every move is contrary.',
      },
    },
    { h: 'Spotting the forbidden parallels' },
    {
      roll: {
        chords: ['C4+G4', 'D4+A4', '-', 'C4+G4', 'D4+F4'],
        names: ['5', '5', '', '5', '3'],
        beats: 2,
        caption: 'On the left, C to D under G to A: parallel 5ths, and the upper voice sounds like a shadow of the lower. On the right, the upper voice falls to F instead: contrary motion into a 3rd.',
      },
    },
    {
      p: 'These rules are strict on purpose. They train your ear to hear exactly what makes two lines sound like two lines. Later styles bend them all the time, but they bend them knowingly.',
    },
    {
      try: [
        'Play the worked example, the cantus in your left hand and the counterpoint in your right.',
        'Write your own upper line to C E D F E D C. Start on G or C, end B to C, and use only 3rds, 6ths and octaves in between.',
        'Check every pair of neighboring intervals for parallel 5ths and octaves.',
      ],
    },
  ],

  suspension: [
    { h: 'Prepare, suspend, resolve' },
    {
      p: 'A suspension has three moments. The note first sounds as a *consonance*, the preparation. Then the other voice moves and the held note becomes a *dissonance*, on a strong beat. Finally it falls a step to a *consonance*. The listener hears the clash coming, feels it land, and feels it melt. That’s why suspensions sound like a sigh.',
    },
    { h: 'Not just 4–3' },
    {
      p: 'Suspensions are named by the intervals above the bass: dissonance, then resolution. The common ones are *4–3*, *7–6* and *9–8*. A chain of 7–6 suspensions over a falling bass is one of the oldest sounds in Western music, and still one of the loveliest.',
    },
    {
      roll: {
        chords: ['F3+D4', 'E3+D4', 'E3+C4', 'D3+C4', 'D3+B3', 'C3+C4'],
        names: ['6', '7', '6', '7', '6', '8'],
        beats: [2, 1, 1, 1, 1, 2],
        caption: 'A chain of 7–6 suspensions. Each time the bass steps down, the upper note holds over it as a 7th, then falls to a 6th. It ends with B rising to C.',
      },
    },
    { h: 'In chords' },
    {
      roll: {
        chords: ['C3+E4+G4+C5', 'G3+D4+G4+C5', 'G3+D4+G4+B4', 'C3+E4+G4+C5'],
        names: ['C', 'Gsus4', 'G', 'C'],
        beats: [2, 2, 2, 4],
        caption: 'A 4–3 suspension at a cadence. The top C belongs to the first chord, holds over the G chord as a 4th, then sinks to B before the final C.',
      },
    },
    {
      p: 'You hear this everywhere: hymns and choral endings, string arrangements that let one note hang over a chord change, guitar parts that rock between sus4 and major, as in The Who’s “Pinball Wizard”. In a DAW, it’s as simple as stretching a pad or string note past the chord change, then letting it step down.',
    },
    {
      try: [
        'Play the 7–6 chain slowly. Lean on each 7th, then let it go.',
        'Play C, Gsus4, G, C, holding the top C with one finger until it has to fall.',
        'Take a chord progression you know and let one top note hang over each change before stepping down.',
      ],
    },
  ],

  'for-writers': [
    { h: 'The bass against the melody' },
    {
      p: 'A bass line that just plays chord roots is fine. A bass line written *against* the melody makes the whole song sound arranged. Below, the melody climbs E, F, G, A. Instead of C, F, G, F in root position, the bass falls C, A, G, F. The chords are the same family, but now the outer voices spread apart like a pair of hands opening.',
    },
    {
      roll: {
        chords: ['C3+E4', 'A2+F4', 'G2+G4', 'F2+A4'],
        names: ['C', 'F/A', 'G', 'F'],
        beats: 4,
        caption: 'Melody up, bass down. Contrary motion in the outer voices: the melody sings E, F, G, A, the bass answers C, A, G, F.',
      },
    },
    { h: 'Countermelodies fill the gaps' },
    {
      p: 'A string or synth line works best when it *moves while the vocal holds* and *holds while the vocal moves*. That way the two never compete, and the ear ping-pongs between them. Keep it in a different register from the voice, too: above it like a violin, or below it like a cello, not right on top of it.',
    },
    {
      grid: {
        rows: [
          { name: 'Vocal', hits: 'x.x.x.x.x.......x.x.x.x.x.......' },
          { name: 'Strings', hits: 'x.........x.x.x.x.........x.x.x.' },
        ],
        perBeat: 2,
        caption: 'Four bars of eighth notes. The strings hold long notes while the vocal sings, then answer in the gap when the vocal rests.',
      },
    },
    { h: 'Check the outer voices' },
    {
      p: 'The top line and the bass are what the ear follows most. Solo just those two and listen for long stretches of parallel motion, especially octaves: a bass doubling the melody can sound weak by accident. On purpose, though, it’s a great effect. A riff played in octaves by bass and guitar is a rock staple. The point is to choose.',
    },
    {
      try: [
        'Take a song you’ve written and mute everything but the lead and the bass.',
        'Find one place where the melody rises, and rewrite the bass to fall there.',
        'Add a countermelody that only moves when the vocal holds a note or rests.',
      ],
    },
    {
      aside:
        'Select the lead and bass MIDI clips together and Live shows both in one note editor, so you can see the two lines’ shapes against each other. Look for stretches where both climb at once.',
      label: 'In Live',
    },
  ],
}
