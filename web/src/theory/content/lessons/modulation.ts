import type { Lessons } from '~/theory/content/lesson'

/** Lessons for the modulation chapter's cards, by card id. */
export const modulation: Lessons = {
  what: [
    { h: 'Visiting versus moving in' },
    {
      p: 'The difference between a secondary dominant and a modulation is mostly *time*. A visit brings in a new note for a chord or two, then the old key takes over again. A move brings in a new note and keeps it, until the old key’s version of that note starts to sound wrong.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+D4+F#4+A4', 'B3+D4+G4', 'B3+D4+F4+G4', 'C4+E4+G4', '-', 'C4+E4+G4', 'C4+D4+F#4+A4', 'B3+D4+G4', 'C4+E4+G4', 'C4+D4+F#4+A4', 'B3+D4+G4'],
        names: ['C', 'D7', 'G', 'G7', 'C', '', 'C', 'D7', 'G', 'C', 'D7', 'G'],
        beats: [2, 2, 2, 2, 4, 1, 2, 2, 2, 2, 2, 4],
        mark: ['F#'],
        caption: 'First a visit: F♯ appears in D7, then G7 brings F back and we’re home in C. Then a move: F♯ keeps returning, F never does, and G becomes the new home.',
      },
    },
    { h: 'How the ear decides' },
    {
      list: [
        '*The new note sticks.* F♯ once is color. F♯ every bar is a new key signature.',
        '*A cadence lands on the new tonic*, ideally more than once.',
        '*Old chords change jobs.* In the second half of the figure, C is no longer home. It sounds like IV of G.',
      ],
    },
    { h: 'Why composers do it' },
    {
      p: 'A new key is a new light on the same material. In a classical sonata, the second theme arrives in the dominant key, so the return of the tonic later feels like a homecoming. In songs, a bridge in a new key gives contrast before the last chorus. In film, a key change can follow a scene change or a turn in the story without a single new instrument.',
    },
    {
      try: [
        'Play the figure’s first half, then the second. In the second, stop on the last G and notice that it feels finished.',
        'Play the second half again, then add a plain C at the end. It sounds like IV now, not like home.',
      ],
    },
  ],

  'close-keys': [
    { h: 'One note apart' },
    {
      p: 'Going around the circle of fifths changes one note at a time. C to G raises F to *F♯*. C to F lowers B to *B♭*. Every other note stays put, so most of the old key’s chords are still available in the new one and the move sounds natural.',
    },
    {
      keys: {
        notes: ['G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F#5', 'G5'],
        labels: ['1', '2', '3', '4', '5', '6', '7', '1'],
        mark: ['F#'],
        caption: 'G major: C major’s notes with F raised to F♯. One changed key, one step around the circle.',
      },
    },
    {
      keys: {
        notes: ['F4', 'G4', 'A4', 'Bb4', 'C5', 'D5', 'E5', 'F5'],
        labels: ['1', '2', '3', '4', '5', '6', '7', '1'],
        mark: ['Bb'],
        caption: 'F major: C major’s notes with B lowered to B♭. One step the other way.',
      },
    },
    { h: 'Why the minors count' },
    {
      p: 'A minor uses exactly C major’s notes, so it’s the closest key of all. E minor shares G’s notes and D minor shares F’s, so they’re one note away too. That gives five neighbors: *G, F, Am, Em, Dm*. Notice they’re also the five major and minor chords of C besides C itself. The closely related keys are the keys of the chords you already use.',
    },
    { h: 'Where pieces go' },
    {
      p: 'Major-key pieces most often move to *V*, the brightest neighbor. Minor-key pieces most often move to the *relative major*, A minor to C. Pop bridges like *IV* or *vi*, which feel like a softer room in the same house.',
    },
    {
      try: [
        'Play the C major scale, then the G major scale. Listen for the one note that changes.',
        'Loop C, Am, D7, G, then D7, G, C, D7, G. You’ve moved one step around the circle.',
        'Do the same toward F: C, Dm, C7, F, then B♭, C7, F.',
      ],
    },
  ],

  pivot: [
    { h: 'Finding the pivots' },
    {
      p: 'List the chords of both keys and look for the overlap. C major has C, Dm, Em, F, G, Am, B°. G major has G, Am, Bm, C, D, Em, F♯°. They share four: *C, Em, G and Am*. Any of them can be a pivot.',
    },
    {
      p: 'The best pivot is one that is a *predominant* in the new key, because predominants lead naturally to V. Am is ii in G and C is IV in G, so both flow straight into D7. Em, vi in G, works but takes longer to point anywhere.',
    },
    { h: 'A second example: C to A minor' },
    {
      p: 'To move to the relative minor, find a chord that is a predominant there. Dm is ii in C and *iv* in A minor. Reach it in C, then follow it with E7, the V7 of A minor. The G♯ is the only new note, and it tells the ear where home is now.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+F4+A4', 'D4+F4+A4', 'B3+D4+E4+G#4', 'C4+E4+A4', 'D4+F4+A4', 'B3+D4+E4+G#4', 'C4+E4+A4'],
        names: ['C · I', 'F · IV', 'Dm · ii = iv', 'E7 · V7', 'Am · i', 'Dm · iv', 'E7 · V7', 'Am · i'],
        beats: [2, 2, 2, 2, 4, 2, 2, 4],
        mark: ['G#'],
        caption: 'C major into A minor through Dm, which is ii of C and iv of A minor. The cadence is played twice to make the new key stick.',
      },
    },
    { h: 'Why it sounds seamless' },
    {
      p: 'At the moment of the pivot, nothing unusual has happened: Dm is a perfectly ordinary chord in C. The listener only realizes a door has opened one chord later. That’s why pivot modulations are the workhorse of hymns, chorales and classical pieces, and why a pop song can drift into its relative minor for a bridge without anyone noticing the seam.',
    },
    {
      try: [
        'Write out the chords of C and of F, and circle the ones they share.',
        'Use one as a pivot: C, Am, Dm, C7, F. Which chord did the pivoting?',
        'Play the figure, then try Em as the pivot from C to G: C, Em, Am, D7, G.',
      ],
    },
  ],

  direct: [
    { h: 'When to just jump' },
    {
      p: 'A direct modulation is a deliberate bump. It works best where the listener expects a fresh start anyway: the downbeat of a chorus, the start of a bridge, after a drum fill, a breath or a bar of silence. A jump in the middle of a phrase sounds like a mistake. The same jump at a section boundary sounds like a choice.',
    },
    {
      roll: {
        chords: ['C4+E4+G4', 'C4+F4+A4', 'B3+D4+G4', 'C4+E4+G4', '-', 'Eb4+G4+Bb4', 'Eb4+Ab4+C5', 'D4+F4+Bb4', 'Eb4+G4+Bb4'],
        names: ['C · I', 'F · IV', 'G · V', 'C · I', '', 'E♭ · I', 'A♭ · IV', 'B♭ · V', 'E♭ · I'],
        beats: [2, 2, 2, 2, 2, 2, 2, 2, 4],
        mark: ['Eb', 'Ab', 'Bb'],
        caption: 'A section in C, a beat of silence, then the next section starts straight in E♭. No preparation, just a clear I–IV–V–I in the new key.',
      },
    },
    { h: 'Making it land' },
    {
      list: [
        '*Start the new section on the new I*, with the root in the bass. Don’t make the ear guess.',
        '*Cadence soon.* A V–I in the new key in the first few bars confirms the move.',
        '*Let the melody use the new notes early*, so the change is in the tune as well as the chords.',
      ],
    },
    { h: 'Near and far' },
    {
      p: 'Jumping to the relative minor or major is the gentlest version, since no notes change at all: a verse in A minor and a chorus in C is a classic pairing. Jumps to keys a 3rd away, like C to E♭ or C to A♭, sound bold and bright. Jumps by a tritone, C to F♯, sound like a different world. Film scores cut keys this way along with the picture: a hard cut to a new scene, a hard change of key.',
    },
    {
      try: [
        'Play the figure, then replace the E♭ section with the same chords in D, in A♭ and in F♯.',
        'Rank them from smoothest to most startling.',
        'Try each jump again with no silence before it, and hear how much the gap helps.',
      ],
    },
  ],

  'truck-driver': [
    { h: 'Why it works' },
    {
      p: 'Raising everything by a step does two things at once. The whole song gets brighter, since higher pitches sound more energetic. And the singer has to push harder in a higher range, so the voice itself gets more intense. The listener knows the chorus by now, so the lift is the only new information, and it hits hard.',
    },
    { h: 'Up a half step, smoothly' },
    {
      p: 'The usual hinge is the *V7 of the new key*, played as the last chord before the lift. To go from C up to D♭, that’s A♭7. It sounds strange for a moment in C, then resolves exactly the way your ear wants, into the new tonic.',
    },
    {
      roll: {
        chords: ['C4+F4+A4', 'B3+D4+G4', 'C4+E4+G4', 'C4+Eb4+Gb4+Ab4', 'Db4+F4+Ab4'],
        names: ['F · IV', 'G · V', 'C · I', 'A♭7 · V7 of D♭', 'D♭ · new I'],
        beats: [2, 2, 4, 4, 8],
        mark: ['Eb', 'Gb', 'Ab', 'Db'],
        caption: 'The chorus ends in C, A♭7 points at D♭, and the last chorus starts a half step higher. C rises to D♭ and G♭ falls to F, a V7–I in the new key.',
      },
    },
    { h: 'Variations' },
    {
      list: [
        '*Whole step up* with no hinge at all, straight after a drum fill. Blunt and effective.',
        '*A bar of the new V* held, often with the band dropping out, then the chorus crashes in.',
        '*Again and again.* Beyoncé’s “Love on Top” climbs a half step four times in a row near the end, turning the trick into the point of the song.',
      ],
    },
    {
      try: [
        'Play C, F, G, C, then A♭7, then D♭, G♭, A♭, D♭. The same progression, lifted a half step.',
        'Try the whole-step version: C, F, G, C, then A7 into D, G, A, D.',
        'Sing the last line of a chorus you know, then sing it again a half step higher.',
      ],
    },
    {
      aside:
        'To audition a lift on a finished arrangement, select the last chorus’s MIDI notes and press the up arrow: each press moves them a semitone, and Shift with the arrow moves an octave. For audio, the Transpose control in Clip View does the same, and Complex Pro warping keeps a voice more natural. Leave the drum clips alone.',
      label: 'In Live',
    },
  ],

  'common-tone': [
    { h: 'One note, two meanings' },
    {
      p: 'C is the root of C major. It’s also the 3rd of A♭ major, the 5th of F major and F minor, and the 7th of D7. When you hold C while the chord changes, the note doesn’t move but its *meaning* does. The ear follows the held note across the gap, even into a key that shares almost nothing else with C.',
    },
    {
      roll: {
        chords: ['E4+G4+C5', 'Eb4+Ab4+C5', 'F4+Ab4+C5', 'Eb4+G4+Bb4+Db5', 'Eb4+Ab4+C5'],
        names: ['C · I', 'A♭ · new I', 'Fm · vi', 'E♭7 · V7', 'A♭ · I'],
        beats: [4, 4, 2, 2, 4],
        mark: ['C'],
        caption: 'C held on top while the harmony slides from C major to A♭ major. Fm and E♭7 then confirm the new key with a cadence.',
      },
    },
    { h: 'Where to go from C' },
    {
      p: 'Any major or minor chord that contains your held note is a possible door. Holding C, you can reach *A♭* (C is its 3rd), *A minor* (its 3rd again), *F minor* (its 5th) or *C minor*. Holding E instead, you can slide from C to *E major*, where E becomes the root. The farther the new key, the more magical the effect.',
    },
    { h: 'How it’s used' },
    {
      p: 'This is the move behind many film cues that drift somewhere strange without a bump: a horn or a high string note sustains while the floor shifts under it. In songs, a singer can hold a long note at the end of a chorus while the band changes key beneath. In electronic music, a sustained pad note or a resonant synth tone does the same job across a drop.',
    },
    {
      try: [
        'Hold C with one finger. Under it, play C, then A♭, then Fm, then E♭7, then A♭.',
        'Hold E and play C, then E major, then B7, then E. A new key a major 3rd up.',
        'Pick any note, list three chords that contain it, and move between them while it sounds.',
      ],
    },
  ],
}
