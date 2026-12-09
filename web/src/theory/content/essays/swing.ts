import type { Essay } from '~/theory/content/lesson'

const third = 1 / 3
const twoThirds = 2 / 3

/** A bar of eight eighth notes, played even. */
const straight = [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]
/** The same bar, swung: each pair long-short, two thirds and one third of the beat. */
const swung = [twoThirds, third, twoThirds, third, twoThirds, third, twoThirds, third]

export const swing: Essay = {
  id: 'swing',
  title: 'What swing actually is',
  dek: 'Jazz, blues and shuffles are written in plain eighth notes and played long-short. No note is added or taken away. Every second one just arrives later, and that one change is the whole of swing.',
  minutes: 11,
  chapters: ['rhythm', 'meter', 'syncopation'],
  body: [
    {
      p: 'Play the roll below. It’s the same short tune twice, eight notes to a bar. The first time, the notes are even, each one half a beat long. The second time, they go in pairs, long-short, long-short, as if the tune had started to limp, or to strut. Every note is the same pitch as before, in the same order. Every note on a beat lands exactly where it did. The only thing that moved is the note between the beats: it arrives a little later.',
    },
    {
      roll: {
        chords: ['C4', 'E4', 'G4', 'A4', 'Bb4', 'A4', 'G4', 'E4', 'C4', 'E4', 'G4', 'A4', 'Bb4', 'A4', 'G4', 'E4'],
        names: ['1', '&', '2', '&', '3', '&', '4', '&', '1', '&', '2', '&', '3', '&', '4', '&'],
        beats: [...straight, ...swung],
        caption: 'A blues line twice. In the first bar the eighth notes are even. In the second they’re swung: the note on each beat is held longer, and the “&” comes in late and short.',
      },
    },
    {
      p: 'That change, and nothing else, is swing. It sounds like a whole style, with its own era and its own clothes, but on paper the two bars are identical. Jazz charts are written in plain eighth notes, with a word at the top that tells the player not to play them as written. To see what the player does instead, we need to look at how a beat gets divided.',
    },
    { h: 'Two to a beat' },
    {
      p: 'Counting eighth notes, you split each beat in half: “1 & 2 & 3 & 4 &”. The number lands on the beat and the “&” lands exactly halfway to the next one. That’s how the [book counts](rhythm#counting) everything smaller than a beat, and it’s how most pop, rock and dance music is played: *straight*.',
    },
    {
      grid: {
        rows: [
          { name: 'Beat', hits: 'x.x.x.x.' },
          { name: 'Eighths', hits: 'xxxxxxxx' },
        ],
        perBeat: 2,
        caption: 'Straight eighths. Two steps to each beat, and the “&” sits exactly halfway between.',
      },
    },
    {
      p: 'In the [off-beat essay](essays/off-beat), the “&” was where the groove lived: the hi-hat between the kicks, the chord between the bass notes. Swing keeps the “&” but asks a new question about it. Not *whether* to play between the beats, but *when*.',
    },
    { h: 'Three to a beat' },
    {
      p: 'Now split each beat in three instead: “1 trip-let 2 trip-let”. Those are triplets, three even notes in the time of one beat. Play the first and the third of each three, and leave out the middle one. What you hear is a long note, two thirds of the beat, then a short one, one third. That is swing. The “&” has moved from halfway through the beat to two thirds of the way through.',
    },
    {
      grid: {
        rows: [
          { name: 'Beat', hits: 'x..x..x..x..' },
          { name: 'Triplets', hits: 'xxxxxxxxxxxx', muted: true },
          { name: 'Swing', hits: 'x.xx.xx.xx.x' },
        ],
        perBeat: 3,
        caption: 'Three steps to each beat. The swing row plays the first and last of every three, so each pair is long-short: two thirds of the beat, then one third.',
      },
    },
    {
      p: 'This is why swing feels lopsided in a pleasant way. A straight beat splits into two equal halves and sits still. A swung beat splits into a long part and a short part, so the short note always seems to be hurrying towards the next beat. It leans forward. Every beat gets a small run-up, and a run-up on every beat is what makes people walk with a bounce.',
    },
    { h: 'Swing written out' },
    {
      p: 'If swing is really triplets, why not just write triplets? Sometimes music does. A time signature like 12/8 splits each of four beats into three, the same way [6/8](meter#compound) splits each of two. Write a shuffle in 12/8, playing the first and last of every three, and you’ve written swing out in full. Blues players call it a *shuffle* when the swung pairs run all the way through, usually on the hi-hat or the piano’s left hand.',
    },
    {
      grid: {
        rows: [
          { name: 'Hi-hat', hits: 'x.xx.xx.xx.x' },
          { name: 'Snare', hits: '...x.....x..' },
          { name: 'Kick', hits: 'x.....x.....' },
        ],
        perBeat: 3,
        caption: 'A shuffle in 12/8: four beats, each split in three. Kick on 1 and 3, snare on 2 and 4, and the hi-hat on the first and last of every three.',
      },
    },
    {
      p: 'Most swung music isn’t written that way, though. It would be clumsy to read and, more importantly, it would be wrong: the triplet is a good map of swing, but players don’t stay on it, and writing it out would fix in place something that’s meant to move. Below is the shuffle on a piano, the left hand of a boogie-woogie, set exactly on the triplet.',
    },
    {
      roll: {
        chords: ['C3+G3', 'C3+G3', 'C3+A3', 'C3+A3', 'C3+G3', 'C3+G3', 'C3+A3', 'C3+A3'],
        names: ['1', '&', '2', '&', '3', '&', '4', '&'],
        beats: swung,
        caption: 'The boogie-woogie left hand, rocking between C–G and C–A, swung: a blues shuffle. Played straight, the same notes are rock and roll piano.',
      },
    },
    { h: 'Swing is a dial' },
    {
      p: 'Straight eighths split the beat 50:50. Triplet swing splits it about 67:33. Nothing stops you from setting it anywhere between, or past. Drum machines and music software have a *swing* control for exactly this, usually a percentage: 50% is straight, about 67% is the triplet, and the settings in between are where a great deal of hip hop and house sits. Just a little swing loosens a beat without making it sound like jazz.',
    },
    {
      roll: {
        chords: ['C4', 'G4', 'C4', 'G4', 'C4', 'G4', 'C4', 'G4'],
        names: ['50:50', '', '60:40', '', '67:33', '', '75:25', ''],
        beats: [0.5, 0.5, 0.6, 0.4, twoThirds, third, 0.75, 0.25],
        caption: 'One pair of notes per beat, swung harder each beat: straight, a light swing, triplet swing, and the dotted rhythm, three quarters and one quarter.',
      },
    },
    {
      p: 'The last setting, 75:25, is a [dotted](rhythm#dots-ties) eighth and a sixteenth, which is something you *can* write exactly. Listen to how different it sounds: snappy and jerky, more like a march with a skip in it than a swing. That’s another reason swing isn’t written as dotted rhythms. The real thing lives between straight and dotted, closest to the triplet, and moves around inside that range.',
    },
    {
      p: 'Players set the dial by feel, and one thing that turns it is tempo. At a slow tempo there’s room in each beat, and the long-short gets wide and lazy. As the tempo rises, the pairs squeeze closer to even, until at very fast tempos swung eighths are nearly straight and the swing lives mostly in which notes are accented. So the same tune swings differently at a ballad and at a burn.',
    },
    { h: 'Where the “&” lands' },
    {
      p: 'Swing is usually filed under style: jazz, blues, rockabilly, the shuffle. It’s better to think of it as a setting, a choice about where the second note of each beat lands. The [syncopation chapter](syncopation#swing) gives the rule of thumb, long-short, about two thirds and one third. This essay has been the reasons behind it: the beat split in three, the dial between straight and dotted, and the player’s hand on it.',
    },
    {
      p: 'Once you hear swing as a setting, you hear it everywhere. A drummer leans the hi-hat a little late and a pop song relaxes. A producer nudges a swing control up a few points and a loop stops sounding programmed. A bass player sits just behind the beat and the whole band settles. That last one isn’t swing exactly, but it’s the same idea: [feel](syncopation#feel) is where notes land around the grid, not just on it. Swing is the most famous version of a choice every rhythm makes.',
    },
    {
      try: [
        'Play the first roll, then sing the tune both ways without it. Notice which notes you change.',
        'Count “1 trip-let 2 trip-let” out loud and clap only on the numbers and the “let”s. That’s swing.',
        'Tap the 12/8 shuffle grid on a table, then tap it again counting four beats rather than twelve.',
        'If you have a drum machine or a DAW, set a hi-hat on every eighth and turn the swing from 50% up to 75%. Stop where it feels best.',
      ],
    },
    { h: 'What to take with you' },
    {
      p: 'Straight eighths split the beat in half. Swing splits it in three and plays the first and last parts, so each pair is long-short and every beat gets a run-up. That’s why swung music is written in plain eighths and played otherwise, why a shuffle can be written out in 12/8, and why it isn’t written as dotted rhythms, which are too sharp. Swing is a dial from 50:50 to the triplet and beyond, set by feel and by tempo. It isn’t a style; it’s a decision about when the “&” arrives.',
    },
  ],
}
