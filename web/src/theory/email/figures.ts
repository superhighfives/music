import type { Grid, Keys, Roll } from '~/theory/content/lesson'
import { isBlackKey, midiOf, mod, type Note, parseNote, pitchName, spell } from '~/theory/lib/theory'
import { targetPath } from '~/theory/paths'

/*
 * The lesson figures, drawn for email. Gmail and Outlook drop SVG, inline or as an image, so every
 * figure is a table of colored cells: the one drawing that shows the same in every client.
 */

export const COLORS = {
  ink: '#221c17',
  muted: '#7a6f64',
  line: '#e6ddd0',
  paper: '#fffdf9',
  lit: '#b4532a',
  cool: '#2f6f8f',
  // Lit black keys: darker, so they stand apart from the lit white keys beside them.
  litBlack: '#7a3317',
  coolBlack: '#1c4a61',
  drone: '#a39684',
  whiteRow: '#fffdf9',
  blackRow: '#f1ebe2',
}

const UI = "-apple-system, 'Helvetica Neue', Arial, sans-serif"

export const SITE = 'https://music.charliegleason.com'

export const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** `[words](target)`: a link into the book. The target is a chapter id, "chapter#section" or "essays/<id>". */
export const LINK = /\[([^\]]+)\]\(([a-z0-9/#-]+)\)/g

/** The page a link target opens, under `base`: the site for email, or "" for a link within the site. */
export const linkHref = (target: string, base = SITE) => `${base}${targetPath(target)}`

/**
 * Text as HTML: `*word*` is bold, and `[words](target)` is a link. Email needs whole URLs, so links use
 * the site's address unless `base` says otherwise. In email, links carry their color, because mail
 * clients turn them blue; on the site (`base` is ""), the stylesheet colors them.
 */
export const inline = (t: string, base = SITE) =>
  escape(t)
    .replace(/\*([^*]+)\*/g, '<b>$1</b>')
    .replace(LINK, (_, words: string, target: string) => `<a href="${linkHref(target, base)}"${base ? ` style="color:${COLORS.lit};"` : ''}>${words}</a>`)

/** Text without the stars, and links as their words. */
export const plain = (t: string) => t.replace(/\*([^*]+)\*/g, '$1').replace(LINK, '$1')

/** "F#" or "Eb" (or "F♯") as a pitch class, 0–11. */
export function pitchClass(s: string) {
  return mod(midiOf(parseNote(`${s.trim()}4`)), 12)
}

const figure = (body: string, caption: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin:6px 0 20px;"><tr><td style="background:${COLORS.paper};border:1px solid ${COLORS.line};border-radius:10px;padding:14px 12px 10px;">
${body}
<p style="margin:10px 2px 0;font:400 13px/1.5 ${UI};color:${COLORS.muted};">${inline(caption)}</p>
</td></tr></table>`

/** A fixed-width table, with an empty first row that sets each column's width. */
const fixedTable = (widths: number[], rows: string, extra = '') =>
  `<table role="presentation" cellpadding="0" cellspacing="0" width="${widths.reduce((a, b) => a + b, 0)}" style="table-layout:fixed;border-collapse:separate;${extra}">
<tr>${widths.map((w) => `<td width="${w}" style="width:${w}px;line-height:0;font-size:0;"></td>`).join('')}</tr>
${rows}
</table>`

const beatsAt = (beats: number | number[] | undefined, i: number) => (Array.isArray(beats) ? (beats[i] ?? 2) : (beats ?? 2))

/** The cell size that divides every column's length. */
function unitOf(lengths: number[]) {
  for (const u of [1, 0.5, 0.25]) if (lengths.every((b) => Number.isInteger(b / u))) return u
  return 0.25
}

// Piano roll

const ROLL_WIDTH = 470
const LABEL = 38
const ROW = 14

export function parseRoll(r: Roll) {
  const columns = r.chords.map((c) => (c.trim() === '-' ? [] : c.split('+').map(parseNote)))
  const lengths = columns.map((_, i) => beatsAt(r.beats, i))
  const drone = r.drone ? parseNote(r.drone) : null
  return { columns, lengths, drone }
}

/**
 * A roll's grid, shared by the email's table and the site's figure, so the two draw the same rows. Rows run
 * from high to low, one above and one below the notes used. A long run of empty rows, such as the gap between a
 * low drone and the chords, says nothing, so it folds into one gap, keeping one empty row on each side.
 */
export function rollLayout(r: Roll) {
  const { columns, lengths, drone } = parseRoll(r)
  const unit = unitOf(lengths)
  const spans = lengths.map((b) => Math.round(b / unit))
  const total = spans.reduce((a, b) => a + b, 0)
  const marked = new Set((r.mark ?? []).map(pitchClass))

  // Names for each row, as the author spelled them.
  const spelled = new Map<number, Note>()
  for (const n of [...columns.flat(), ...(drone ? [drone] : [])]) if (!spelled.has(midiOf(n))) spelled.set(midiOf(n), n)
  const used = new Set(spelled.keys())
  const lo = Math.min(...used) - 1
  const hi = Math.max(...used) + 1

  const folded = new Set<number>()
  for (let m = hi; m >= lo; m--) {
    if (used.has(m)) continue
    let end = m
    while (end - 1 >= lo && !used.has(end - 1)) end--
    if (m - end + 1 >= 5) for (let x = m - 1; x > end; x--) folded.add(x)
    m = end
  }
  const rows: ({ gap: true } | { midi: number; label: string; used: boolean })[] = []
  for (let m = hi; m >= lo; m--) {
    if (folded.has(m)) {
      if (!folded.has(m + 1)) rows.push({ gap: true })
      continue
    }
    const name = spelled.get(m)
    const label = name ? `${pitchName(name)}${name.octave}` : mod(m, 12) === 0 ? `C${spell(m).octave}` : ''
    rows.push({ midi: m, label, used: !!name })
  }
  return { columns, spans, total, unit, drone, marked, rows }
}

export function rollHtml(r: Roll) {
  const { columns, spans, total, drone, marked, rows: layout } = rollLayout(r)
  const cell = Math.max(4, Math.min(28, Math.floor((ROLL_WIDTH - LABEL) / total)))

  // A bar too narrow for its name shows no text, so it needs no font styles.
  const bar = (bg: string, label: string, width: number) =>
    width >= 20
      ? `<div style="background:${bg};border-radius:3px;height:${ROW - 3}px;line-height:${ROW - 3}px;color:#ffffff;padding-left:3px;overflow:hidden;white-space:nowrap;">${escape(label)}</div>`
      : `<div style="background:${bg};border-radius:3px;height:${ROW - 3}px;font-size:0;line-height:0;">&nbsp;</div>`

  let rows = ''
  for (const row of layout) {
    if ('gap' in row) {
      rows += `<tr><td style="height:8px;background:#ffffff;border-right:1px solid ${COLORS.line};font-size:0;line-height:0;">&nbsp;</td><td colspan="${total}" style="height:8px;background:${COLORS.paper};border-top:1px dashed ${COLORS.line};border-bottom:1px dashed ${COLORS.line};font-size:0;line-height:0;">&nbsp;</td></tr>\n`
      continue
    }
    const { midi: m, label } = row
    const black = isBlackKey(m)
    const rowBg = black ? COLORS.blackRow : COLORS.whiteRow
    const isC = mod(m, 12) === 0
    const keyBg = black ? '#3a3129' : '#ffffff'
    const keyInk = black ? '#ffffff' : row.used ? COLORS.ink : COLORS.muted
    const line = isC ? `border-bottom:1px solid ${COLORS.line};` : ''
    const text = label ? `padding:0 4px 0 0;${row.used ? '' : 'font-weight:400;'}line-height:${ROW}px;color:${keyInk};text-align:right;white-space:nowrap;` : 'font-size:0;line-height:0;'
    let cells = `<td style="height:${ROW}px;background:${keyBg};border-right:1px solid ${COLORS.line};${line}${text}">${escape(label)}</td>`
    if (drone && midiOf(drone) === m) {
      cells += `<td colspan="${total}" style="padding:1px;">${bar(COLORS.drone, `${pitchName(drone)} drone`, total * cell)}</td>`
    } else {
      columns.forEach((notes, i) => {
        const note = notes.find((n) => midiOf(n) === m)
        // The row sets the background and the label cell sets the height, so an empty cell needs only its lines.
        const edge = i === 0 ? '' : `border-left:1px solid ${COLORS.line};`
        const fill = note ? bar(marked.has(mod(m, 12)) ? COLORS.cool : COLORS.lit, pitchName(note), spans[i] * cell) : ''
        cells += `<td colspan="${spans[i]}" style="${note ? 'padding:1px;font-size:0;line-height:0;' : ''}${edge}${line}">${fill}</td>`
      })
    }
    rows += `<tr bgcolor="${rowBg}" style="background:${rowBg};">${cells}</tr>\n`
  }
  if (r.names?.some(Boolean)) {
    rows += `<tr><td></td>${columns
      .map(
        (_, i) =>
          `<td colspan="${spans[i]}" style="padding:7px 2px 0;font:700 12px/1.3 ${UI};color:${COLORS.ink};text-align:center;overflow:hidden;">${inline(r.names?.[i] ?? '')}</td>`,
      )
      .join('')}</tr>`
  }
  const widths = [LABEL, ...Array<number>(total).fill(cell)]
  // The labels and bars inherit this font, so each cell doesn't repeat it. That keeps long essays under Gmail's size limit.
  return figure(
    `<table role="presentation" cellpadding="0" cellspacing="0" align="center"><tr><td>${fixedTable(widths, rows, `border:1px solid ${COLORS.line};border-radius:6px;overflow:hidden;font:700 9px/${ROW}px ${UI};`)}</td></tr></table>`,
    r.caption,
  )
}

export function rollText(r: Roll) {
  const { columns, drone } = parseRoll(r)
  const cols = columns.map((notes, i) => {
    const name = r.names?.[i] ? `${plain(r.names[i])}: ` : ''
    return notes.length ? `${name}${notes.map(pitchName).join(' ')}` : 'rest'
  })
  return [`[Piano roll] ${plain(r.caption)}`, `  ${cols.join('  |  ')}`, ...(drone ? [`  Held underneath: ${pitchName(drone)}`] : [])].join('\n')
}

// Keyboard

const KEY_W = 10 // a white key is three of these wide; a black key two

/** The keys a keyboard figure shows: whole octaves, from the C at or below the lowest note. */
export function keysRange(midis: number[]) {
  const from = Math.floor(Math.min(...midis) / 12) * 12
  return { from, to: Math.max(from + 11, Math.ceil((Math.max(...midis) + 1) / 12) * 12 - 1) }
}

export function keysHtml(k: Keys) {
  const notes = k.notes.map(parseNote)
  const lit = new Map(notes.map((n, i) => [midiOf(n), { note: n, label: k.labels?.[i] ?? pitchName(n) }]))
  const marked = new Set((k.mark ?? []).map(pitchClass))
  const { from, to } = keysRange([...lit.keys()])
  const whites: number[] = []
  for (let m = from; m <= to; m++) if (!isBlackKey(m)) whites.push(m)

  // Each white key is three sub-columns. A black key covers the last of the white below it and the first of the white above.
  const owner: number[] = []
  whites.forEach((w, i) => {
    owner[3 * i] = owner[3 * i + 1] = owner[3 * i + 2] = w
  })
  whites.forEach((w, i) => {
    if (isBlackKey(w + 1) && i + 1 < whites.length) owner[3 * i + 2] = owner[3 * i + 3] = w + 1
  })
  const color = (m: number) =>
    marked.has(mod(m, 12)) ? (isBlackKey(m) ? COLORS.coolBlack : COLORS.cool) : isBlackKey(m) ? COLORS.litBlack : COLORS.lit
  const label = (m: number) => escape(lit.get(m)?.label ?? '')

  let top = ''
  for (let c = 0; c < owner.length; ) {
    const m = owner[c]
    let span = 1
    while (owner[c + span] === m) span++
    const startsWhite = !isBlackKey(m) && c % 3 === 0 && c > 0
    if (isBlackKey(m)) {
      const on = lit.has(m)
      // Keys are square: a white key is two cells, and rounded corners on one of them show as notches.
      top += `<td colspan="${span}" valign="bottom" style="height:58px;background:${on ? color(m) : '#2a231d'};border:1px solid #cfc5b7;border-top:0;text-align:center;color:#ffffff;padding:0 0 4px;">${on ? label(m) : ''}</td>`
    } else {
      top += `<td colspan="${span}" style="height:58px;background:${lit.has(m) ? color(m) : '#ffffff'};${startsWhite ? `border-left:1px solid #cfc5b7;` : ''}"></td>`
    }
    c += span
  }
  const bottom = whites
    .map((m, i) => {
      const on = lit.has(m)
      const name = !on && mod(m, 12) === 0 ? `C${spell(m).octave}` : ''
      return `<td colspan="3" valign="bottom" style="height:34px;background:${on ? color(m) : '#ffffff'};${i > 0 ? 'border-left:1px solid #cfc5b7;' : ''}text-align:center;padding:0 0 5px;font-size:10px;color:${on ? '#ffffff' : COLORS.muted};">${on ? label(m) : name}</td>`
    })
    .join('')
  const widths = Array<number>(whites.length * 3).fill(KEY_W)
  return figure(
    `<table role="presentation" cellpadding="0" cellspacing="0" align="center"><tr><td>${fixedTable(widths, `<tr>${top}</tr>\n<tr>${bottom}</tr>`, `border:1px solid #cfc5b7;border-top:4px solid #3a3129;border-radius:4px;font:700 9px/1.2 ${UI};`)}</td></tr></table>`,
    k.caption,
  )
}

export function keysText(k: Keys) {
  const notes = k.notes.map(parseNote)
  const shown = notes.map((n, i) => (k.labels?.[i] ? `${pitchName(n)} (${k.labels[i]})` : pitchName(n)))
  return [`[Keyboard] ${plain(k.caption)}`, `  ${shown.join('  ')}`].join('\n')
}

// Step grid

const GRID_WIDTH = 470
const GRID_LABEL = 74

export function gridHtml(g: Grid) {
  const per = g.perBeat ?? 4
  const steps = Math.max(...g.rows.map((r) => r.hits.length))
  const cell = Math.max(10, Math.min(30, Math.floor((GRID_WIDTH - GRID_LABEL) / steps)))
  const shade = (i: number) => (Math.floor(i / per) % 2 ? COLORS.blackRow : COLORS.whiteRow)
  const count = `<tr><td></td>${Array.from({ length: steps }, (_, i) => `<td style="padding:0 0 4px;font:700 10px/1.2 ${UI};color:${i % per === 0 ? COLORS.ink : COLORS.line};text-align:center;">${i % per === 0 ? i / per + 1 : '·'}</td>`).join('')}</tr>`
  const rows = g.rows
    .map(
      (r) =>
        `<tr><td style="height:24px;padding:0 8px 0 0;font:600 12px/24px ${UI};color:${COLORS.ink};white-space:nowrap;overflow:hidden;">${escape(r.name)}</td>${Array.from({ length: steps }, (_, i) => {
          const h = r.hits[i] ?? '.'
          const dot = h === 'x' ? COLORS.lit : h === 'o' ? '#e3a98c' : ''
          return `<td style="height:24px;padding:2px 1px;background:${shade(i)};font-size:0;line-height:0;">${dot ? `<div style="background:${dot};border-radius:3px;height:20px;">&nbsp;</div>` : ''}</td>`
        }).join('')}</tr>`,
    )
    .join('\n')
  return figure(fixedTable([GRID_LABEL, ...Array<number>(steps).fill(cell)], `${count}\n${rows}`), g.caption)
}

export function gridText(g: Grid) {
  const per = g.perBeat ?? 4
  const width = Math.max(...g.rows.map((r) => r.name.length))
  const line = (s: string) => s.replace(new RegExp(`(.{${per}})(?=.)`, 'g'), '$1 ')
  return [`[Step grid] ${plain(g.caption)}`, ...g.rows.map((r) => `  ${r.name.padEnd(width)}  ${line(r.hits)}`)].join('\n')
}
