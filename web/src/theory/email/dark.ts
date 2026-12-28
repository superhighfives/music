/*
 * The daily email in dark mode. Every color in the email is an inline style, so a dark rule finds each one by
 * its declaration (`[style*="background:#fffdf9"]`) and overrides it with `!important`. Selectors add no bytes
 * to the body, which keeps long essays under Gmail's size limit. Apple Mail, Outlook for Mac and others apply
 * these rules. Gmail ignores them and keeps the light colors.
 */

/** Each light background, and its dark color. The accent fills (note bars, the button) stay. */
const BACKGROUNDS: Record<string, string> = {
  '#f6f1e9': '#1b1714', // the page
  '#fffdf9': '#25201b', // the card, figures, and a white key's row in a roll
  '#f1ebe2': '#1d1915', // a black key's row in a roll, and every other beat in a step grid
  '#ffffff': '#3a332d', // a white key
  '#2a231d': '#0f0c0a', // an unlit black key
  '#3a3129': '#0f0c0a', // a black key's label in a roll
  '#fbf3ec': '#2e221b', // "Try it"
  '#eef3f5': '#1a2529', // an aside
  '#a39684': '#6e6255', // a drone
  '#e3a98c': '#8a5238', // a soft hit in a step grid
}

/** Each text color, and its dark color. White text sits on accent fills, so it stays. */
const TEXT: Record<string, string> = {
  '#221c17': '#efe7dc',
  '#3a3129': '#d8cec1',
  '#7a6f64': '#a69a8d',
  '#b4532a': '#e58a5f',
  '#2f6f8f': '#7fb3cc',
  '#e6ddd0': '#4a4038', // the dots between beats in a step grid
}

/** Each border the email draws, and its dark color. */
const BORDERS: Record<string, string> = {
  'border:1px solid #e6ddd0': '#3a322b',
  'border-top:1px solid #e6ddd0': '#3a322b',
  'border-right:1px solid #e6ddd0': '#3a322b',
  'border-bottom:1px solid #e6ddd0': '#3a322b',
  'border-left:1px solid #e6ddd0': '#3a322b',
  'border-top:1px dashed #e6ddd0': '#3a322b',
  'border-bottom:1px dashed #e6ddd0': '#3a322b',
  'border:1px solid #cfc5b7': '#4a4038',
  'border-left:1px solid #cfc5b7': '#4a4038',
  'border-top:4px solid #3a3129': '#0f0c0a',
}

/** Colors that read on both backgrounds, so they have no dark rule. */
export const KEEP = ['background:#b4532a', 'background:#2f6f8f', 'background:#7a3317', 'background:#1c4a61', 'color:#ffffff', 'border-left:4px solid #b4532a', 'border-left:4px solid #2f6f8f']

const rule = (declaration: string, property: string, color: string) => `[style*="${declaration}"]{${property}:${color}!important}`

/**
 * A dark-mode `<style>` for an email's head, from maps of each light declaration's dark color. The
 * production email (production/email/dark.ts) builds its own from its palette.
 */
export function darkStyle(backgrounds: Record<string, string>, text: Record<string, string>, borderMap: Record<string, string>) {
  // A border on one side comes after a border on every side, so it wins on an element with both.
  const borders = Object.entries(borderMap).sort(([a], [b]) => Number(a.startsWith('border-')) - Number(b.startsWith('border-')))
  return `<style>:root{color-scheme:light dark;supported-color-schemes:light dark}@media (prefers-color-scheme:dark){${[
    ...Object.entries(backgrounds).map(([light, dark]) => rule(`background:${light}`, 'background', dark)),
    ...Object.entries(text).map(([light, dark]) => rule(`color:${light}`, 'color', dark)),
    ...borders.map(([declaration, dark]) => rule(declaration, `${declaration.slice(0, declaration.indexOf(':'))}-color`, dark)),
  ].join('')}}</style>`
}

/** The `<style>` for the theory email's head. */
export const DARK_STYLE = darkStyle(BACKGROUNDS, TEXT, BORDERS)
