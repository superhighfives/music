// Builds padlight.amxd from padlight.maxpat and padlight.js. Run with `node build.mjs`.
import { buildDevice } from '../amxd.mjs'

buildDevice({ dir: new URL('.', import.meta.url), name: 'padlight', title: 'Padlight' })
