/** The site the email links to and loads screenshots from. */
export const SITE = 'https://music.charliegleason.com'

/**
 * The production email's colors: the site's default palette in light mode (site.css :root), as hex,
 * since email clients don't read oklch. Theory overrides the accent with orange; production keeps the
 * yellow. Yellow is too light for text, so text accents use `litInk`, and `lit` fills only the button
 * (with `onLit` text), bars and highlights, as on the site.
 */
export const C = {
  page: '#eef0f3', // --surface: the email's backdrop, so the card stands out
  paper: '#fefdfc', // --cell
  ink: '#16181d', // --ink
  text: '#2c2f35', // --ink, a little lighter for long text
  muted: '#656970', // --muted
  line: '#d2d4d8', // --line
  lit: '#f7cd3a', // --lit
  litInk: '#8c5f00', // --lit-ink
  litSoft: '#fbefc2', // --lit-soft
  // Highlighted sheet cells: stronger than --lit-soft, so the highlight reads at a glance.
  litCell: '#f7e59f',
  onLit: '#1a160b', // --on-lit
  cool: '#236daa', // --cool
  coolSoft: '#dceeff', // --cool-soft
  coolCell: '#dceeff',
  ui: "'Instrument Sans', -apple-system, 'Helvetica Neue', Arial, sans-serif",
}
