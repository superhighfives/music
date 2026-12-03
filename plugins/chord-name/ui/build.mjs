// Builds ui/dist/index.html: index.html with main.ts bundled into it, so the plugin serves one file.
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
const html = readFileSync(file('index.html'), 'utf8')
if (!html.includes('<!-- script -->')) throw new Error('index.html needs a <!-- script --> marker')
mkdirSync(file('dist/'), { recursive: true })
writeFileSync(file('dist/index.html'), html.replace('<!-- script -->', () => `<script>${outputFiles[0].text}</script>`))
console.log('wrote ui/dist/index.html')
