import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the song-form chapter's cards, by card id. */
export const songForm: Lessons = {
  sections: [
    { h: 'Each section has a job' },
    {
      list: [
        '*Verse*: sits lower and says more. Lots of words, a narrower melody, often a thinner arrangement.',
        '*Pre-chorus*: raises the tension. It often climbs, shortens its phrases, and ends on V or IV, so the chorus has somewhere to land.',
        '*Chorus*: the payoff. Usually contains the song’s title, sits higher, and has the simplest, most repeated melody.',
        '*Bridge*: something you haven’t heard. A new chord, a new rhythm, sometimes a new key, so the last chorus feels fresh again.',
      ],
    },
    { h: 'The pre-chorus as a ramp' },
    {
      p: 'Harmony does a lot of a pre-chorus’s work. Ending it on V, the most unresolved chord in the key, makes the first chord of the chorus feel like an arrival. Many songs hold that V for an extra bar, or drop the drums out over it, to make the wait obvious.',
    },
    {
      roll: {
        chords: ['D4+F4+A4', 'C4+F4+A4', 'D4+F4+A4', 'B3+D4+G4', 'C4+E4+G4'],
        names: ['ii · Dm', 'IV · F', 'ii · Dm', 'V · G', 'I · C'],
        beats: [4, 4, 4, 8, 4],
        mark: ['B'],
        caption: 'A pre-chorus in C that ends on a long G, then the chorus lands on C. The B in the G chord is the pull.',
      },
    },
    {
      p: 'Notice the pre-chorus avoids C entirely. Keeping the tonic back is part of what makes it sound like it’s going somewhere.',
    },
    {
      try: [
        'Play Dm F Dm G, holding the G for two bars, then hit C. Then play it again ending on C instead of G, and hear the ramp disappear.',
        'Listen to a favorite song and name each section as it starts. Which ones have the title in them?',
      ],
    },
  ],

  'verse-chorus': [
    { h: 'Building across the song' },
    {
      p: 'Verse–chorus form repeats, so the arrangement has to grow, or the second half sounds like a rerun. A common plan: the first verse is sparse, the first chorus fills out, the second verse keeps some of what the chorus added, the bridge pulls back, and the last choruses are the fullest moment of the song.',
    },
    {
      grid: {
        rows: [
          { name: 'Vocal', hits: '.xxxxxxxxx' },
          { name: 'Harmonies', hits: '...x..x.xx' },
          { name: 'Drums', hits: 'o.oxooxoxx' },
          { name: 'Bass', hits: '.ooxxxxoxx' },
          { name: 'Keys', hits: 'xooxooxxxx' },
        ],
        perBeat: 1,
        still: true,
        caption: 'One column per section: intro, verse, pre-chorus, chorus, verse, pre-chorus, chorus, bridge, chorus, chorus. Full color is the part playing fully, paler is playing lightly.',
      },
    },
    { h: 'Typical lengths' },
    {
      list: [
        '*Intro*: 4 to 8 bars, often the chorus chords or hook.',
        '*Verse*: 8 or 16 bars.',
        '*Pre-chorus*: 4 or 8 bars.',
        '*Chorus*: 8 bars, often doubled at the end.',
        '*Bridge*: 8 bars.',
      ],
    },
    {
      p: 'Pop songs tend to reach the first chorus within the first minute. If yours takes longer, try a shorter intro, a single verse before the first chorus, or opening on the chorus.',
    },
    {
      try: [
        'Take a four-bar loop you like and lay it out as the full form above. Mute and unmute parts to match the grid.',
        'Time a song you love: how many seconds until the first chorus?',
      ],
    },
    {
      aside:
        'In Arrangement View, add a locator at the start of each section (Create menu, Add Locator) and rename it Verse, Chorus and so on. You can jump straight to any section while you build.',
      label: 'In Live',
    },
  ],

  aaba: [
    { h: 'The hook lives in A' },
    {
      p: 'AABA has no separate chorus. Instead, the title line usually sits at the start or end of each A section, so you hear it three times. The B section, called the bridge, middle eight or release, is the only real contrast, which makes it precious: it moves to new chords, often new rhythms, and leads back to the last A so that the familiar tune feels like a homecoming.',
    },
    {
      grid: {
        rows: [
          { name: 'A', hits: 'xxxxxxxxxxxxxxxx........xxxxxxxx' },
          { name: 'B', hits: '................xxxxxxxx........' },
        ],
        perBeat: 8,
        still: true,
        caption: 'Thirty-two bars, one cell per bar, shaded in eight-bar sections: A, A, B, A.',
      },
    },
    { h: 'How bridges move' },
    {
      p: 'A bridge often starts on IV, or on a chord the A sections never touched. In the jazz standard “I Got Rhythm”, the bridge is a chain of dominant 7ths falling by 5ths, each one pulling toward the next, until the last one, V7, hands the song back to A. In “Over the Rainbow”, the bridge, “Someday I’ll wish upon a star”, switches to shorter, bouncier notes before the long, soaring A returns.',
    },
    {
      roll: {
        chords: ['E3+G#3+B3+D4', 'A3+C#4+E4+G4', 'D3+F#3+A3+C4', 'G3+B3+D4+F4', 'C4+E4+G4'],
        names: ['III7 · E7', 'VI7 · A7', 'II7 · D7', 'V7 · G7', 'I · C'],
        beats: 4,
        mark: ['G#', 'C#', 'F#'],
        caption: 'The “I Got Rhythm” bridge in C, one chord per column (two bars each in the tune). Blue marks the notes outside the key, then G7 leads home.',
      },
    },
    {
      try: [
        'Sing “Over the Rainbow” and count the sections. Where does the B start?',
        'Write an eight-bar A over C Am F G, then an eight-bar B that starts on F and ends on G.',
      ],
    },
  ],

  phrases: [
    { h: 'Bars have strong and weak beats too' },
    {
      p: 'Just as beat 1 is the strongest beat of a bar, the first bar of a four-bar phrase is the strongest bar. Musicians sometimes call this *hypermeter*. It’s why a crash cymbal on bar 1 of a section sounds right, why a drum fill in bar 4 or bar 8 sounds like a signpost, and why a fill in bar 3 sounds like a mistake.',
    },
    {
      grid: {
        rows: [
          { name: '8 bars', hits: 'xoooxooo..' },
          { name: '10 bars', hits: 'xoooxooooo' },
          { name: '7 bars', hits: 'xoooxoo...' },
        ],
        perBeat: 4,
        still: true,
        caption: 'One cell per bar, shaded in fours. Full color starts a phrase. The 10-bar verse stretches its second phrase; the 7-bar verse cuts it short.',
      },
    },
    { h: 'Bending the length' },
    {
      p: 'Because listeners feel 4 and 8 without counting, a section that breaks the pattern is noticed. Adding two bars, often by holding the last chord before the chorus, makes the listener wait. Cutting one makes the next section crash in early. The Beatles’ “Yesterday” opens with a seven-bar phrase, and it sounds slightly off-balance in a way that suits the song.',
    },
    {
      p: 'In a DAW, building in blocks of 4 and 8 bars keeps fills, risers and arrangement changes landing where the ear expects them. Then break the grid on purpose, once.',
    },
    {
      try: [
        'Loop C Am F G as eight bars, then add two extra bars of G before the loop restarts.',
        'Put a drum fill in bar 4 of an eight-bar loop, then move it to bar 3 and listen to the difference.',
      ],
    },
  ],

  contrast: [
    { h: 'Change the first chord' },
    {
      p: 'A verse and chorus can use the same four chords and still sound different if they start in different places. Begin the verse on vi and it sounds shadowed and unsettled. Begin the chorus on I and it sounds like the sun coming out, even though it’s the same loop.',
    },
    {
      roll: {
        chords: ['A3+C4+E4', 'A3+C4+F4', 'G3+C4+E4', 'G3+B3+D4', '-', 'C4+E4+G4', 'B3+D4+G4', 'C4+E4+A4', 'C4+F4+A4'],
        names: ['vi · Am', 'IV · F', 'I · C', 'V · G', '', 'I · C', 'V · G', 'vi · Am', 'IV · F'],
        beats: [4, 4, 4, 4, 2, 4, 4, 4, 4],
        caption: 'Verse: Am F C G. Chorus: C G Am F. The same four chords, but the chorus starts on home.',
      },
    },
    { h: 'Change the rhythm' },
    {
      p: 'Wordy verses with quick, speech-like rhythms make long chorus notes feel huge. The reverse works too: a slow, spacious verse into a rhythmic, punchy chorus.',
    },
    {
      grid: {
        rows: [
          { name: 'Verse vocal', hits: 'xxxxxxx.xxxxxx..' },
          { name: 'Chorus vocal', hits: 'x...x.x.x.......' },
        ],
        perBeat: 2,
        caption: 'Two bars of eighths. The verse line fills almost every eighth. The chorus line uses a few long notes.',
      },
    },
    {
      p: 'In production, contrast often comes from subtraction just before the chorus: a bar with the drums cut, or a beat of silence, so the full chorus lands harder.',
    },
    {
      try: [
        'Play Am F C G as a verse and C G Am F as a chorus. Then try both starting on C, and hear the contrast vanish.',
        'Write a verse line with lots of short notes and a chorus line on the same chords with only three or four long ones.',
      ],
    },
  ],
}
