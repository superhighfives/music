import type { Chapter } from '~/theory/content/types'

export const borrowedChords: Chapter = {
  id: 'borrowed-chords',
  title: 'Borrowed chords',
  summary: 'Mixing major and minor: ♭VI, ♭VII and iv in a major key.',
  minutes: 20,
  cards: [
    {
      id: 'mixture',
      kind: 'concept',
      title: 'Borrowing from the parallel minor',
      body: [
        'A major key can borrow chords from its *parallel minor*, the minor key on the same tonic. C major can borrow from C minor.',
        'The borrowed chords bring in minor’s lowered notes, *♭3, ♭6 and ♭7*, for a moment of shadow in a bright key.',
      ],
    },
    {
      id: 'minor-four',
      kind: 'pattern',
      title: 'The minor iv',
      body: ['In C major, F becomes *Fm*. Play *I–IV–iv–I*, C F Fm C, and listen to A fall to A♭ and then to G. It’s one of the most wistful moves in pop.'],
    },
    {
      id: 'flat-seven',
      kind: 'pattern',
      title: '♭VII',
      body: ['In C major, *B♭*. The ♭VII chord gives a confident, rock sound: *I–♭VII–IV–I*, C B♭ F C. It replaces the leading tone with a ♭7, so it comes home without the usual tug.'],
    },
    {
      id: 'flat-six',
      kind: 'pattern',
      title: '♭VI–♭VII–I',
      body: ['In C major, *A♭ B♭ C*: two borrowed major chords climbing by whole step into the tonic. It’s a big, triumphant ending, heard all over film and game music.'],
    },
    {
      id: 'flats',
      kind: 'tip',
      title: 'Reading ♭VI and ♭VII',
      body: ['The flat in ♭VI means the chord is built on the *lowered* 6th of the major scale. In C major, the 6th is A, so ♭VI is built on A♭: A♭ C E♭.'],
    },
    {
      id: 'picardy',
      kind: 'concept',
      title: 'The Picardy third',
      body: ['Borrowing works the other way too. A piece in a minor key can end on a *major* tonic chord, raising the 3rd for a last, bright surprise. It’s called a Picardy third.'],
    },
  ],
  check: [
    {
      prompt: 'Which chord is the borrowed iv in C major?',
      options: ['F', 'Fm', 'F♯m', 'Fdim'],
      answer: 1,
      why: 'In C minor, the chord on F is F A♭ C: F minor. Borrowed into C major, it’s iv.',
    },
    {
      prompt: 'Which chord is ♭VII in C major?',
      options: ['B', 'Bm', 'B♭', 'B°'],
      answer: 2,
      why: 'Lower the 7th of C major, B, to B♭, and build a major chord on it: B♭ D F.',
    },
    {
      prompt: 'In C major, which note makes the move from F to Fm sound sad?',
      options: ['F', 'A♭', 'C', 'E♭'],
      answer: 1,
      why: 'A drops to A♭, the lowered 6th of the scale, borrowed from C minor.',
    },
    {
      prompt: 'Which chord is ♭VI in G major?',
      options: ['E minor', 'E♭ major', 'E major', 'D major'],
      answer: 1,
      why: 'The 6th of G major is E. Lower it to E♭ and build a major chord: E♭ G B♭.',
    },
    {
      prompt: 'What is a Picardy third?',
      options: ['A minor chord in a major key', 'A major tonic chord at the end of a minor piece', 'A chord built on the 3rd degree', 'Three borrowed chords in a row'],
      answer: 1,
      why: 'Ending a minor-key piece on a major tonic, by raising its 3rd, is a Picardy third.',
    },
  ],
}
