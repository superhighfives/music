// Checks the messages live-key.js sends for every scale and root, and that the built device holds the current
// script. Run with `node test.mjs`. Node loads the TypeScript file directly (Node 22.18 or later).
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { SCALES } from '../../music/music.ts'

const { keyBytes } = createRequire(import.meta.url)('./live-key.js')

let checked = 0
for (const scale of SCALES) {
  for (let root = 0; root < 12; root++) {
    const bytes = keyBytes(root, scale.intervals)
    const [low, high] = [bytes[5], bytes[8]]
    assert.deepEqual(bytes, [0xb0, 20, root, 0xb0, 21, low, 0xb0, 22, high])
    assert.ok(low < 64 && high < 64)
    const mask = low | (high << 6)
    assert.deepEqual([...Array(12).keys()].filter((i) => mask & (1 << i)), scale.intervals, `${root} ${scale.name}`)
    checked++
  }
}
// The same bytes as in Padlight's CoreTests.swift, which reads them back.
assert.deepEqual(keyBytes(2, [0, 2, 3, 5, 7, 8, 10]), [0xb0, 20, 2, 0xb0, 21, 0b101101, 0xb0, 22, 0b010110])

const file = (name) => readFileSync(new URL(name, import.meta.url))
const amxd = file('live-key.amxd')
const patch = JSON.parse(amxd.subarray(32, amxd.length - 1).toString('utf8'))
assert.equal(amxd.readUInt32LE(28), amxd.length - 32)
assert.equal(patch.patcher.boxes.find(({ box }) => box.maxclass === 'v8.codebox').box.code, file('live-key.js').toString('utf8'), 'run node build.mjs')
console.log(`ok: ${checked} keys, and live-key.amxd is up to date`)
