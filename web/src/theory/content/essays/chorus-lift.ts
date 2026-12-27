import type { Essay } from '~/theory/content/lesson'

export const chorusLift: Essay = {
  id: 'chorus-lift',
  title: 'Why the chorus feels bigger',
  dek: 'A good chorus lands like it was always coming. That isn’t only volume. The verse holds things back, the pre-chorus builds the wait, and the chorus gives back what the verse kept.',
  minutes: 10,
  chapters: ['song-form', 'melody', 'progressions', 'cadences'],
  body: [
    {
      p: 'Play Am, F, C, G as a verse, and sing a tune around E, low in your voice. Then play the same four chords as the chorus, and sing the same tune. Nothing happens. The chorus is only more verse. Now start the chorus on C, not Am, and sing the tune higher, around G. The chorus lands. You didn’t play louder. You changed where the chorus starts and how high it sings.',
    },
    {
      p: 'A chorus feels bigger because of *contrast*: it is different from the verse in ways the ear can feel. The verse sets up what normal sounds like. The chorus breaks that, in a direction that feels like release. To see how, we need to look at the sections of a song, and the things that each one changes.',
    },
    { h: 'The parts of a song' },
    {
      p: 'Most pop songs are built from a few [sections](song-form#sections) that repeat. The *verse* tells the story, and its words change each time. The *chorus* is the main idea, and its words repeat. Many songs put a *pre-chorus* between them, a short section that leads from one to the other. Later, a *bridge* gives the song a change of view before the last chorus.',
    },
    {
      grid: {
        rows: [
          { name: 'Verse', hits: 'xxxxxxxx............' },
          { name: 'Pre-chorus', hits: '........xxxx........' },
          { name: 'Chorus', hits: '............xxxxxxxx' },
        ],
        still: true,
        caption: 'One cell per bar: an 8-bar verse, a 4-bar pre-chorus and an 8-bar chorus. The sections come in 4s and 8s, so the chorus arrives on time.',
      },
    },
    {
      p: 'The sizes matter. Sections are usually 4 or 8 bars long, and [phrases](song-form#phrases) inside them are 2 or 4 bars. After a few bars the listener feels the pattern, without counting. So when the verse ends, the ear expects something new on the next downbeat. A chorus that starts on time meets that expectation. A section that runs one bar long makes the wait felt, and the chorus lands harder when it comes.',
    },
    { h: 'Hold the home chord back' },
    {
      p: 'The strongest contrast is in the chords. Many verses avoid the home chord, I, or touch it only lightly. They start on vi or IV, or they circle between them. The music sounds unfinished. Then the chorus starts on I, and the song sounds like it is home.',
    },
    {
      roll: {
        chords: ['A2+C3+E3', 'F2+A2+C3', 'A2+C3+E3', 'F2+A2+C3', 'D3+F3+A3', 'F2+A2+C3', 'G2+B2+D3', '-', 'C3+E3+G3'],
        names: ['vi', 'IV', 'vi', 'IV', 'ii', 'IV', 'V', '', 'I'],
        mark: ['C'],
        beats: 1,
        caption: 'A verse on vi and IV, a pre-chorus that climbs to V, and the first chord of the chorus: I. The verse has a C in it, but never a C chord.',
      },
    },
    {
      p: 'This is the same pull that makes a cadence work. The pre-chorus often ends on V, a [half cadence](cadences#half): the music stops on the chord that most wants to go home. Then the chorus starts on I, and the V resolves across the line between the sections. The arrival of the chorus is a cadence. The [progressions chapter](progressions#four-chords) shows how the same four chords sound different when you start the loop on vi instead of I.',
    },
    { h: 'Sing higher' },
    {
      p: 'The second contrast is in the melody. Verse melodies often sit in the lower part of the singer’s range, close to speech, with small steps. Chorus melodies move up, often by a 4th or a 5th, with the highest note of the song near the start of the chorus or at its peak.',
    },
    {
      roll: {
        chords: ['E4', 'D4', 'C4', 'D4', 'E4', 'E4', 'D4', '-', 'G4', 'A4', 'C5', '-', 'A4', 'G4', 'E4', 'G4'],
        beats: 1,
        caption: 'A verse melody around E, low and close together. Then a chorus melody that starts on G and climbs to C, the highest note so far.',
      },
    },
    {
      p: 'A higher note takes more energy to sing. The listener hears that energy, even if the singer doesn’t sing louder. A high chorus also gives the audience a clear line to sing along with. The [contour section](melody#contour) explains why the highest note should be saved for one moment. The chorus is that moment for the whole song.',
    },
    { h: 'Change the rhythm' },
    {
      p: 'The third contrast is rhythm. A verse often has many short notes, because it carries more words: it tells the story. A chorus often has fewer, longer notes, on a few words that repeat. The change from busy to open makes the chorus feel wide.',
    },
    {
      grid: {
        rows: [
          { name: 'Verse tune', hits: 'x.xxx.xxx.xxx.x.' },
          { name: 'Chorus tune', hits: 'x.......x...x...', muted: true },
          { name: 'Kick', hits: 'x.......x.......' },
        ],
        caption: 'The rhythm of a verse tune and a chorus tune over the same kick. The verse is busy, with many syllables. The chorus has three long notes. Unmute the chorus tune to compare.',
      },
    },
    {
      p: 'The chords can change speed too. This is the *harmonic rhythm*: how often the chord changes. A verse can stay on one chord for two bars, and the chorus can change chords every bar, so it feels like it is moving forward. Or the other way: a busy verse and a chorus that holds each chord longer, so it feels like it opens out. The [contrast section](song-form#contrast) lists every kind of contrast a song can use.',
    },
    { h: 'The pre-chorus builds the wait' },
    {
      p: 'If the chorus is the release, the pre-chorus is the tension. It is usually short, two or four bars, and its job is to make the listener want the chorus. It does this in a few ways:',
    },
    {
      list: [
        '*It climbs.* The chords or the melody rise step by step, so the ear expects a top.',
        '*It ends on V.* The last chord wants to go home, and home is the first chord of the chorus.',
        '*It thins out or builds up.* The arrangement either drops away, so the chorus can come back full, or adds a layer each bar, so the chorus is the peak.',
      ],
    },
    { h: 'The last chorus has to be bigger again' },
    {
      p: 'By the last chorus, the listener has heard it two or three times, so the same chorus isn’t a surprise any more. Songs lift it one more time. Some add a harmony vocal or a new counter-melody. Some double the chorus, so it plays twice in a row. Some drop everything but the vocal for the first half, then bring the band back in. And some move the whole chorus up a step, the [truck driver’s gear change](essays/key-change). Each one is contrast again, this time with the earlier choruses.',
    },
    {
      aside: 'Listen for what drops out just before a chorus. In many songs, the drums stop for a beat or two, or the bass leaves, at the end of the pre-chorus. The gap makes the chorus sound bigger when everything comes back on the downbeat. Rock bands like the Pixies built whole songs on this: quiet verse, loud chorus.',
      label: 'Listen for',
    },
    {
      aside: 'In Arrangement View, add a locator at each section and name it: Verse, Pre, Chorus. Then mute one track for the last bar of the pre-chorus. Play from the pre-chorus locator and listen to how the chorus lands with and without the gap.',
      label: 'In Live',
    },
    {
      try: [
        'Loop Am, F, C, G for the verse. Then play C, G, Am, F for the chorus: the same chords, starting on I. Listen to the arrival.',
        'Sing a verse tune around E. Then sing the chorus tune a 5th higher, starting on G or above.',
        'Write a verse with many short words and a chorus with three long ones.',
        'Add two bars of ii and V between your verse and chorus. Stop all the parts but the chords for the last beat.',
      ],
    },
    { h: 'What to take with you' },
    {
      p: 'A chorus feels bigger because the verse holds something back and the chorus gives it back. The verse avoids the home chord, sings low, and carries many words. The pre-chorus climbs and stops on V. Then the chorus starts on I, sings higher, holds longer notes and arrives on the downbeat the form promised.',
    },
    {
      p: 'So when a chorus doesn’t lift, don’t only make it louder. Look at the verse. Take the home chord out of it, keep its melody low, and make the pre-chorus end on V. The chorus gets bigger when the song makes the listener wait for it.',
    },
  ],
}
