// Builds ui/dist/index.html: index.html with main.ts, the fonts and the logo in it, so the plugin serves one file.
// Run with `pnpm build:ui`.
import { build } from 'esbuild'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const file = (name) => new URL(name, import.meta.url)
const { outputFiles } = await build({
  entryPoints: [file('main.ts').pathname],
  bundle: true,
  format: 'iife',
  target: 'safari16',
  minify: true,
  write: false,
})
// The site's fonts, latin only, as data URLs: the plugin serves one file and works offline. See fonts/ for
// their licenses.
const font = (family, weight, name) =>
  `@font-face { font-family: '${family}'; font-weight: ${weight}; font-display: block; ` +
  `src: url(data:font/woff2;base64,${readFileSync(file(`fonts/${name}`)).toString('base64')}) format('woff2'); }`
const fonts = [font('Instrument Sans', '400 700', 'instrument-sans.woff2'), font('IBM Plex Mono', 500, 'ibm-plex-mono-500.woff2')]
const logo = readFileSync(file('../assets/logo.svg'), 'utf8').replace(/<!--.*?-->\s*/s, '').trim()

let html = readFileSync(file('index.html'), 'utf8')
for (const [marker, value] of [
  ['/* fonts */', fonts.join('\n')],
  ['<!-- logo -->', logo],
  ['<!-- script -->', `<script>${outputFiles[0].text}</script>`],
]) {
  if (!html.includes(marker)) throw new Error(`index.html needs a ${marker} marker`)
  html = html.replace(marker, () => value)
}
mkdirSync(file('dist/'), { recursive: true })
writeFileSync(file('dist/index.html'), html)
console.log('wrote ui/dist/index.html')
