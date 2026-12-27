import type { Essay, EssayBrief } from '~/theory/content/lesson'
import { borrowedChordsEssay } from './borrowed-chords'
import { chordColor } from './chord-color'
import { fourChords } from './four-chords'
import { modesAndMood } from './modes-and-mood'
import { offBeat } from './off-beat'
import { swing } from './swing'
import { threeThreeTwo } from './three-three-two'
import { theThird } from './the-third'
import { vGoesHome } from './v-goes-home'

/**
 * A group of essays on one subject. Someone can ask the daily email for one theme; when they've had every
 * essay in it, the email moves on to the next theme that has essays they haven't had.
 */
export interface EssayTheme {
  /** Stored as someone's chosen theme. Never rename one. */
  id: string
  title: string
  /** One sentence: what the essays in it have in common. */
  blurb: string
  essays: Essay[]
  /** Essays still to write, as briefs, in the order to write them. */
  planned?: EssayBrief[]
}

/*
 * The themes, and the essays in each, in the order the daily email sends them. They follow the book's arc,
 * from how chords are built to modes. To add an essay: write it in its own file, and put it in the theme
 * where it fits (or start a theme), and remove its brief from `planned`. Someone who has had the essays after
 * it gets it next. Write in American English. A theme with only briefs isn't shown or sent until its first
 * essay is written. See "Writing an essay" in web/README.md.
 */
const THEMES: EssayTheme[] = [
  {
    id: 'inside-chords',
    title: 'Inside a chord',
    blurb: 'What each note of a chord does, and how one note more or less changes its color.',
    essays: [theThird, chordColor],
    planned: [
      {
        id: 'upside-down-chords',
        title: 'Why the same chord sounds different upside down',
        experiment: 'Play C major three ways, with C, E and then G at the bottom. Same three notes, but the last one sounds like it is waiting for something.',
        idea: 'The lowest note sets what the ear hears as the root. Move the third or fifth to the bass and the chord is still C, but it leans: first inversion is lighter, second inversion is unstable and wants to resolve.',
        payoff: 'Inversions change a chord’s weight, not its name. That is why a bass line that steps (C, C/B, Am) can move smoothly under chords that would jump in root position.',
        figures: [
          'Keys: C major in root position, first inversion and second inversion.',
          'Roll: the cadential 6-4, C/G to G to C, so the second inversion is heard resolving.',
          'Roll: C, G/B, Am, C/G, F with the stepping bass line, against the same chords all in root position.',
        ],
        chapters: ['inversions', 'triads', 'intervals', 'cadences'],
      },
    ],
  },
  {
    id: 'harmony-moves',
    title: 'Why progressions work',
    blurb: 'The pull from one chord to the next, and the loops that songs are built on.',
    essays: [vGoesHome, fourChords],
    planned: [
      {
        id: 'key-change',
        title: 'How a song changes key without you noticing',
        experiment: 'Loop C, Am, F, G, then play D7 where the G should be and carry on in G major. The new key feels like it was always there.',
        idea: 'A key change that you notice jumps, and one you don’t uses a pivot: a chord that belongs to both keys, or a secondary dominant that points at the new tonic before you get there.',
        payoff: 'A smooth modulation borrows the pull of V from the new key. The ear follows the pull and accepts the new home, so the change is heard as arrival rather than surprise.',
        figures: [
          'Roll: the “truck driver” lift, a chorus repeated a whole step up with no preparation.',
          'Roll: C major to G major through the pivot chord Am (vi in C, ii in G).',
          'Roll: the same move through D7, the V of G, so the pull is heard.',
        ],
        chapters: ['modulation', 'secondary-dominants', 'cadences', 'chords-in-a-key'],
      },
    ],
  },
  {
    id: 'color-and-mood',
    title: 'Color and mood',
    blurb: 'Notes from outside the key, and the modes: how songs get their light and shade.',
    essays: [borrowedChordsEssay, modesAndMood],
    planned: [
      {
        id: 'jazz-chords',
        title: 'Why jazz chords sound expensive',
        experiment: 'Play C, Am, Dm, G as plain triads, then as Cmaj9, Am9, Dm9, G13. Same progression, same roots, and it sounds like a different room.',
        idea: 'Extensions are the scale stacked further in thirds: 9ths, 11ths and 13ths add notes that are in the key but not in the triad. They add color without changing where the progression goes, and voicing them close and leaving out the fifth keeps them clear.',
        payoff: 'The “expensive” sound is more of the scale sounding at once, kept tidy by voice leading. Reharmonization is choosing which of those colors to add to a melody you already have.',
        figures: [
          'Roll: C, Am, Dm, G as triads, then as ninth and thirteenth chords.',
          'Keys: Cmaj9 in a close voicing with the fifth left out.',
          'Roll: a melody note held over three different chords, as a 9th, a 13th and a root.',
        ],
        chapters: ['extended-chords', 'seventh-chords', 'reharmonization', 'triads'],
      },
    ],
  },
  {
    id: 'rhythm-and-feel',
    title: 'Rhythm and feel',
    blurb: 'Off-beats, swing and uneven groups: why some rhythms march and others make you move.',
    essays: [offBeat, swing, threeThreeTwo],
  },
  {
    id: 'melody-and-form',
    title: 'Melody and form',
    blurb: 'Why tunes stick, how two lines fit together, and how a song is built from sections.',
    essays: [],
    planned: [
      {
        id: 'melodies-that-stick',
        title: 'Why some melodies stick',
        experiment: 'Play a short tune twice: once as written, once with its one big leap changed to a step. The flattened version is easier to sing and gone from your head a minute later.',
        idea: 'A memorable melody is mostly steps, with a few leaps where it matters, and a leap is usually followed by a step back the other way. Repetition with one change gives the ear a pattern to hold and a reason to keep listening.',
        payoff: 'Melodies stick when they balance the expected and the unexpected: steps and repeats to follow, a leap or a held note to remember. Writing to that balance is a craft, not a gift.',
        figures: [
          'Roll: a stepwise phrase, then the same phrase with a leap of a sixth and a step back.',
          'Roll: a motif, its repeat, and its repeat with the last note changed.',
          'Keys: the notes of the phrase on the keyboard, so the steps and leaps are seen as distances.',
        ],
        chapters: ['melody', 'intervals', 'steps', 'major-scale'],
      },
      {
        id: 'no-wrong-notes',
        title: 'Why the pentatonic scale can’t sound wrong',
        experiment: 'Play only the black keys, in any order, over a held F#. Nothing clashes, however you move.',
        idea: 'The pentatonic scale is the major scale without its two half steps, 4 and 7. With no half steps there are no notes that rub against each other or pull hard to resolve, so every combination is consonant.',
        payoff: 'It can’t sound wrong because it has removed the tension notes. That is also its limit: the half steps it leaves out are the ones that make a melody want to go home.',
        figures: [
          'Keys: the black keys as F# major pentatonic.',
          'Keys: C major with F and B marked, the two notes the pentatonic leaves out.',
          'Roll: a melody in C major pentatonic, then the same melody with B added before the final C.',
        ],
        chapters: ['pentatonic', 'major-scale', 'intervals', 'keyboard'],
      },
      {
        id: 'chorus-lift',
        title: 'Why the chorus feels bigger',
        experiment: 'Play a verse and chorus with the same chords and melody range, then raise the chorus melody and start it on the tonic chord. The second chorus lands; the first just continues.',
        idea: 'A chorus feels bigger through contrast with the verse: a higher melody, a change of chord rhythm, a move to the tonic after a verse that avoids it, and sections of even length so the arrival comes on time.',
        payoff: 'The lift is built, not played louder. Song form sets up the expectation and the chorus meets it, and the pre-chorus exists to make the wait felt.',
        figures: [
          'Grid: verse, pre-chorus and chorus as one cell per bar, not played.',
          'Roll: a verse that circles vi and IV, then a chorus that starts on I.',
          'Roll: the verse melody and the chorus melody, so the jump in range is seen.',
        ],
        chapters: ['song-form', 'melody', 'progressions', 'cadences'],
      },
      {
        id: 'two-melodies',
        title: 'How two melodies fit together',
        experiment: 'Play a tune, then a second line that moves in parallel fifths with it, then one that moves the other way. The first sounds like one thick line; the second sounds like two people.',
        idea: 'Counterpoint keeps lines independent: contrary motion, a mix of consonant intervals, and avoiding parallel fifths and octaves, which fuse two lines into one.',
        payoff: 'Two melodies fit when they agree on harmony but disagree on direction. The old rules exist so each line stays heard, and they apply to a bass line and a vocal today.',
        figures: [
          'Roll: two lines in parallel fifths.',
          'Roll: the same top line against a line in contrary motion.',
          'Roll: a vocal melody over a bass line, with the intervals between them marked in the caption.',
        ],
        chapters: ['counterpoint', 'intervals', 'melody', 'inversions'],
      },
    ],
  },
]

/** The themes that have essays, in sending order: the ones shown, offered and sent. */
export const ESSAY_THEMES: EssayTheme[] = THEMES.filter((t) => t.essays.length > 0)

/** Every essay still to write, with its theme, in the order to write them. */
export const PLANNED: (EssayBrief & { theme: EssayTheme })[] = THEMES.flatMap((t) => (t.planned ?? []).map((b) => ({ ...b, theme: t })))

/** Every essay, in sending order. */
export const ESSAYS: Essay[] = ESSAY_THEMES.flatMap((t) => t.essays)

export const findEssay = (id: string) => ESSAYS.find((e) => e.id === id)

export const findTheme = (id: string | null | undefined) => ESSAY_THEMES.find((t) => t.id === id)

/** The theme an essay belongs to. */
export const themeOf = (essay: Essay) => ESSAY_THEMES.find((t) => t.essays.includes(essay))

/** The essays that draw on a chapter, for the chapter's "Essays" links. */
export const essaysFor = (chapterId: string) => ESSAYS.filter((e) => e.chapters.includes(chapterId))
