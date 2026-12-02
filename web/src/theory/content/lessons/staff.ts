import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the staff chapter's cards, by card id. */
export const staff: Lessons = {
  staff: [
    { h: 'A ladder of white keys' },
    {
      p: 'Every line and every space of the staff is one white key. Black keys don’t get their own rung; they borrow a white key’s place and add a sharp or flat in front. So the staff is the keyboard turned on its side, with only the letters drawn in.',
    },
    {
      p: 'That has a useful consequence. The *lines alone* skip every other letter, and so do the *spaces alone*. On the treble staff the lines are E G B D F, and the spaces in between are F A C E.',
    },
    {
      keys: {
        notes: ['E4', 'G4', 'B4', 'D5', 'F5'],
        caption: 'The five lines of the treble staff, on the keyboard: E4 G4 B4 D5 F5. Each line is two white keys above the last.',
      },
    },
    { h: 'Steps and skips' },
    {
      p: 'You can read a lot from the page before naming a single note. A note moving from a line to the next space is a *step*, one letter. A note moving from a line to the next line, or a space to the next space, is a *skip*, two letters. Steps look like a smooth slope; skips look like a staircase with missing treads.',
    },
    {
      roll: {
        chords: ['C4', 'D4', 'E4', 'F4', 'G4', '-', 'C4', 'E4', 'G4', 'B4', 'D5'],
        names: ['C', 'D', 'E', 'F', 'G', '', 'C', 'E', 'G', 'B', 'D'],
        beats: 1,
        caption: 'Steps, then skips. A piano roll works like a staff turned into a grid: higher is higher, and time runs left to right.',
      },
    },
    {
      p: 'Chords built by skipping letters look the same way on paper: three notes all on lines, or all in spaces, stacked like a snowman. Once you notice that, you can spot a chord at a glance.',
    },
    {
      try: [
        'Play the five treble lines on the keyboard, E G B D F, and notice that each skips one white key.',
        'Now play the four spaces, F A C E. They fill the gaps.',
        'Play C D E F G, then C E G B D. Picture the first climbing line, space, line, space, and the second climbing line, line, line.',
      ],
    },
  ],

  'treble-clef': [
    { h: 'One fixed point' },
    {
      p: 'A clef doesn’t label every line. It fixes *one*, and everything else is counted from there. The treble clef grew out of a fancy letter G, and its curl still wraps around the G line. Find the curl, and you know the second line up is G4. One step up is A, one step down is F.',
    },
    {
      keys: {
        notes: ['E4', 'G4', 'B4', 'D5', 'F5'],
        labels: ['E', 'G', 'B', 'D', 'F'],
        mark: ['G'],
        caption: 'The treble staff’s lines on the keyboard. Blue is G4, the line the clef curls around.',
      },
    },
    { h: 'What lives up here' },
    {
      p: 'The treble staff covers *E4 to F5*, the middle of most melodies. Singers, the piano’s right hand, flute, violin and trumpet all read treble clef. Guitar music is written in treble clef too, though a guitar actually sounds an octave lower than written, so the music doesn’t need a forest of ledger lines.',
    },
    {
      roll: {
        chords: ['E4', 'E4', 'F4', 'G4', 'G4', 'F4', 'E4', 'D4', 'C4', 'C4', 'D4', 'E4', 'E4', 'D4', 'D4'],
        names: ['E', 'E', 'F', 'G', 'G', 'F', 'E', 'D', 'C', 'C', 'D', 'E', 'E', 'D', 'D'],
        beats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, 0.5, 2],
        caption: '“Ode to Joy” in C. It sits low on the treble staff, between middle C and the G line, and moves almost entirely by step.',
      },
    },
    {
      p: 'Notice how little that tune moves. On paper it would hug the bottom of the staff and shift by one line or space at a time, which is exactly what makes it easy to sing.',
    },
    {
      try: [
        'Play the five treble lines, E4 G4 B4 D5 F5, saying “Every Good Boy Does Fine.”',
        'Play the spaces, F4 A4 C5 E5, saying “FACE.”',
        'Play “Ode to Joy” from the roll above, and picture each note on the staff: E on the bottom line, F in the first space, G on the curl.',
      ],
    },
  ],

  'bass-clef': [
    { h: 'The F clef' },
    {
      p: 'The bass clef began as a letter F, and its two dots still frame the F line: the fourth line up, *F3*. Everything else is counted from there. One step up is G in the space above; one step down is E in the space below.',
    },
    {
      keys: {
        notes: ['G2', 'B2', 'D3', 'F3', 'A3'],
        labels: ['G', 'B', 'D', 'F', 'A'],
        mark: ['F'],
        caption: 'The bass staff’s lines on the keyboard, G2 to A3. Blue is F3, the line between the clef’s dots.',
      },
    },
    { h: 'One ladder, split in two' },
    {
      p: 'The bass and treble staves aren’t two different systems. They’re one ladder of white keys with a single rung left out in the middle. Climb off the top of the bass staff, A3, and you reach B3, then *middle C* on its ledger line, then D4, then E4, the treble staff’s bottom line.',
    },
    {
      p: 'A handy shortcut if you already read treble: the same position on the bass staff is *two letters higher* in name. Bottom line E becomes G; bottom space F becomes A. It sounds nearly two octaves lower, but the letter trick gets you there fast.',
    },
    {
      roll: {
        chords: ['C3', 'A2', 'F2', 'G2'],
        names: ['C', 'Am', 'F', 'G'],
        beats: 4,
        caption: 'The roots of C, Am, F, G as a bass line. All four sit on the bass staff: C3 in the second space, A2 in the bottom space, F2 below the staff, G2 on the bottom line.',
      },
    },
    {
      p: 'Bass guitar, cello, tuba and the piano’s left hand all read here. Like guitar, bass guitar sounds an octave below what’s written.',
    },
    {
      try: [
        'Play the bass lines, G2 B2 D3 F3 A3, saying “Good Boys Do Fine Always.” Then the spaces, A2 C3 E3 G3: “All Cows Eat Grass.”',
        'Play the bass line above with your left hand, one note per bar, and name where each note would sit on the staff.',
        'Play A3 B3 C4 D4 E4 and say: top bass line, space, ledger line, space, bottom treble line.',
      ],
    },
  ],

  'middle-c': [
    { h: 'One note, two homes' },
    {
      p: 'The treble and bass staves are spaced so that exactly *one* note sits between them, and that note is middle C. Written just below the treble staff, it hangs on a short ledger line. Written just above the bass staff, it sits on a ledger line there. Both mean the same key on the piano.',
    },
    {
      keys: {
        notes: ['A3', 'B3', 'C4', 'D4', 'E4'],
        mark: ['C'],
        caption: 'The notes between the staves. A3 is the bass staff’s top line, B3 the space above it, C4 the ledger line, D4 the space below the treble staff, E4 its bottom line.',
      },
    },
    { h: 'Which staff gets it' },
    {
      p: 'The choice is about *which hand* plays it, and what’s easiest to read. If the right hand plays middle C as part of a melody, it goes on the treble staff. If the left hand reaches up for it in a chord, it goes on the bass staff. Notes near middle C often switch staves this way, following the hands.',
    },
    {
      roll: {
        chords: ['C3+G3', 'C4+E4+G4', 'C3+G3+C4', 'E4+G4'],
        names: ['LH', 'RH', 'LH', 'RH'],
        beats: 2,
        mark: ['C'],
        caption: 'A C chord split between two hands. In the second column the right hand plays middle C, so it’s written in treble; in the third the left hand takes it, so it’s written in bass.',
      },
    },
    {
      p: 'Middle C is also the first ledger line most readers learn. Once it’s automatic, B3 just below and D4 just above come for free.',
    },
    {
      try: [
        'Put your right thumb on middle C and your left thumb on the same key. Both hands can claim it.',
        'Play C3 and G3 with your left hand and C4 E4 G4 with your right. Then move C4 to your left hand and play E4 G4 with your right.',
        'Play B3, C4, D4 and name where each is written: just above the bass staff, on the ledger line, just below the treble staff.',
      ],
    },
  ],

  landmarks: [
    { h: 'Five notes, learned cold' },
    {
      p: 'Fluent readers don’t spell out every note. They know a few positions on sight and count from the nearest one. Five landmarks cover the whole grand staff, and three of them are Cs an octave apart: C3, C4, C5.',
    },
    {
      roll: {
        chords: ['C3', 'F3', 'C4', 'G4', 'C5'],
        names: ['C3', 'F3', 'C4', 'G4', 'C5'],
        beats: 1,
        mark: ['C'],
        caption: 'The five landmarks, low to high. C3 is the bass staff’s second space, F3 the bass clef’s line, C4 middle C, G4 the treble clef’s line, C5 the treble’s third space.',
      },
    },
    {
      p: 'Notice the Cs climb in a neat pattern: second space of the bass staff, the ledger line between, third space of the treble staff. And the other two are where the clefs themselves point.',
    },
    { h: 'Counting out from a landmark' },
    {
      list: [
        '*A4*: the space just above the G line. G4 plus one step.',
        '*D5*: the line just above the C5 space. C5 plus one step.',
        '*E3*: the space just below the F line. F3 minus one step.',
        '*A2*: the bottom space of the bass staff. C3 minus two steps.',
        '*B3*: just above the bass staff. C4 minus one step.',
      ],
    },
    {
      roll: {
        chords: ['G4', 'A4', 'B4', 'C5', 'D5', 'C5', 'B4', 'A4', 'G4'],
        names: ['G4', '+1', '+2', 'C5', '+1', 'C5', '−1', '−2', 'G4'],
        beats: 1,
        mark: ['G', 'C'],
        caption: 'A melody read by landmarks. Blue notes are known by sight; every other note is a step or two from one of them.',
      },
    },
    {
      p: 'At first you’ll count. After a few weeks the counted notes become landmarks too, and the counting fades away.',
    },
    {
      try: [
        'Play the five landmarks, C3 F3 C4 G4 C5, saying each name and its place on the staff.',
        'Pick any white key and name it by counting from the nearest landmark.',
        'Spend two minutes a day with the note namer in the staff chapter, using landmarks instead of mnemonics.',
      ],
    },
  ],
}
