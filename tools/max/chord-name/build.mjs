// Builds chord-name.amxd from chord-name.maxpat and chord-name.js. Run with `node build.mjs`.
import { buildDevice } from '../amxd.mjs'

buildDevice({ dir: new URL('.', import.meta.url), name: 'chord-name', title: 'Chord name' })
