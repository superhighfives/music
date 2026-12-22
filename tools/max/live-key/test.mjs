// Checks that the Chords page reads back every key and scale that live-key.js sends, and that the built device
// holds the current script. Run with `node test.mjs`. Node loads the TypeScript files directly (Node 22.18 or later).
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { SCALES } from '../../music/music.ts'
import { createKeyReader } from '../../../web/src/chords/lib/live-key-reader.ts'

const { keyBytes } = createRequire(import.meta.url)('./live-key.js')

let checked = 0
for (const scale of SCALES) {
  for (let root = 0; root < 12; root++) {
    const bytes = keyBytes(root, scale.intervals)
    assert.ok(bytes.every((b, i) => (i % 3 === 0 ? b === 0xb0 : b >= 0 && b < 128)))
    const read = createKeyReader()
    const keys = [0, 3, 6].map((i) => read(bytes.slice(i, i + 3)))
    assert.deepEqual(keys, [null, null, { root, intervals: scale.intervals }], `${root} ${scale.name}`)
    checked++
  }
}

const file = (name) => readFileSync(new URL(name, import.meta.url))
const amxd = file('live-key.amxd')
const patch = JSON.parse(amxd.subarray(32, amxd.length - 1).toString('utf8'))
assert.equal(amxd.readUInt32LE(28), amxd.length - 32)
assert.equal(patch.patcher.boxes.find(({ box }) => box.maxclass === 'v8.codebox').box.code, file('live-key.js').toString('utf8'), 'run node build.mjs')
console.log(`ok: ${checked} keys read back, and live-key.amxd is up to date`)
