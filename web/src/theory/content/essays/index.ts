import type { Essay } from '~/theory/content/lesson'
import { borrowedChordsEssay } from './borrowed-chords'
import { chordColor } from './chord-color'
import { fourChords } from './four-chords'
import { modesAndMood } from './modes-and-mood'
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
}

/*
 * The themes, and the essays in each, in the order the daily email sends them. They follow the book's arc,
 * from how chords are built to modes. To add an essay: write it in its own file, and put it in the theme
 * where it fits (or start a theme). Someone who has had the essays after it gets it next. Write in American
 * English.
 */
export const ESSAY_THEMES: EssayTheme[] = [
  {
    id: 'inside-chords',
    title: 'Inside a chord',
    blurb: 'What each note of a chord does, and how one note more or less changes its color.',
    essays: [theThird, chordColor],
  },
  {
    id: 'harmony-moves',
    title: 'Why progressions work',
    blurb: 'The pull from one chord to the next, and the loops that songs are built on.',
    essays: [vGoesHome, fourChords],
  },
  {
    id: 'color-and-mood',
    title: 'Color and mood',
    blurb: 'Notes from outside the key, and the modes: how songs get their light and shade.',
    essays: [borrowedChordsEssay, modesAndMood],
  },
]

/** Every essay, in sending order. */
export const ESSAYS: Essay[] = ESSAY_THEMES.flatMap((t) => t.essays)

export const findEssay = (id: string) => ESSAYS.find((e) => e.id === id)

export const findTheme = (id: string | null | undefined) => ESSAY_THEMES.find((t) => t.id === id)

/** The theme an essay belongs to. */
export const themeOf = (essay: Essay) => ESSAY_THEMES.find((t) => t.essays.includes(essay))

/** The essays that draw on a chapter, for the chapter's "Essays" links. */
export const essaysFor = (chapterId: string) => ESSAYS.filter((e) => e.chapters.includes(chapterId))
