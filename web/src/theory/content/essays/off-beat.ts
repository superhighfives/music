import type { Essay } from '~/theory/content/lesson'

export const offBeat: Essay = {
  id: 'off-beat',
  title: 'Why the off-beat makes you move',
  dek: 'Put the hi-hat on the beat and a rhythm marches. Move it halfway between and the same rhythm dances. The difference is a small surprise, and your body answers it by moving.',
  minutes: 11,
  chapters: ['rhythm', 'meter', 'syncopation'],
  body: [
    {
      p: 'Tap a kick drum on the table on every beat: one, two, three, four. Now add a hi-hat with your other hand, on the same beats. It sounds like a march, solid and square, the kind of thing you walk to. Keep the kick going and move the hi-hat so it lands *between* the kicks, halfway from one to the next. Nothing else changed: the same tempo, the same number of hits. But now it bounces, and it’s hard not to nod along.',
    },
    {
      grid: {
        rows: [
          { name: 'Kick', hits: 'x.x.x.x.' },
          { name: 'Hi-hat, on', hits: 'x.x.x.x.' },
          { name: 'Hi-hat, off', hits: '.x.x.x.x', muted: true },
        ],
        perBeat: 2,
        caption: 'One bar, two steps to a beat. The kick with the first hi-hat row is a march. Keep the kick and swap to the second row, and the hi-hat moves between the beats.',
      },
    },
    {
      p: 'Play the grid to hear it on drums. You can hear the same thing on a piano, too. Play a low C and a C chord together on every beat, then split them: the low note on the beat and the chord on the “&” between. It’s the oldest trick in dance music, from the oom-pah of a polka to the chop of a ska guitar. To see why such a small move does so much, we need to see what your body is doing while it listens.',
    },
    {
      roll: {
        chords: ['C3+C4+E4+G4', 'C3+C4+E4+G4', 'C3+C4+E4+G4', 'C3+C4+E4+G4', 'C3', 'C4+E4+G4', 'C3', 'C4+E4+G4', 'C3', 'C4+E4+G4', 'C3', 'C4+E4+G4'],
        names: ['1', '2', '3', '4', '1', '&', '2', '&', '3', '&', '4', '&'],
        beats: [1, 1, 1, 1, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
        caption: 'Two bars of C. In the first, bass and chord land together on every beat. In the second, the bass keeps the beat and the chord moves to the “&”s.',
      },
    },
    { h: 'Your body is already counting' },
    {
      p: 'When music has a steady pulse, you don’t just hear it, you start to predict it. Within a few beats your foot is tapping *before* each beat arrives, not after it. That’s the [beat](rhythm#beat): an expectation, running a little ahead of the sound, of when the next thing will happen. It’s why a drummer who drags by a fraction is so easy to feel, and why a band that’s tight sounds like one body.',
    },
    {
      p: 'This prediction is the key to everything that follows. A rhythm that lands exactly where you expect confirms the count, and confirmation feels steady and calm. A rhythm that lands somewhere else asks you to notice. Groove lives in the space between those two.',
    },
    { h: 'Not every beat is equal' },
    {
      p: 'Your prediction has more detail than “a beat every so often”. In 4/4 it also knows which beats matter most. Beat 1 is the [strongest](meter#strong-weak), where chords change and phrases start. Beat 3 comes next, then 2 and 4. Below the beats come the “&”s halfway between them, and below those the sixteenths. Each level down is weaker, and each one is only heard as weak because of the levels above it.',
    },
    {
      grid: {
        rows: [
          { name: 'Bar', hits: 'x...............', sound: 'tick' },
          { name: 'Half bar', hits: 'x.......x.......', sound: 'tick' },
          { name: 'Beats', hits: 'x...x...x...x...', sound: 'tick' },
          { name: '“&”s', hits: 'x.x.x.x.x.x.x.x.', sound: 'tick' },
          { name: 'Sixteenths', hits: 'xxxxxxxxxxxxxxxx', sound: 'tick' },
        ],
        caption: 'The ranking in a bar of 4/4. The more rows a step is marked in, the stronger it is. Beat 1 is marked in all five. The sixteenths between the “&”s are marked in only one. Every row is the same click, so the stronger a step, the louder it sounds.',
      },
    },
    {
      p: 'So “off the beat” is a precise idea. A hit is off the beat when it lands on a weaker spot than the ones around it, *and* nothing new arrives on the strong spot after it. That second part matters. A note on the “&” followed by a hit on the next beat is just a quick note. A note on the “&” followed by silence on the beat is a [syncopation](syncopation#syncopation): the ear expected something on the strong spot, got it early, and the strong spot itself stays empty.',
    },
    { h: 'The backbeat: a surprise everyone agrees on' },
    {
      p: 'Start with the most familiar groove in pop and rock. The kick plays the strong beats, 1 and 3. The snare plays the weak ones, 2 and 4, and it plays them *loud*. That’s the backbeat. By the ranking, beats 2 and 4 should be the quiet ones. Putting the loudest drum there turns the order upside down, and the whole bar rocks between the kick’s weight and the snare’s crack.',
    },
    {
      grid: {
        rows: [
          { name: 'Hi-hat', hits: 'x.x.x.x.x.x.x.x.' },
          { name: 'Snare', hits: '....x.......x...' },
          { name: 'Kick', hits: 'x.......x.......' },
        ],
        caption: 'The backbeat. Kick on 1 and 3, snare on 2 and 4, hi-hat on every beat and every “&”.',
      },
    },
    {
      p: 'The backbeat is so common now that it hardly feels like a surprise. But listen to a crowd clapping along. Clap on 1 and 3 and you’re at a march or a polka. Clap on 2 and 4 and you’re at a gig. The clap is the same; only its place in the ranking moved. Even a surprise this familiar still shifts the weight, and that shift is what makes a body sway rather than step.',
    },
    { h: 'Between the beats' },
    {
      p: 'The hi-hat in the opening went further. It left the beats altogether and moved to the [off-beats](syncopation#off-beats), the “&”s. Now the kick and the hat never land together. They take turns, beat and off-beat, like two gears that mesh. Each hit of the kick sets up a prediction, and before the next one arrives, the hat fills the gap.',
    },
    {
      p: 'That’s why off-beat parts are everywhere you dance. Disco and house put the kick on every beat and an open hi-hat on every “&”, the “tss” in “boom-tss”. Ska and reggae put the guitar on the “&”s and leave the beat to the bass and drums. Trance puts the bass on the “&”s, so kick and bass never collide. In each case one part holds the beat and another lives in the gaps. The body follows both: down with the beat, up with the off-beat. That up and down is bouncing.',
    },
    { h: 'Arriving early' },
    {
      p: 'Off-beats don’t have to be a steady pattern. A single note or chord moved to an off-beat does the same work in a smaller way. The most common move is the [anticipation](syncopation#anticipation): a chord that belongs on beat 1 arrives half a beat early, on the “&” of 4 in the bar before, and rings across the bar line.',
    },
    {
      roll: {
        chords: ['C3+C4+E4+G4', 'F3+A3+C4+F4', 'C3+C4+E4+G4', 'F3+A3+C4+F4'],
        names: ['C', 'F', 'C', 'F, early'],
        beats: [4, 4, 3.5, 4.5],
        caption: 'C to F twice. The first time, F arrives on beat 1. The second time, it comes in on the “&” of 4, half a beat early, and holds over the bar line.',
      },
    },
    {
      p: 'Play the two versions one after the other. The first is correct and a little flat. The second leans forward, as if the song couldn’t wait. Your prediction said “the change comes on 1”; it came sooner, and beat 1 itself passed with nothing new on it. Singers do this constantly, landing a word just before the beat the way speech naturally runs. Songwriters call it a push, and a chorus full of pushes feels like it’s running downhill.',
    },
    { h: 'The surprise needs something to surprise' },
    {
      p: 'If off-beats make you move, why not put everything off the beat? Try it. Tap only the off-beat hi-hat from the opening grid, with no kick, and keep going for a few bars. Before long it stops sounding off the beat at all. Your body quietly moves the count, so the hat becomes the beat, half a beat later than before. Then it’s just a march again.',
    },
    {
      grid: {
        rows: [
          { name: 'Kick', hits: 'x...x...x...x...' },
          { name: 'Open hat', hits: '..x...x...x...x.' },
        ],
        caption: 'Four on the floor with an off-beat open hat. Listen to both, then take the kick away and hear only the hat for a few bars. Listen for when it stops feeling off.',
      },
    },
    {
      p: 'This is why every groove keeps some anchor. A kick on the beat, a bass note on 1, a foot, a crowd clapping on 2 and 4: something has to keep confirming the count, so the parts that leave it can be heard as leaving. Musicians talk about [feel](syncopation#feel) as something between the grid lines, and it is, but feel only exists because the grid lines are there. Too little syncopation and the music marches. Too much, with no anchor, and the ear finds a new beat and it marches again, just later.',
    },
    {
      try: [
        'Tap the opening grid: kick with one hand, the on-beat hi-hat with the other. Then switch the hi-hat to the off-beats. Notice when you start to nod.',
        'Clap along to any song you like, first on 1 and 3, then on 2 and 4.',
        'Play the C and F roll, then play it again pushing F early. Try pushing a different chord in a progression you know.',
        'Tap the off-beat hat with no kick and count how many bars before it turns into the beat.',
      ],
    },
    { h: 'What to take with you' },
    {
      p: 'A steady pulse turns your body into a predictor: it knows where the next beat is, and which beats matter most. Notes that land where it expects keep the count. Notes that land on a weaker spot, with nothing new on the strong one after, are a small surprise, and you fill the gap by moving. The backbeat flips the ranking, off-beats live in the gaps, and anticipations arrive early. All of them need something holding the beat, because the surprise needs something to surprise. When a part sounds stiff, keep the anchor and move one thing off the beat.',
    },
  ],
}
