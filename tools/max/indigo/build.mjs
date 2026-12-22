// Builds indigo.amxd from indigo.maxpat and indigo.js. Run with `node build.mjs`.
import { buildDevice } from '../amxd.mjs'

buildDevice({ dir: new URL('.', import.meta.url), name: 'indigo', title: 'Indigo' })
