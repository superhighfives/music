// Builds live-key.amxd from live-key.maxpat and live-key.js. Run with `node build.mjs`.
import { buildDevice } from '../amxd.mjs'

buildDevice({ dir: new URL('.', import.meta.url), name: 'live-key', title: 'Live Key' })
