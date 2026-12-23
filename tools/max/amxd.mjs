// Builds an .amxd, a Max for Live MIDI effect, from a .maxpat and the script it runs in a [v8 <name>.js] box.
// The device keeps the script in a [v8.codebox], so it needs no other files. Each device's build.mjs calls it.
//
// An .amxd file is a 32-byte header, then the patch as JSON with a 0 byte at the end. The header and the
// device settings below are the same as in Live's "Max MIDI Effect" template (Live 12, Max 9.1.5):
// "ampf", 4, "mmmm" (a MIDI effect), "meta", 4, 0, "ptch", then the length of the JSON.
import { readFileSync, writeFileSync } from 'node:fs'

/** `dir` is the device's folder as a URL, and `name` its files' name without an extension. */
export function buildDevice({ dir, name, title }) {
  const file = (ext) => new URL(`${name}.${ext}`, dir)
  const patch = JSON.parse(readFileSync(file('maxpat'), 'utf8'))
  const code = readFileSync(file('js'), 'utf8')

  const script = patch.patcher.boxes.find(({ box }) => box.text === `v8 ${name}.js`)
  if (!script) throw new Error(`${name}.maxpat has no [v8 ${name}.js] box`)
  delete script.box.text
  Object.assign(script.box, {
    maxclass: 'v8.codebox',
    code,
    filename: 'none',
    fontname: '<Monospaced>',
    fontsize: 10.0,
    patching_rect: [160.0, 250.0, 460.0, 300.0],
  })

  Object.assign(patch.patcher, {
    // A device is 169 px high. The width comes from the presentation view.
    openrect: [0.0, 0.0, 0.0, 169.0],
    devicewidth: 0.0,
    title,
    project: {
      version: 1,
      autoorganize: 1,
      hideprojectwindow: 1,
      showdependencies: 1,
      autolocalize: 0,
      contents: { patchers: {} },
      layout: {},
      searchpath: {},
      detailsvisible: 0,
      // "mmmm" as a number: a MIDI effect.
      amxdtype: 1835887981,
      readonly: 0,
      devpathtype: 0,
      devpath: '.',
      sortmode: 0,
      viewmode: 0,
    },
  })

  const json = Buffer.from(`${JSON.stringify(patch, null, '\t')}\n\0`, 'utf8')
  const header = Buffer.alloc(32)
  header.write('ampf', 0, 'latin1')
  header.writeUInt32LE(4, 4)
  header.write('mmmm', 8, 'latin1')
  header.write('meta', 12, 'latin1')
  header.writeUInt32LE(4, 16)
  header.writeUInt32LE(0, 20)
  header.write('ptch', 24, 'latin1')
  header.writeUInt32LE(json.length, 28)
  writeFileSync(file('amxd'), Buffer.concat([header, json]))
  console.log(`wrote ${name}.amxd, ${32 + json.length} bytes`)
}
