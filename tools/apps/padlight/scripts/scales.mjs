// Writes Sources/PadlightCore/Scales.swift from SCALES in tools/music/music.ts, so the app and the Chords page
// have the same scales. `node scripts/scales.mjs --check` fails if the file is out of date.
import { readFileSync, writeFileSync } from 'node:fs'
import { SCALES } from '../../../music/music.ts'

const file = new URL('../Sources/PadlightCore/Scales.swift', import.meta.url)
const rows = SCALES.map((s) => `        Scale(id: ${JSON.stringify(s.id)}, name: ${JSON.stringify(s.name)}, intervals: [${s.intervals.join(', ')}]),`)
const swift = `// Written by scripts/scales.mjs from tools/music/music.ts. Edit the scales there.
extension Scale {
    public static let all: [Scale] = [
${rows.join('\n')}
    ]
}
`
if (!process.argv.includes('--check')) writeFileSync(file, swift)
else if (readFileSync(file, 'utf8') !== swift) {
  console.error('Scales.swift is out of date. Run node scripts/scales.mjs')
  process.exit(1)
}
console.log(`ok: ${SCALES.length} scales`)
