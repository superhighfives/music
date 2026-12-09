import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the meter chapter's cards, by card id. */
export const meter: Lessons = {
  'strong-weak': [
    { h: 'Where the weight comes from' },
    {
      p: 'A strong beat isn’t always louder. It’s strong because things *happen* there: the chord changes, the bass plays a new note, the kick drum lands, the crash cymbal rings. Your ear notices where events cluster and hears those beats as heavy. Beat 1 gets the most, beat 3 gets some, and 2 and 4 get the least.',
    },
    {
      grid: {
        rows: [
          { name: 'Crash', hits: 'x...............' },
          { name: 'Kick', hits: 'x.......x.......' },
          { name: 'Hi-hat', hits: 'x...x...x...x...' },
        ],
        caption: 'One bar of 4/4. The crash marks beat 1, the kick marks 1 and 3, and the weak beats, 2 and 4, get only the hi-hat.',
      },
    },
    { h: 'Chords change on strong beats' },
    {
      p: 'Harmony follows the same map. Chords almost always change on beat 1, and when there are two chords to a bar, the second arrives on beat 3. Move a change to beat 2 and it sounds early, as if someone stumbled. That’s sometimes exactly what a songwriter wants, but it only works because the strong beats are expected.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'A3+C4+E4', 'A3+C4+F4', 'B3+D4+G4', 'C4+E4+G4'],
        names: ['C', 'Am', 'F', 'G', 'C'],
        beats: [2, 2, 2, 2, 4],
        caption: 'Two chords to a bar, changing on beats 1 and 3, then C held for a full bar. The changes land on the strong beats.',
      },
    },
    {
      p: 'Melodies lean on strong beats too. The important notes of a tune, often the chord tones, tend to fall on 1 and 3, with passing notes in between.',
    },
    {
      try: [
        'Count “1 2 3 4” over a metronome and say the 1 louder: “*ONE* two three four.” Then add a slight push on 3.',
        'Play the progression above, changing chords on 1 and 3. Then try changing on 2 and 4 instead, and hear it trip.',
        'Put on any song and listen for where the chords change. Count to find the beat.',
      ],
    },
  ],

  'time-signature': [
    { h: 'Two numbers, two jobs' },
    {
      p: 'A time signature looks like a fraction but doesn’t act like one. The top says *how many*; the bottom says *of what*. Here are the ones you’ll meet most:',
    },
    {
      list: [
        '*4/4*: four quarter-note beats. Most pop, rock, hip-hop and dance music.',
        '*3/4*: three quarter-note beats. Waltzes and a lot of folk.',
        '*2/4*: two quarter-note beats. Marches and polkas.',
        '*2/2*, or cut time: two half-note beats. Fast music that would be busy to count in four.',
        '*6/8*: six eighth notes, felt as two beats of three.',
        '*12/8*: twelve eighth notes, felt as four beats of three. Slow blues and ballads.',
      ],
    },
    { h: 'Same beats, different bars' },
    {
      p: 'The top number decides where bar lines fall, and so where the strong beats go. Take twelve steady beats. Group them in fours and you get three bars of 4/4, each starting with a heavy 1. Group the same twelve in threes and you get four bars of 3/4, and the music sways instead of marches. Nothing changed but where the weight lands.',
    },
    {
      grid: {
        rows: [
          { name: 'In 4/4', hits: 'xoooxoooxooo' },
          { name: 'In 3/4', hits: 'xooxooxooxoo', muted: true },
        ],
        perBeat: 1,
        caption: 'Twelve beats, one step each. The bright cells mark the first beat of each bar: three bars of four, or four bars of three.',
      },
    },
    {
      p: 'The bottom number is about how the music is written more than how it sounds. 2/2 and 4/4 bars last the same time; 2/2 just asks you to feel two big beats instead of four small ones.',
    },
    {
      try: [
        'Clap twelve even beats, accenting every fourth: *1* 2 3 4 *1* 2 3 4 *1* 2 3 4.',
        'Clap the same twelve, accenting every third: *1* 2 3 *1* 2 3 *1* 2 3 *1* 2 3. Notice how the feel changes.',
        'Look up the sheet music of a song you know and find its time signature before the first note.',
      ],
    },
    {
      aside: 'The song’s time signature sits in the Control Bar, next to the tempo; type 3/4 or 6/8 there. To change meter partway through, right-click the scrub area above the Arrangement and choose Insert Time Signature Change.',
      label: 'In Live',
    },
  ],

  'three-four': [
    { h: 'Oom-pah-pah' },
    {
      p: 'The waltz shows 3/4 at its clearest. The bass plays on beat 1, alone and low; the chord answers on beats 2 and 3, higher and lighter. *Oom-pah-pah, oom-pah-pah.* One heavy beat and two light ones give the music a turning, swaying motion, which is why people dance in circles to it.',
    },
    {
      roll: {
        chords: ['C3', 'C4+E4+G4', 'C4+E4+G4', 'G2', 'B3+D4+F4', 'B3+D4+F4', 'G2', 'B3+D4+F4', 'B3+D4+F4', 'C3', 'C4+E4+G4', 'C4+E4+G4'],
        names: ['1', '2', '3', '1', '2', '3', '1', '2', '3', '1', '2', '3'],
        beats: 1,
        caption: 'Four bars of waltz: C, G7, G7, C. Bass note on 1, chord on 2 and 3.',
      },
    },
    { h: 'Three beyond the waltz' },
    {
      p: '“Happy Birthday” is in 3/4, and it starts *before* beat 1: “Hap-py” is a pickup on beat 3, and “birth” lands on the downbeat. Billy Joel’s “Piano Man” is a waltz too. Modern drummers play 3/4 with the same shape as oom-pah-pah: kick on 1, snare or hi-hat on the light beats.',
    },
    {
      grid: {
        rows: [
          { name: 'Kick', hits: 'x.....x.....' },
          { name: 'Snare', hits: '..x.x...x.x.' },
          { name: 'Hi-hat', hits: 'x.x.x.x.x.x.' },
        ],
        perBeat: 2,
        caption: 'Two bars of 3/4 in eighths, counted 1 to 6 across both. Kick on each downbeat, snare on the two light beats.',
      },
    },
    {
      p: 'Because every bar starts with the same heavy beat after only two light ones, 3/4 has a pull that 4/4 doesn’t. It feels like it keeps circling back.',
    },
    {
      try: [
        'Play the waltz from the roll: a low note with your left hand, then the chord twice with your right.',
        'Sing “Happy Birthday” and clap on every beat 1. You’ll clap on “birth”, “you”, “birth” and “you”.',
        'Take a four-beat drum loop and delete the last beat of every bar. Hear it turn into a lopsided waltz.',
      ],
    },
  ],

  compound: [
    { h: 'Two beats, each split in three' },
    {
      p: 'In 6/8 you count six eighths but feel two beats, on 1 and 4. Each beat is a dotted quarter long and splits into three, not two. That three-way split is what *compound* means, and it’s where the lilt comes from: the music rolls rather than ticks.',
    },
    {
      grid: {
        rows: [
          { name: 'Beat', hits: 'x..x..x..x..' },
          { name: 'Eighths', hits: 'xooxooxooxoo' },
        ],
        perBeat: 3,
        caption: 'Two bars of 6/8. Each shaded group of three is one beat, so the grid counts four beats across two bars.',
      },
    },
    {
      p: 'Compare it with 3/4, which has the same six eighths in a bar. There, the eighths go in pairs and you feel three beats. Same notes, opposite grouping.',
    },
    {
      grid: {
        rows: [
          { name: 'Beat', hits: 'x.x.x.x.x.x.' },
          { name: 'Eighths', hits: 'xoxoxoxoxoxo' },
        ],
        perBeat: 2,
        caption: 'Two bars of 3/4. Six eighths a bar again, but grouped in pairs: three beats a bar, six across both.',
      },
    },
    { h: 'Where you hear it' },
    {
      p: 'Irish jigs are in 6/8. So is the Animals’ “House of the Rising Sun”, with its rolling arpeggios. Slow it down and double it up into 12/8 and you get the slow blues and the old doo-wop ballad, where every beat swings in three. Even in 4/4, a *shuffle* or triplet hi-hat borrows this feel.',
    },
    {
      try: [
        'Count “1 2 3 4 5 6” over and over, stamping your foot only on 1 and 4.',
        'Clap the long-short pattern “quarter, eighth” on each beat: “1 (2) 3, 4 (5) 6.” That’s the rocking-boat rhythm.',
        'Clap six even eighths in pairs (3/4), then in threes (6/8), and hear the grouping flip.',
      ],
    },
    {
      aside: 'To program a 12/8 or shuffle feel inside a 4/4 project, press Cmd+3 (Ctrl+3 on Windows) in the MIDI Note Editor to switch to a triplet grid, so each beat splits into three.',
      label: 'In Live',
    },
  ],

  backbeat: [
    { h: 'The basic rock beat' },
    {
      p: 'Meter says beats 2 and 4 are weak. The backbeat puts the loudest, sharpest sound in the kit right there. That tension, weight on 1 and 3 from the kick and snap on 2 and 4 from the snare, is what makes a groove push forward instead of plodding.',
    },
    {
      grid: {
        rows: [
          { name: 'Hi-hat', hits: 'x.x.x.x.x.x.x.x.' },
          { name: 'Snare', hits: '....x.......x...' },
          { name: 'Kick', hits: 'x.......x.......' },
        ],
        caption: 'The most common drum beat in the world. Kick on 1 and 3, snare on 2 and 4, hi-hat on every eighth.',
      },
    },
    {
      p: 'Dance music keeps the backbeat and adds more weight: in house, the kick hits all four beats, and a clap doubles the snare on 2 and 4.',
    },
    { h: 'Half time' },
    {
      p: 'Move the snare from 2 and 4 to beat 3 only and the same tempo feels *half as fast*. That’s half time. Trap and a lot of modern hip-hop sit at around 140 bpm but feel like 70, because the snare only comes once a bar while the hi-hats race above. Producers switch into half time for a breakdown, then back to the full backbeat for the payoff.',
    },
    {
      grid: {
        rows: [
          { name: 'Hi-hat', hits: 'xxxxxxxxxxxxxxxx' },
          { name: 'Snare', hits: '........x.......' },
          { name: 'Kick', hits: 'x.....x.......x.' },
        ],
        caption: 'A half-time bar. The snare lands only on beat 3, so each bar feels like one long beat, even with sixteenth hats above.',
      },
    },
    {
      try: [
        'Put on a pop or rock song and clap on 2 and 4. Then try 1 and 3 and notice how stiff it feels.',
        'Tap the rock beat on a table: right hand eighth notes, left hand on 2 and 4, foot on 1 and 3.',
        'Program the rock beat, then move the snare to beat 3 only. Same tempo, half the feel.',
      ],
    },
  ],
}
