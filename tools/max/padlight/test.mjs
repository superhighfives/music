// Checks the message padlight.js sends for every scale and root, and that the built device holds the current
// script and sends to the app's port. Run with `node test.mjs`. Node loads the TypeScript file directly
// (Node 22.18 or later).
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { SCALES } from '../../music/music.ts'

const { keyMessage } = createRequire(import.meta.url)('./padlight.js')
const file = (name) => readFileSync(new URL(name, import.meta.url))

let checked = 0
for (const scale of SCALES) {
  for (let root = 0; root < 12; root++) {
    const [address, sent, mask] = keyMessage(root, scale.intervals)
    assert.deepEqual([address, sent], ['/padlight/key', root])
    assert.deepEqual([...Array(12).keys()].filter((i) => mask & (1 << i)), scale.intervals, scale.name)
    checked++
  }
}
// D minor, the same as in Padlight's CoreTests.swift, which reads it.
assert.deepEqual(keyMessage(2, [0, 2, 3, 5, 7, 8, 10]), ['/padlight/key', 2, 0b010110101101])

const amxd = file('padlight.amxd')
const { boxes } = JSON.parse(amxd.subarray(32, amxd.length - 1).toString('utf8')).patcher
assert.equal(amxd.readUInt32LE(28), amxd.length - 32)
assert.equal(boxes.find(({ box }) => box.maxclass === 'v8.codebox').box.code, file('padlight.js').toString('utf8'), 'run node build.mjs')
const port = /static let port: UInt16 = (\d+)/.exec(file('../../apps/padlight/Sources/PadlightMIDI/KeyListener.swift').toString('utf8'))[1]
assert.ok(boxes.some(({ box }) => box.text === `udpsend 127.0.0.1 ${port}`), "the app's port")
console.log(`ok: ${checked} keys, and padlight.amxd is up to date`)
