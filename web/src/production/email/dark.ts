import { darkStyle } from '~/theory/email/dark'

/*
 * The production email in dark mode, the same way as the theory email (theory/email/dark.ts): a rule per
 * inline color, so the body gains no bytes. The dark colors are the site's own (the dark half of each
 * light-dark() in site.css), as hex. Apple Mail, Outlook for Mac and others apply them; Gmail keeps light.
 */

/** Each light background, and its dark color. */
const BACKGROUNDS: Record<string, string> = {
  '#eef0f3': '#0a0c0f', // the page
  '#fefdfc': '#121417', // the card
  '#fbefc2': '#372d0c', // "Your turn"
  '#f7e59f': '#4a3b05', // a highlighted sheet cell
  '#dceeff': '#162839', // a note, and a cool sheet cell
}

/** Each text color, and its dark color. On dark, the accent text is the yellow itself, as on the site. */
const TEXT: Record<string, string> = {
  '#16181d': '#ecebe7',
  '#2c2f35': '#d2d1cd',
  '#656970': '#898c92',
  '#8c5f00': '#f7cd3a',
  '#236daa': '#70b1ed',
}

/** Each border the email draws, and its dark color. */
const BORDERS: Record<string, string> = {
  'border:1px solid #d2d4d8': '#2b2e32',
  'border-top:1px solid #d2d4d8': '#2b2e32',
  'border-bottom:1px solid #d2d4d8': '#2b2e32',
  'border-left:3px solid #236daa': '#70b1ed',
}

/** Colors that read on both backgrounds, so they have no dark rule: the yellow fills and the text on them. */
export const KEEP = ['background:#f7cd3a', 'color:#1a160b', 'border-left:4px solid #f7cd3a', 'border-left:3px solid #f7cd3a']

/** The `<style>` for the production email's head. */
export const DARK_STYLE = darkStyle(BACKGROUNDS, TEXT, BORDERS)
