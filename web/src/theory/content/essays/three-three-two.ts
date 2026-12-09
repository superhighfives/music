import type { Essay } from '~/theory/content/lesson'

export const threeThreeTwo: Essay = {
  id: 'three-three-two',
  title: 'Why 3 + 3 + 2 feels like it’s tumbling forward',
  dek: 'Split a bar of eight into three, three and two, and it leans, rolls and falls into the next bar. The bar hasn’t changed length. The tumble comes from how the notes are grouped against the beat.',
  minutes: 11,
  chapters: ['syncopation', 'meter', 'rhythm'],
  body: [
    {
      p: 'Count eight eighth notes, “1 & 2 & 3 & 4 &”, and clap on the first and the fifth: four and four. It’s square and steady, like a clock. Now clap on the first, the fourth and the seventh instead: three, three and two. The bar is exactly as long as before, and you’re still clapping only three times. But the claps seem to roll, and the last one comes sooner than you expect, so you fall into the next bar rather than arriving at it.',
    },
    {
      grid: {
        rows: [
          { name: '4 + 4', hits: 'x...x...' },
          { name: '3 + 3 + 2', hits: 'x..x..x.', muted: true },
          { name: 'Beat', hits: 'o.o.o.o.' },
        ],
        perBeat: 2,
        caption: 'One bar of eight eighth notes. Hear the first row, then the second, over the beat. 4 + 4 lands on beats 1 and 3. 3 + 3 + 2 lands on 1, the “&” of 2, and 4.',
      },
    },
    {
      p: 'That rhythm is the *tresillo*, from the Spanish for “three”, and it’s one of the most widely used rhythms in the world. It’s in Cuban son and the habanera, in New Orleans piano and early rock and roll bass lines, in reggaeton, and under a huge share of modern pop. Here it is on a piano, first in fours, then in threes, threes and a two.',
    },
    {
      roll: {
        chords: ['C3+C4', 'C3+C4', 'C3+C4', 'C3+C4', 'C3+C4', 'C3+C4', 'C3+C4', 'C3+C4', 'C3+C4', 'C3+C4'],
        names: ['1', '3', '1', '3', '1', '&2', '4', '1', '&2', '4'],
        beats: [2, 2, 2, 2, 1.5, 1.5, 1, 1.5, 1.5, 1],
        caption: 'Two bars of 4 + 4, then two bars of 3 + 3 + 2. In the tresillo each note lasts a dotted quarter, a dotted quarter, then a quarter.',
      },
    },
    {
      p: 'Written out, the tresillo is two [dotted](rhythm#dots-ties) quarter notes and a quarter: one and a half beats, one and a half, then one. To see why that uneven split feels so different from an even one, we need to see what grouping does to your sense of the beat.',
    },
    { h: 'Grouping makes the meter' },
    {
      p: 'Your ear doesn’t hear a run of equal notes as a flat line. It groups them, and the first note of each group feels like a beat. Take six eighth notes. Accent every second one and you hear three groups of two: 3/4, a waltz. Accent every third one and you hear two groups of three: 6/8, a lilt. The notes are identical. The grouping alone decides the [meter you hear](meter#three-or-six).',
    },
    {
      grid: {
        rows: [
          { name: '2 + 2 + 2', hits: 'x.x.x.' },
          { name: '3 + 3', hits: 'x..x..', muted: true },
        ],
        perBeat: 2,
        caption: 'The same six eighth notes, grouped two ways. In twos they make three beats, 3/4. In threes they make two, 6/8.',
      },
    },
    {
      p: 'That’s a lot of power for an accent to have. And it means a rhythm can do something sly: group the notes one way while the bar is counted another. The beat keeps saying “twos”. The rhythm says “threes”. The two disagree, and you can hear the disagreement.',
    },
    { h: 'A pattern that breaks' },
    {
      p: 'In 4/4, the beat groups eighth notes in twos, with the [strong beats](meter#strong-weak) on 1 and 3. The tresillo starts on 1, agreeing with the beat. Then it plays a group of three, and the second accent lands on the “&” of 2, off the beat. It plays another group of three, and you start to expect a third, and a fourth: a new pattern running against the beat.',
    },
    {
      p: 'Follow that expectation. The third accent lands where the pattern says, on the seventh eighth note, which is beat 4. If that group were three long as well, the next accent would come on the tenth, past the bar line, on the “&” of 1 in the next bar. The tresillo doesn’t go there. It cuts the last group short, two instead of three, and the next accent lands on beat 1 of the next bar, half a beat *sooner* than the pattern promised. That’s the tumble. You were braced for one more step, and the floor arrived early.',
    },
    {
      p: 'So the tresillo is anchored at both ends and loose in the middle. It meets the beat on 1, leaves it for the [off-beat](essays/off-beat) on the “&” of 2, comes back on 4, and then lands early on the next 1. It’s a [syncopation](syncopation#syncopation) that lasts the whole bar instead of one note, and it resolves only when the bar ends, which is why it loops so well. Each ending is the start of the next fall.',
    },
    { h: 'Against a steady kick' },
    {
      p: 'Dance music makes the disagreement plain by putting a kick on every beat, four on the floor, and laying the tresillo over the top. The kick counts in twos all bar. The tresillo agrees with it on 1 and 4 and pulls away onto the “&” of 2 in between. The Charleston, the dance craze of the 1920s, keeps just the first two hits, three then five, so it hops and then glides.',
    },
    {
      grid: {
        rows: [
          { name: 'Kick', hits: 'x...x...x...x...' },
          { name: 'Tresillo', hits: 'x.....x.....x...' },
          { name: 'Charleston', hits: 'x.....x.........', muted: true },
        ],
        caption: 'One bar of sixteenths. The kick on every beat, the tresillo on 1, the “&” of 2 and 4, and the Charleston on 1 and the “&” of 2 only.',
      },
    },
    {
      p: 'The same idea scales down. Count sixteen sixteenth notes in a bar and group them 3 + 3 + 3 + 3 + 4. Now four groups of three roll against the beat before the long last group catches it up. The accents land on 1, a sixteenth before beat 2, on the “&” of 2, a sixteenth after beat 3, and then on beat 4, where the long last group lets the beat catch up. Synth riffs in house and pop use this constantly, and so do drummers playing fills.',
    },
    {
      grid: {
        rows: [
          { name: 'Kick', hits: 'x...x...x...x...' },
          { name: '3 + 3 + 3 + 3 + 4', hits: 'x..x..x..x..x...' },
        ],
        caption: 'One bar of sixteenths grouped 3 + 3 + 3 + 3 + 4. The accents only meet the kick on 1 and 4.',
      },
    },
    {
      p: 'There’s a whole family here, all built the same way: groups of three running against a beat that counts in twos, and a shorter or longer group at the end to bring the two back together. The [3 + 3 + 2 lesson](syncopation#three-three-two) has more of the family, including the son clave and reggaeton’s dembow.',
    },
    { h: 'Under a song' },
    {
      p: 'Put the tresillo in the bass and chords of a song and the whole thing starts to move. Here’s the most familiar loop in pop, from the [four-chord essay](essays/four-chords), starting on its minor chord, with each chord played on the tresillo instead of held for the bar. The chords and notes are the same as ever. The rhythm alone turns a ballad into something you could dance to.',
    },
    {
      roll: {
        chords: ['A2+A3+C4+E4', 'A2+A3+C4+E4', 'A2+A3+C4+E4', 'F2+A3+C4+F4', 'F2+A3+C4+F4', 'F2+A3+C4+F4', 'C3+G3+C4+E4', 'C3+G3+C4+E4', 'C3+G3+C4+E4', 'G2+G3+B3+D4', 'G2+G3+B3+D4', 'G2+G3+B3+D4'],
        names: ['Am', '', '', 'F', '', '', 'C', '', '', 'G', '', ''],
        beats: [1.5, 1.5, 1, 1.5, 1.5, 1, 1.5, 1.5, 1, 1.5, 1.5, 1],
        caption: 'Am, F, C and G, vi–IV–I–V in C, one chord a bar, each played on the tresillo: 1, the “&” of 2, and 4.',
      },
    },
    {
      p: 'Listen for where your body leans. Most people nod on 1 and then feel pulled through the bar, landing hard on the next chord. That pull is the short last group. Change any one of the three hits back onto the beat and the pull goes, and with it most of the energy.',
    },
    {
      try: [
        'Tap a steady beat with your foot and clap 4 + 4, then 3 + 3 + 2, for a minute each. Notice where the claps feel strongest.',
        'Clap six eighth notes in twos, then in threes, and hear 3/4 turn into 6/8.',
        'Play the chord roll, then play the same chords on beats 1 and 3 only. Compare.',
        'Hum a bass line you know and listen for 3 + 3 + 2. It’s often there in pop, funk and rock and roll.',
      ],
    },
    { h: 'What to take with you' },
    {
      p: 'Your ear groups notes, and the first of each group feels like a beat. In 4/4 the beat groups eighth notes in twos. The tresillo groups them three, three and two: it meets the beat on 1 and 4, leaves it on the “&” of 2, and cuts the last group short so the next bar arrives sooner than its own pattern predicted. The bar never changes. The tumble is the mismatch between how the notes are grouped and where the beats fall, held for a whole bar and resolved only when the next one starts. Groups of three against a beat of two, with a short or long group to finish, are a whole family of grooves.',
    },
  ],
}
