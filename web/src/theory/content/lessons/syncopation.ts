import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the syncopation chapter's cards, by card id. */
export const syncopation: Lessons = {
  syncopation: [
    { h: 'Strong and weak, all the way down' },
    {
      p: 'Syncopation only works because the beat has a ranking. In 4/4, beat 1 is strongest, then beat 3, then beats 2 and 4. Below those come the eighth-note “&”s, and below them the sixteenths. Your body keeps this ranking without thinking. A syncopated note lands on a weak spot and, crucially, nothing new lands on the strong spot right after it. The note rings through where the ear expected a hit, and that’s the push you feel.',
    },
    {
      roll: {
        chords: ['C4', 'D4', 'E4', 'G4', '-', 'C4', 'D4', 'E4', 'G4'],
        names: ['1', '2', '3', '4', '', '1', '&1', '&2', '&3'],
        beats: [1, 1, 1, 1, 1, 0.5, 1, 1, 1.5],
        caption: 'The same four notes twice. First on the beats. Then each note after the first comes in half a beat early and rings across the next beat.',
      },
    },
    { h: 'In a beat' },
    {
      p: 'Drums show it plainly. A kick on 1 and 3 marches. Move the second kick to the & of 2 and the bar starts to lean and bounce, even though the snare and hi-hat haven’t changed. Most of the groove in pop, funk and hip hop comes from where the kick and bass sit against a steady snare.',
    },
    {
      grid: {
        rows: [
          { name: 'Hi-hat', hits: 'x.x.x.x.x.x.x.x.' },
          { name: 'Snare', hits: '....x.......x...' },
          { name: 'Kick, straight', hits: 'x.......x.......' },
          { name: 'Kick, syncopated', hits: 'x.....x...x.....', muted: true },
        ],
        perBeat: 4,
        caption: 'One bar of sixteenths. The straight kick hits 1 and 3. The syncopated one hits 1, the & of 2 and the & of 3, skipping beat 3 entirely.',
      },
    },
    {
      p: 'Melodies do the same thing. Singers rarely put every syllable on the beat. They land a word just before it, the way speech naturally runs, and the line comes alive.',
    },
    {
      try: [
        'Tap your foot on every beat and clap the first rhythm in the roll, then the second. Keep the foot steady.',
        'Program the grid with the straight kick, then swap in the syncopated one.',
        'Sing a line of a song you know and notice which words land before the beat.',
      ],
    },
  ],

  'off-beats': [
    { h: 'The beat you don’t play' },
    {
      p: 'Off-beats only make sense against a beat, so something else usually holds it: a kick drum, a bass, a foot. Then the off-beat part fills the gaps between, and the two lock together like gears. Take away the beat and an off-beat pattern simply sounds like it’s on the beat, half a beat late.',
    },
    {
      roll: {
        chords: ['-', 'C4+E4+G4', '-', 'C4+E4+G4', '-', 'F4+A4+C5', '-', 'F4+A4+C5'],
        names: ['', '&', '', '&', '', '&', '', '&'],
        beats: 0.5,
        drone: 'C3',
        caption: 'Chord stabs only on the &s, the ska and reggae chop. The held low note stands in for the bass that keeps the beat.',
      },
    },
    { h: 'Off-beats in dance music' },
    {
      p: 'House and disco put the kick on every beat, four on the floor, and the open hi-hat on every &. The hat opens and closes between kicks, which is the “tss” in “boom-tss”. Trance and some techno put the *bass* on the off-beats too, so kick and bass never collide, and the low end pumps.',
    },
    {
      grid: {
        rows: [
          { name: 'Kick', hits: 'x...x...x...x...' },
          { name: 'Clap', hits: '....x.......x...' },
          { name: 'Open hat', hits: '..x...x...x...x.' },
          { name: 'Bass', hits: '..x...x...x...x.' },
        ],
        perBeat: 4,
        caption: 'A house bar. Kick on every beat, clap on 2 and 4, and the open hat and the bass both on the &s.',
      },
    },
    {
      p: 'Off-beat parts also help a mix. Sounds that don’t start at the same moment as the kick don’t fight it for space, which is why off-beat bass and kick sound so clean together.',
    },
    {
      try: [
        'Tap your foot on the beat and clap only between taps, for a full minute.',
        'Program four-on-the-floor kick, then add an open hat on the &s.',
        'Play C to F chord stabs on the &s over a held low C.',
      ],
    },
  ],

  'three-three-two': [
    { h: 'Why uneven groups groove' },
    {
      p: 'Eight eighth notes split evenly, 4 + 4 or 2 + 2 + 2 + 2, put every accent on a beat. Split them 3 + 3 + 2 and the middle accent lands on the & of 2, off the beat, while the first and last stay on 1 and 4. So the pattern is anchored at both ends and syncopated in the middle. It feels stable and restless at once, and it loops perfectly.',
    },
    {
      grid: {
        rows: [
          { name: 'Tresillo', hits: 'x..x..x.' },
          { name: 'Beat', hits: 'o.o.o.o.' },
        ],
        perBeat: 2,
        caption: 'One bar of eighths. The tresillo hits 1, the & of 2 and 4. Only the first and last line up with the beat.',
      },
    },
    { h: 'Where it hides' },
    {
      list: [
        '*Rock and roll and pop*: the bass or kick on 1, the & of 2 and 4.',
        '*Son clave*: a tresillo bar followed by a bar with hits on 2 and 3.',
        '*Reggaeton’s dembow*: the tresillo squeezed into each half bar, in sixteenths.',
        '*Dance and pop synths*: stretched to sixteen sixteenths as 3 + 3 + 3 + 3 + 2 + 2.',
      ],
    },
    {
      grid: {
        rows: [
          { name: 'Kick', hits: 'x...x...x...x...' },
          { name: 'Snare', hits: '...x..x....x..x.' },
        ],
        perBeat: 4,
        caption: 'The dembow. Kick on every beat, and the kick plus snare spell out 3 + 3 + 2 in each half of the bar.',
      },
    },
    {
      p: 'Try it on a bass line. Play C on the tresillo, all three hits, over a straight hi-hat, and a plain root note becomes a groove.',
    },
    {
      try: [
        'Count “1 2 3, 1 2 3, 1 2” out loud and clap on each 1. Then tap the beat with your foot at the same time.',
        'Program a kick on the tresillo, with a snare on 2 and 4.',
        'Play a bass line on the same three hits: C, C, then G on the last one.',
      ],
    },
    {
      aside:
        'Live 12’s Euclidean generator spreads hits as evenly as possible across a number of steps. Ask for 3 hits in 8 steps and you get the tresillo, though you may need to rotate the pattern so a hit lands on 1.',
      label: 'In Live',
    },
  ],

  anticipation: [
    { h: 'Arriving early' },
    {
      p: 'When a chord change lands on the & of 4, the new chord sounds over the last half-beat of the old bar and then *holds through* the downbeat. Nothing new happens on beat 1, even though beat 1 is where the ear expects the change. The drums still mark it, so you feel the downbeat without hearing the chord change there. That small mismatch is what pulls the music forward.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+F4+A4', 'C4+E4+A4', 'B3+D4+G4'],
        names: ['I · C', 'IV · F', 'vi · Am', 'V · G'],
        beats: [3.5, 4, 4, 4.5],
        caption: 'Four bars of C F Am G. Every change after the first arrives on the & of 4, half a beat before its bar, and holds over the bar line.',
      },
    },
    { h: 'Who pushes' },
    {
      p: 'The whole band doesn’t have to push. If the chords and bass push together, the hit sounds tight and deliberate, a common sound in pop and rock. If only the chords push while the bass waits for 1, the feel is softer and more layered. Drums usually keep the downbeat, often with a crash, so the listener never loses the bar.',
    },
    {
      grid: {
        rows: [
          { name: 'Chords', hits: 'x......x.......x' },
          { name: 'Kick', hits: 'x...x...x...x...' },
          { name: 'Snare', hits: '..x...x...x...x.' },
        ],
        perBeat: 2,
        caption: 'Two bars of eighths. The chords push on the & of 4 in each bar, while kick and snare stay on the beats.',
      },
    },
    {
      p: 'In MIDI, a pushed chord should *start* on the & of 4 and keep sounding into the next bar. A common mistake is to cut it off at the bar line and retrigger it on 1, which loses the effect.',
    },
    {
      try: [
        'Loop C F Am G with each change on beat 1. Then move every change half a beat earlier.',
        'Push only the bass, then only the chords, then both. Listen to how the feel changes.',
        'Sing a line from a song and land its first word half a beat before the bar.',
      ],
    },
  ],

  swing: [
    { h: 'How much swing' },
    {
      p: 'Swing is a matter of degree. Split each beat in three and put the second eighth on the third part, and you have *triplet swing*, a 2:1 ratio: the classic jazz and shuffle feel. Push it further toward 3:1 and it gets jerky and dotted. Pull it back toward even and it gets subtle, a lilt more than a lope. Faster tempos usually swing less, because there isn’t time for a big long-short.',
    },
    {
      grid: {
        rows: [
          { name: 'Beat', hits: 'x..x..x..x..' },
          { name: 'Swung 8ths', hits: 'x.xx.xx.xx.x' },
        ],
        perBeat: 3,
        caption: 'One bar with each beat split in three. Swung eighths play the first and third part of each beat: long, short.',
      },
    },
    {
      p: 'DAW and drum-machine swing controls usually show a percentage: 50% is straight, about 66% is triplet swing, 75% is dotted. Many grooves sit somewhere between 54% and 62%.',
    },
    { h: 'Swing in the drums' },
    {
      p: 'The jazz ride pattern is the swing feel in one line: a hit on each beat, with the swung & added after 2 and 4. The hi-hat closes on 2 and 4 underneath. In hip hop and house, swing is usually applied to *sixteenths* instead, which makes a busy hat pattern bounce without changing the tempo feel.',
    },
    {
      grid: {
        rows: [
          { name: 'Ride', hits: 'x..x.xx..x.x' },
          { name: 'Hi-hat', hits: '...x.....x..' },
        ],
        perBeat: 3,
        caption: 'The swing ride: ding, ding-a, ding, ding-a. The hi-hat pedal closes on 2 and 4.',
      },
    },
    {
      try: [
        'Say “doo-ba doo-ba doo-ba doo-ba” evenly, then long-short. That’s swing.',
        'Program straight eighth-note hats, then raise the swing amount slowly from 50% and stop where it feels best.',
        'Play the 12-bar blues in C with a swung left hand.',
      ],
    },
    {
      aside:
        'Drag a groove from the browser’s Grooves onto a clip to swing it. In the Groove Pool, the Timing amount sets how far the notes move toward the groove, and Commit in the clip writes it into the notes for good.',
      label: 'In Live',
    },
  ],

  feel: [
    { h: 'Ahead, behind, on top' },
    {
      p: 'The differences are tiny: often 10 to 30 milliseconds. You don’t hear them as early or late. You hear a mood. A snare a few milliseconds behind the hi-hat sounds heavy and relaxed, the classic laid-back hip hop and neo-soul feel. A hat pushing slightly ahead sounds eager and bright. What matters is that each part sits in a *consistent* place, so the offsets add up to a feel rather than sounding like mistakes.',
    },
    { h: 'Ghost notes and accents' },
    {
      p: 'A *ghost note* is a very quiet hit, felt more than heard. Funk drummers scatter them on the snare between the backbeats, so the snare part moves in sixteenths without crowding the big hits on 2 and 4. Accents work the same way in reverse: a hi-hat pattern with louder notes on the beats and softer ones between has a shape, where a flat one just ticks.',
    },
    {
      grid: {
        rows: [
          { name: 'Hi-hat', hits: 'x.o.x.o.x.o.x.o.' },
          { name: 'Snare', hits: '..o.x..o.o..x..o' },
          { name: 'Kick', hits: 'x.....x...x.....' },
        ],
        perBeat: 4,
        caption: 'A funk bar in sixteenths. Full hits in full color, quiet ones paler: the snare ghosts between its backbeats, and the hi-hat accents each beat.',
      },
    },
    { h: 'Feel is not randomness' },
    {
      p: 'Humanize or random-timing tools nudge each note by a different amount. That sounds sloppy, not soulful, because real players are consistent: the same drummer lays back on every snare. Better ways to get feel: play the part in and quantize only partway, move a whole part a few milliseconds, or vary velocity in a pattern rather than at random.',
    },
    {
      try: [
        'Program the grid above with ghost notes at low velocity. Then mute them and hear what disappears.',
        'Move the whole snare part 15 ms late. Then 15 ms early.',
        'Record a part by hand and quantize it at 50% instead of 100%.',
      ],
    },
    {
      aside:
        'Each track has a Track Delay in the mixer, in milliseconds. A positive value plays the track later and a negative value earlier, which is a quick way to lay a snare back without touching the notes.',
      label: 'In Live',
    },
  ],
}
