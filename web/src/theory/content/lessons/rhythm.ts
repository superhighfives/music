import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the rhythm chapter's cards, by card id. */
export const rhythm: Lessons = {
  beat: [
    { h: 'Tempo sets the energy' },
    {
      p: 'The same chords feel completely different at different tempos. At 60 bpm a beat lands once a second, like a clock: slow, calm, room to breathe. At 120 it’s two a second, a brisk walk. Genres tend to cluster around their own tempos, which is why a producer can often guess the style from the bpm alone.',
    },
    {
      list: [
        '*60 to 80 bpm*: ballads, slow soul, a lot of R&B.',
        '*85 to 100 bpm*: classic hip-hop, laid-back pop.',
        '*120 to 128 bpm*: house and most dance pop.',
        '*170 to 175 bpm*: drum and bass.',
      ],
    },
    {
      grid: {
        rows: [
          { name: 'Kick', hits: 'x...x...x...x...' },
          { name: 'Hi-hat', hits: 'x.x.x.x.x.x.x.x.' },
        ],
        caption: 'One bar of a dance beat. The kick lands on every beat, 1 2 3 4: the pulse made audible.',
      },
    },
    { h: 'Bars and phrases' },
    {
      p: 'Grouping beats into bars lets you count where you are. The first beat of a bar, the *downbeat*, is where chords tend to change and crash cymbals tend to hit. Bars then group into phrases, nearly always 4 or 8 bars long. A verse might be 8 bars, a chorus 8 more. Loops in a DAW are almost always 1, 2, 4 or 8 bars for the same reason.',
    },
    {
      grid: {
        rows: [
          { name: 'Crash', hits: 'x...x...' },
          { name: 'Click', hits: 'xoooxooo' },
        ],
        perBeat: 1,
        caption: 'Two bars of 4/4, one step per beat. The first beat of each bar is the downbeat: louder click, crash cymbal.',
      },
    },
    {
      try: [
        'Put on a song you know and tap your foot. Then count 1 2 3 4 along with it, and find where the 1 is: listen for a chord change or a cymbal.',
        'Count how many bars the first verse lasts. It’s very likely 8 or 16.',
        'Set a metronome to 60, then 90, then 120, and clap along to each. Notice how your body wants to move differently.',
      ],
    },
    {
      aside: 'Click the *Tap* button next to the tempo in the Control Bar in time with a song, four or more times, and Live sets its tempo to match. It’s a quick way to find a track’s bpm.',
      label: 'In Live',
    },
  ],

  values: [
    { h: 'One bar, sliced again and again' },
    {
      p: 'Every note value is a fraction of the same bar. That’s easiest to see on a step grid, where each column is a sixteenth note. A grid only shows where each note *starts*; imagine each one held until the next.',
    },
    {
      grid: {
        rows: [
          { name: 'Whole', hits: 'x...............' },
          { name: 'Half', hits: 'x.......x.......' },
          { name: 'Quarter', hits: 'x...x...x...x...' },
          { name: 'Eighth', hits: 'x.x.x.x.x.x.x.x.' },
          { name: 'Sixteenth', hits: 'xxxxxxxxxxxxxxxx' },
        ],
        caption: 'One bar of 4/4, five ways. Each row has twice as many notes as the row above, each lasting half as long.',
      },
    },
    { h: 'Busier without getting faster' },
    {
      p: 'Here’s the part that matters in a track: shorter note values make music feel *busier* without changing the tempo. A pad holding whole notes and a hi-hat playing sixteenths can share one bpm and feel like two speeds at once. Arrangers use that constantly. A common way to lift a chorus is to keep the tempo and switch the hats from eighths to sixteenths.',
    },
    {
      grid: {
        rows: [
          { name: 'Pad', hits: 'x...............' },
          { name: 'Bass', hits: 'x...x...x...x...' },
          { name: 'Hats', hits: 'x.x.x.x.x.x.x.x.' },
          { name: 'Shaker', hits: 'xoxoxoxoxoxoxoxo' },
        ],
        caption: 'Four layers, four note values, one tempo. Slow at the bottom of the mix, quick at the top.',
      },
    },
    {
      p: 'A good rule of thumb: low sounds take longer values and high sounds shorter ones. Fast low notes turn to mud; fast high notes sparkle.',
    },
    {
      try: [
        'Set a metronome to 80. Clap once per click (quarters), then twice (eighths), then four times (sixteenths). The click never changes.',
        'Hold one note for a whole bar while tapping quarter notes with your other hand.',
        'Program the four-layer grid above in any drum machine or DAW, then mute layers one at a time and listen to the energy drop.',
      ],
    },
    {
      aside: 'In the MIDI Note Editor, Cmd+1 (Ctrl+1 on Windows) narrows the grid and Cmd+2 (Ctrl+2) widens it, so you can draw sixteenths or whole notes without fighting the snap.',
      label: 'In Live',
    },
  ],

  counting: [
    { h: 'A name for every slot' },
    {
      p: 'Counting aloud gives every sixteenth in the bar its own syllable. Once each slot has a name, any rhythm can be said, and anything you can say you can play. The numbers always land on the beat; the *&* lands exactly halfway; the *e* and *a* fill the quarters in between.',
    },
    {
      grid: {
        rows: [
          { name: '1 2 3 4', hits: 'x...x...x...x...' },
          { name: '&', hits: '..x...x...x...x.' },
          { name: 'e, a', hits: '.x.x.x.x.x.x.x.x' },
        ],
        caption: 'Where each syllable falls in a bar. Numbers on the beats, “&” halfway, “e” and “a” in between: 1 e & a 2 e & a…',
      },
    },
    { h: 'Reading a rhythm by counting' },
    {
      p: 'To read a rhythm, count the full sixteenths in your head and say aloud only the syllables that get a note. Take the rhythm below. Say “*1 & (2) & 3 e & a 4*”, whispering the 2 in brackets, and you’ve played it. The steady count underneath is what keeps the fast notes on beat 3 from rushing.',
    },
    {
      grid: {
        rows: [
          { name: 'Count', hits: 'o...o...o...o...' },
          { name: 'Rhythm', hits: 'x.x...x.xxxxx...' },
        ],
        caption: 'Counted “1 & (2) & 3 e & a 4”. Two eighths, a lone “&”, four sixteenths, a quarter.',
      },
    },
    {
      p: 'Drummers and producers think this way all the time. “Snare on 2 and 4, kick on 1 and the & of 2” is a complete description of a beat.',
    },
    {
      try: [
        'Set a metronome to 70 and say “1 & 2 & 3 & 4 &” evenly over it for four bars. Then “1 e & a 2 e & a…”.',
        'Clap the rhythm in the second grid while saying the count. Slow it down until it’s easy, then speed up.',
        'Tap a pattern on the table and try to say its count. Then hand it to a friend as words and see if they can play it back.',
      ],
    },
  ],

  rests: [
    { h: 'Silence makes the groove' },
    {
      p: 'Most of what makes a rhythm feel good is where it *doesn’t* play. A bass line that hits every eighth note sounds like a sewing machine. Take a few notes away and the ones left start to bounce, because each one now has room around it.',
    },
    {
      grid: {
        rows: [
          { name: 'Kick', hits: 'x.......x.......' },
          { name: 'Busy', hits: 'x.x.x.x.x.x.x.x.', sound: 'bass' },
          { name: 'Sparse', hits: 'x.....x.x.....x.', sound: 'bass', muted: true },
        ],
        caption: 'Two bass parts over the same kick. The second plays half as many notes and grooves twice as hard.',
      },
    },
    { h: 'Rests set up hits' },
    {
      p: 'A rest right before a strong beat makes that beat land harder. Bands use this all the time: everybody stops for a beat or two at the end of a section, and the next downbeat hits like a door slamming. In electronic music the same trick is the drop, where everything cuts out and then returns.',
    },
    {
      grid: {
        rows: [
          { name: 'Kick', hits: 'x...x...x.......x...x...x...x...' },
          { name: 'Snare', hits: '....x...............x.......x...' },
          { name: 'Crash', hits: '................x...............' },
        ],
        caption: 'Two bars. The band drops out for beat 4 of the first bar, then the crash marks the next downbeat, count 5 on the grid. Count through the silence and that 1 feels enormous.',
      },
    },
    {
      p: 'The key word is *count*. A rest isn’t a pause in the music; the beat keeps going and you have to know exactly where you are when it ends. Whispering the silent counts is how most players learn it.',
    },
    {
      try: [
        'Clap on beats 1 and 3 only, whispering “2” and “4” in the gaps.',
        'Clap “1 & (2 &) 3 & (4 &)”: four claps, with silence where the brackets are.',
        'Play a C on every eighth for a bar, then play only the first, fourth, fifth and eighth of them. Compare the two.',
      ],
    },
  ],

  dots: [
    { h: 'Long, then short' },
    {
      p: 'A dotted quarter is one and a half beats, so the note after it starts on the *&* of the next beat. That’s why the dotted-quarter-eighth pair feels like it’s leaning forward: the short note arrives off the beat and tips you into the next one. Count it “1 (2) & 3 (4) &”.',
    },
    {
      grid: {
        rows: [
          { name: 'Count', hits: 'o...o...o...o...' },
          { name: 'Rhythm', hits: 'x.....x.x.....x.' },
        ],
        caption: 'Dotted quarter, eighth, twice. Six sixteenths, then two: the eighth lands on the “&” of 2 and the “&” of 4.',
      },
    },
    {
      p: 'On a step grid, dots are easy to count. A quarter is four sixteenth steps, so a dotted quarter is six. An eighth is two, so a dotted eighth is three. A dotted half is twelve, which happens to be a whole bar of 3/4.',
    },
    { h: 'The rhythm under modern pop' },
    {
      p: 'Fill a bar with two dotted quarters and one plain quarter and you get *3 + 3 + 2* eighths. This pattern, often called the *tresillo*, comes from Afro-Cuban music and runs underneath reggaeton, dancehall and a huge amount of modern pop. It’s the same bar of eight eighths as a straight beat, just grouped unevenly, and that unevenness is what makes it move.',
    },
    {
      grid: {
        rows: [
          { name: 'Straight', hits: 'x.x.x.x.' },
          { name: '3+3+2', hits: 'x..x..x.', muted: true },
        ],
        perBeat: 2,
        caption: 'One bar in eighths. Top: four quarters. Bottom: dotted quarter, dotted quarter, quarter. The middle hit lands on the “&” of 2, off the beat.',
      },
    },
    {
      try: [
        'Clap the dotted rhythm in the first grid while counting “1 (2) & 3 (4) &” out loud.',
        'Tap the 3+3+2 pattern on a table, counting eighths: “1 2 3 1 2 3 1 2”.',
        'Play a C bass note on the 3+3+2 rhythm, then change to F for a bar. It already sounds like a song.',
      ],
    },
  ],
}
