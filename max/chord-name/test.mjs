// Checks that chord-name.js names chords the same way as nameHeld and closestChord in the web app.
// Run with `node test.mjs`. Node loads the TypeScript file directly (Node 22.18 or later).
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'
import { closestChord as webClosest, nameHeld } from '../../web/src/chords/lib/music.ts'

const { chordName, closestChord } = createRequire(import.meta.url)('./chord-name.js')

// Every set of 1 to 5 notes in a range wide enough for spread voicings.
function* noteSets(from, to, size, start = from, prefix = []) {
  if (prefix.length === size) return yield prefix
  for (let n = start; n <= to; n++) yield* noteSets(from, to, size, n + 1, [...prefix, n])
}

let checked = 0
let named = 0
let closest = 0
for (const size of [1, 2, 3, 4, 5]) {
  for (const held of noteSets(48, size === 5 ? 64 : 71, size)) {
    const name = chordName(held)
    assert.equal(name, nameHeld(held), `notes ${held.join(' ')}`)
    assert.deepEqual(closestChord(held), webClosest(held), `closest for notes ${held.join(' ')}`)
    checked++
    if (name) named++
    else if (closestChord(held)) closest++
  }
}
console.log(`ok: ${checked} note sets, ${named} named and ${closest} given a closest chord, the same in both`)
