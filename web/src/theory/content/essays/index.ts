import type { Essay } from '~/theory/content/lesson'
import { borrowedChordsEssay } from './borrowed-chords'
import { chordColor } from './chord-color'
import { fourChords } from './four-chords'
import { modesAndMood } from './modes-and-mood'
import { theThird } from './the-third'
import { vGoesHome } from './v-goes-home'

/*
 * The essays, in the order the daily email sends them. They follow the book's arc, from how chords are
 * built to modes. To add one: write it here in its own file, and put it in the list where it fits. Someone
 * who has had the essays after it gets it next. Write in American English.
 */
export const ESSAYS: Essay[] = [theThird, chordColor, vGoesHome, fourChords, borrowedChordsEssay, modesAndMood]

export const findEssay = (id: string) => ESSAYS.find((e) => e.id === id)

/** The essays that draw on a chapter, for the chapter's "Essays" links. */
export const essaysFor = (chapterId: string) => ESSAYS.filter((e) => e.chapters.includes(chapterId))
