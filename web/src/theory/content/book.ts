import { borrowedChords } from './chapters/borrowed-chords'
import { cadences } from './chapters/cadences'
import { chordsInAKey } from './chapters/chords-in-a-key'
import { counterpoint } from './chapters/counterpoint'
import { extendedChords } from './chapters/extended-chords'
import { intervals } from './chapters/intervals'
import { inversions } from './chapters/inversions'
import { keySignatures } from './chapters/key-signatures'
import { keyboard } from './chapters/keyboard'
import { majorScale } from './chapters/major-scale'
import { melody } from './chapters/melody'
import { meter } from './chapters/meter'
import { minorScales } from './chapters/minor-scales'
import { modes } from './chapters/modes'
import { modulation } from './chapters/modulation'
import { pentatonic } from './chapters/pentatonic'
import { progressions } from './chapters/progressions'
import { reharmonization } from './chapters/reharmonization'
import { rhythm } from './chapters/rhythm'
import { secondaryDominants } from './chapters/secondary-dominants'
import { seventhChords } from './chapters/seventh-chords'
import { songForm } from './chapters/song-form'
import { staff } from './chapters/staff'
import { steps } from './chapters/steps'
import { syncopation } from './chapters/syncopation'
import { triads } from './chapters/triads'
import type { Block } from './lesson'
import { LESSONS } from './lessons'
import type { Card, Chapter, Part } from './types'

/** The book's name, wherever it's shown and in the daily email. */
export const BOOK_TITLE = 'Theory'
export const BOOK_SUBTITLE = 'Music theory, drawn out'

/*
 * The book, in reading order. To add a chapter: write it in chapters/, add it to its part's
 * `chapters`, and remove its title from `planned`. Its cards join the daily email automatically.
 * Write in American English: color, center, neighbor.
 */
export const PARTS: Part[] = [
  {
    id: 'foundations',
    title: 'Sound and the page',
    level: 'Foundations',
    blurb: 'The keyboard, the staff and the beat: how notes are named, written and counted.',
    chapters: [keyboard, steps, staff, rhythm, meter],
    planned: [],
  },
  {
    id: 'scales',
    title: 'Scales and keys',
    level: 'Beginner',
    blurb: 'The patterns melodies are made from, and the twelve keys they move between.',
    chapters: [majorScale, keySignatures, minorScales, intervals, pentatonic],
    planned: [
    ],
  },
  {
    id: 'harmony',
    title: 'Chords and harmony',
    level: 'Intermediate',
    blurb: 'Stacking notes into chords, and how chords pull towards each other.',
    chapters: [triads, chordsInAKey, seventhChords, inversions, cadences],
    planned: [
    ],
  },
  {
    id: 'songwriting',
    title: 'Theory for songwriting',
    level: 'Intermediate',
    blurb: 'The progressions, melodies and forms behind songs you know.',
    chapters: [progressions, melody, songForm, borrowedChords, modes, syncopation],
    planned: [
    ],
  },
  {
    id: 'advanced',
    title: 'Advanced harmony',
    level: 'Advanced',
    blurb: 'Leaving the key and coming back: the tools of jazz, film and adventurous pop.',
    chapters: [secondaryDominants, modulation, extendedChords, reharmonization, counterpoint],
    planned: [
    ],
  },
]

/** Every written chapter, in reading order. */
export const CHAPTERS: Chapter[] = PARTS.flatMap((p) => p.chapters)

export const findChapter = (id: string) => CHAPTERS.find((c) => c.id === id)

export const partOf = (chapter: Chapter) => PARTS.find((p) => p.chapters.includes(chapter))

/**
 * A card with where it's from, and its lesson if it has one (lessons/). Its key, `<chapter>.<card>`, is how
 * the daily email tracks it.
 */
export type BookCard = Card & { key: string; chapter: Chapter; lesson?: Block[] }

/** Every card in reading order: the daily email's queue. */
export const CARDS: BookCard[] = CHAPTERS.flatMap((chapter) =>
  chapter.cards.map((c) => ({ ...c, key: `${chapter.id}.${c.id}`, chapter, lesson: LESSONS[chapter.id]?.[c.id] })),
)

/** Edition log, newest first. Add a line when a chapter lands. */
export const LOG: [string, string][] = [
  ['2026-12-27', 'Six new essays, and a new theme, Melody and form: key changes, jazz voicings, melodies that stick, the pentatonic scale, the chorus lift and two-part counterpoint.'],
  ['2026-12-26', 'A new essay in Inside a chord: why the same chord sounds different upside down.'],
  ['2026-12-08', 'A new essay theme, Rhythm and feel: why the off-beat makes you move, what swing actually is, and why 3 + 3 + 2 tumbles forward.'],
  ['2026-12-08', 'Essays are grouped into themes, and the daily email can send one theme at a time. Chapters move to /theory/lessons.'],
  ['2026-11-30', 'Counterpoint closes Part V, and the book: motion, consonance, species counterpoint and the suspension.'],
  ['2026-11-30', 'Reharmonization: one note under many chords, substitutions, the tritone sub, passing diminished chords and chromatic mediants.'],
  ['2026-11-30', 'Extended and altered chords: 9ths, 11ths and 13ths, voicing big chords, and altered dominants.'],
  ['2026-11-30', 'Modulation: closely related keys, pivot chords, direct shifts, the truck-driver’s change and common tones.'],
  ['2026-11-30', 'Part V opens with Secondary dominants: V of V, every secondary dominant in a key, and chains of dominants.'],
  ['2026-11-30', 'Syncopation and groove close Part IV: off-beats, 3 + 3 + 2, anticipation, swing and feel.'],
  ['2026-11-30', 'Modes for songwriting: Lydian to Locrian, and the chord that gives each mode away.'],
  ['2026-11-30', 'Borrowed chords: the minor iv, ♭VII, ♭VI–♭VII–I, and the Picardy third.'],
  ['2026-11-30', 'Song form: verses, choruses, bridges, AABA and strophic forms, and phrase lengths.'],
  ['2026-11-30', 'Writing melody: contour, steps and leaps, chord tones, motifs and question-and-answer phrases.'],
  ['2026-11-30', 'Part IV opens with Progressions that work: I–V–vi–IV, the 50s, ii–V–I, the Andalusian cadence and the 12-bar blues.'],
  ['2026-11-30', 'Cadences and function close Part III: tonic, predominant and dominant, and the four cadences.'],
  ['2026-11-30', 'Inversions and voice leading: slash chords, walking bass lines, and smooth moves between chords.'],
  ['2026-11-30', 'Seventh chords: the five types, sevenths in a key, and why V7 pulls home.'],
  ['2026-11-30', 'Chords in a key: diatonic triads, Roman numerals, I IV V, and chords in minor.'],
  ['2026-11-30', 'Part III opens with Triads: stacking 3rds into major, minor, diminished, augmented and sus chords.'],
  ['2026-11-30', 'Pentatonic and blues scales close Part II: five-note scales, the black keys, and the blue note.'],
  ['2026-11-30', 'Intervals: numbers, qualities, inversion, and tunes to hear each one by.'],
  ['2026-11-30', 'Minor scales: natural, harmonic and melodic minor, and relative and parallel keys.'],
  ['2026-11-30', 'Key signatures and the circle of fifths: reading any signature, and a playable circle of every key.'],
  ['2026-11-30', 'Meter and time signatures closes Part I: strong and weak beats, 3/4, 2/4 and compound 6/8.'],
  ['2026-11-26', 'Part I’s first four chapters, from the keyboard to rhythm, and Part II opens with the major scale.'],
  ['2026-11-26', 'The book opens: Part I begins with Notes and the keyboard, plus the daily email.'],
]

/** One line of the contents: a written chapter, or one still planned. Numbers run through the whole book. */
export type Entry = { n: number; part: Part } & ({ chapter: Chapter } | { planned: { title: string; summary: string } })

export const CONTENTS: Entry[] = (() => {
  let n = 0
  return PARTS.flatMap((part) => [
    ...part.chapters.map((chapter) => ({ n: ++n, part, chapter })),
    ...part.planned.map((planned) => ({ n: ++n, part, planned })),
  ])
})()

export const chapterNumber = (chapter: Chapter) => CONTENTS.find((e) => 'chapter' in e && e.chapter === chapter)?.n ?? 0

/** Today's card on the home page, the same for everyone on a given UTC day. */
export function cardOfTheDay(date = new Date()): BookCard | undefined {
  const day = Math.floor(date.getTime() / 86_400_000)
  return CARDS[day % CARDS.length]
}
