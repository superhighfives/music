import type { Sound } from '~/theory/lib/drums'

/*
 * A card's lesson: the longer, worked version of a card that the daily email sends. Cards stay short,
 * since they close each chapter; a lesson goes further, with figures, examples to play and a thing to try.
 *
 * Lessons are plain data, not components, because they're drawn into email, where only tables and
 * inline styles survive. Every string may use `*word*` for bold, and `[words](target)` for a link into
 * the book: a chapter ("modes"), a section of one ("modes#drone"), or an essay ("essays/modes-and-mood").
 *
 * Notes are written as on the staff elsewhere in the book: "C4", "Eb4", "F#3". Middle C is C4.
 */

export type Block =
  /** A subheading. */
  | { h: string }
  /** A paragraph. */
  | { p: string }
  /** A bulleted list. */
  | { list: string[] }
  /** Numbered steps for the reader to play. */
  | { try: string[] }
  /** A boxed note, such as "In Live" or "Listen for". */
  | { aside: string; label: string }
  | { roll: Roll }
  | { keys: Keys }
  | { grid: Grid }

/** A piano roll: chords or notes laid out in time, low to high. */
export interface Roll {
  /** One column per chord, as "C4+E4+G4". A single note is a melody note; "-" is a rest. */
  chords: string[]
  /** Written under each column, such as "Cm7" or "i". One per column, rests included (use ""). */
  names?: string[]
  /** Beats each column lasts: one for all, or one per column. Defaults to 2. */
  beats?: number | number[]
  /** Pitch classes drawn in the second color, to point at them: ["F#"], ["Ab", "Bb"]. */
  mark?: string[]
  /** A note held under the whole roll, such as a drone or pedal: "C3". */
  drone?: string
  caption: string
}

/** A keyboard with some keys lit. */
export interface Keys {
  /** The keys to light, as "C4". The keyboard spans whole octaves around them. */
  notes: string[]
  /** Written on each lit key, in the same order as `notes`, such as degrees: ["1", "♭3", "5"]. Defaults to note names. */
  labels?: string[]
  /** Pitch classes drawn in the second color: ["Eb"]. */
  mark?: string[]
  caption: string
}

/**
 * A step grid, like a drum machine's: one row per sound, one cell per step. On the site it plays as drums,
 * looping, and a row's name mutes it; in email it's a picture.
 */
export interface Grid {
  /**
   * `hits` has one character per step: "x" a hit, "o" a softer one, "." nothing. Every row the same length.
   * `sound` picks the drum; without it, one is guessed from the name ("Kick", "Open hat", "Beat"), and other
   * names get a wood block. `muted` starts the row muted, for a row to compare: "Kick, syncopated".
   */
  rows: { name: string; hits: string; sound?: Sound; muted?: boolean }[]
  /** Steps per beat, for shading, counting and tempo. Defaults to 4 (sixteenths). Use 3 for triplets or 6/8, 2 for eighths. */
  perBeat?: number
  /** Beats a minute. Defaults to 96. */
  bpm?: number
  /** Set for a grid that isn't a rhythm, such as one cell per bar of a song: it doesn't play. */
  still?: boolean
  caption: string
}

/** Lessons for one chapter, by card id. */
export type Lessons = Record<string, Block[]>

/**
 * A long read on one question, such as "How do modes set the mood?". The daily email sends one a day,
 * and each has a page at /theory/essays/<id>. An essay draws on several chapters and links to them.
 */
export interface Essay {
  /** The essay's address, and how sends are tracked. Never rename one. */
  id: string
  title: string
  /** One or two sentences under the title: the question, and why it matters. */
  dek: string
  /** About how long it takes to read and play along. */
  minutes: number
  /** The chapters it draws on, in the order to read them next. Shown as "Go deeper". */
  chapters: string[]
  body: Block[]
}

/**
 * An essay before it's written: what it will do, agreed before the draft. Write the brief first, and
 * if it's weak, drop it here rather than in a draft. When the essay is written, it replaces its brief.
 */
export interface EssayBrief {
  /** The essay's address once written. */
  id: string
  /** The question it answers, as a reader would ask it. Becomes the title. */
  title: string
  /** The first thing the reader hears or plays, in the opening paragraph. */
  experiment: string
  /** The one idea the essay builds, step by step, from what the reader already knows. */
  idea: string
  /** How the ending answers the question. */
  payoff: string
  /** The figures it plans: a roll, keys or grid, and what each shows. */
  figures: string[]
  /** The chapters it draws on and links into, at least three. */
  chapters: string[]
}
