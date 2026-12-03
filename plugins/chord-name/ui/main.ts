// The plugin's UI. The plugin sends a "held" event with the held MIDI notes and, in the standalone app, the held
// Move pads. This turns the pads into notes with the same layouts as the Chords page, adds notes played on the
// computer keyboard, and names everything held with the same code.
import {
  COLS,
  LAYOUTS,
  type Layout,
  NOTE_NAMES,
  ROWS,
  SCALES,
  nameHeld,
  noteWithOctave,
  padGrid,
  scaleById,
} from '../../../web/src/chords/lib/music.ts'

type Juce = {
  initialisationData?: { settings?: unknown[]; standalone?: unknown[] }
  backend: {
    addEventListener: (id: string, fn: (payload: unknown) => void) => unknown
    emitEvent: (id: string, payload: unknown) => void
  }
}
declare global {
  interface Window {
    __JUCE__?: Juce
  }
}

// Move's bottom-left pad. Pads go up in rows of 8.
const FIRST_PAD = 68

// The computer keyboard, as in Live: the middle row plays white keys from C, the row above plays black keys.
// Codes name physical keys, so the layout of the keyboard does not matter.
const KEY_NOTES: Record<string, number> = {
  KeyA: 0, KeyW: 1, KeyS: 2, KeyE: 3, KeyD: 4, KeyF: 5, KeyT: 6, KeyG: 7, KeyY: 8, KeyH: 9,
  KeyU: 10, KeyJ: 11, KeyK: 12, KeyO: 13, KeyL: 14, KeyP: 15, Semicolon: 16,
}
// The lowest note on the computer keyboard: C3, as in Live, and the highest that keeps every key under 128.
const KEYS_LOW = 60
const KEYS_TOP = 108

// Move's defaults are the Chords page's: C, Major, Chromatic, with A at the bottom left.
type Settings = { key: number; scale: string; layout: Layout; base: number; keys: boolean; octave: number }
const DEFAULTS: Settings = { key: 0, scale: 'major', layout: 'chromatic', base: 9, keys: true, octave: KEYS_LOW }

function element<T extends Element>(id: string, type: new () => T): T {
  const found = document.getElementById(id)
  if (!(found instanceof type)) throw new Error(`index.html needs #${id}`)
  return found
}

const notesEl = element('notes', HTMLElement)
const pianoEl = element('piano', SVGSVGElement)
const keysEl = element('keys', HTMLButtonElement)
const octaveEl = element('octave', HTMLElement)
const hintEl = element('hint', HTMLElement)
const openSettingsEl = element('open-settings', HTMLButtonElement)
const panelEl = element('panel', HTMLElement)
const closeSettingsEl = element('close-settings', HTMLButtonElement)
const inputsEl = element('inputs', HTMLElement)
const bluetoothEl = element('bluetooth', HTMLButtonElement)
const outputEl = element('output', HTMLSelectElement)
const nameEl = element('name', HTMLElement)
const moveEl = element('move', HTMLElement)
const keyEl = element('key', HTMLSelectElement)
const scaleEl = element('scale', HTMLSelectElement)
const layoutEl = element('layout', HTMLSelectElement)
const baseEl = element('base', HTMLSelectElement)

const pitchClass = (value: unknown, fallback: number) =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < 12 ? value : fallback

// The plugin sends back the JSON text that the UI last saved, or nothing.
function readSettings(saved: unknown): Settings {
  if (typeof saved !== 'string' || saved === '') return DEFAULTS
  let parsed: unknown
  try {
    parsed = JSON.parse(saved)
  } catch {
    return DEFAULTS
  }
  if (typeof parsed !== 'object' || parsed === null) return DEFAULTS
  return {
    key: pitchClass('key' in parsed && parsed.key, DEFAULTS.key),
    scale: SCALES.find((s) => 'scale' in parsed && s.id === parsed.scale)?.id ?? DEFAULTS.scale,
    layout: LAYOUTS.find((l) => 'layout' in parsed && l.id === parsed.layout)?.id ?? DEFAULTS.layout,
    base: pitchClass('base' in parsed && parsed.base, DEFAULTS.base),
    keys: 'keys' in parsed && typeof parsed.keys === 'boolean' ? parsed.keys : DEFAULTS.keys,
    octave:
      'octave' in parsed && typeof parsed.octave === 'number' && parsed.octave % 12 === 0 && parsed.octave >= 0 && parsed.octave <= KEYS_TOP
        ? parsed.octave
        : DEFAULTS.octave,
  }
}

let settings = readSettings(window.__JUCE__?.initialisationData?.settings?.[0])
type Input = { id: string; name: string; on: boolean; move: boolean }
type Outputs = { names: string[]; current: string }
let last: { notes: number[]; pads: number[]; move: boolean; inputs: Input[]; outputs: Outputs } = {
  notes: [],
  pads: [],
  move: false,
  inputs: [],
  outputs: { names: [], current: '' },
}
// Computer keys held down, and the note each one started, so a key lifted after an octave change stops its note.
const typed = new Map<string, number>()

function save(next: Settings) {
  settings = next
  window.__JUCE__?.backend.emitEvent('settings', settings)
  showSettings()
  show()
}

const options = (select: HTMLSelectElement, items: { value: string; label: string }[]) =>
  select.replaceChildren(...items.map(({ value, label }) => new Option(label, value)))
const noteOptions = NOTE_NAMES.map((n, i) => ({ value: String(i), label: n }))
options(keyEl, noteOptions)
options(baseEl, noteOptions)
options(scaleEl, SCALES.map((s) => ({ value: s.id, label: s.name })))
options(layoutEl, LAYOUTS.map((l) => ({ value: l.id, label: l.name })))

function showSettings() {
  keyEl.value = String(settings.key)
  scaleEl.value = settings.scale
  layoutEl.value = settings.layout
  baseEl.value = String(settings.base)
  // Chromatic ignores the key and scale. In-key layouts start on the key, so they ignore the bottom-left note.
  const chromatic = settings.layout === 'chromatic'
  keyEl.parentElement?.toggleAttribute('hidden', chromatic)
  scaleEl.parentElement?.toggleAttribute('hidden', chromatic)
  baseEl.parentElement?.toggleAttribute('hidden', !chromatic)
  keysEl.setAttribute('aria-pressed', String(settings.keys))
  octaveEl.textContent = noteWithOctave(settings.octave)
}

const SVG = 'http://www.w3.org/2000/svg'
function svg(name: string, attributes: Record<string, string | number>) {
  const node = document.createElementNS(SVG, name)
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value))
  return node
}

// 21 white keys, G1 to F4, in the drawing's 396 × 46 units, so middle C (C3, as Live names it) is the middle
// white key. Held notes light at their own pitch, and the bass note gets a dot. When a held note falls outside,
// the range moves by octaves, and it comes back to the middle once the notes fit again.
const PIANO_LOW = 43
const PIANO_SPAN = 35
const BLACK_KEYS = new Set([1, 3, 6, 8, 10])
const keyWidth = 396 / 21
const pianoKeys: { offset: number; key: SVGElement; mark: SVGElement }[] = []
const pianoLabels: { offset: number; label: SVGElement }[] = []
let pianoLow = PIANO_LOW
function drawPiano() {
  const add = (offset: number, x: number, w: number, h: number, kind: string) => {
    const key = svg('rect', { x: x + 0.5, y: 0.5, width: w - 1, height: h - 1, rx: 3, class: kind })
    // Above the octave label on white keys.
    const mark = svg('circle', { cx: x + w / 2, cy: h - (kind === 'white' ? 16 : 7), r: 2.25, class: 'mark' })
    mark.setAttribute('visibility', 'hidden')
    pianoKeys.push({ offset, key, mark })
    return [key, mark]
  }
  const whites: SVGElement[] = []
  const blacks: SVGElement[] = []
  let white = 0
  for (let offset = 0; offset < PIANO_SPAN; offset++) {
    if (BLACK_KEYS.has((PIANO_LOW + offset) % 12)) {
      // A black key sits across the line after the white key before it.
      blacks.push(...add(offset, white * keyWidth - keyWidth * 0.31, keyWidth * 0.62, 28, 'black'))
      continue
    }
    whites.push(...add(offset, white * keyWidth, keyWidth, 46, 'white'))
    if ((PIANO_LOW + offset) % 12 === 0) {
      const label = svg('text', { x: white * keyWidth + keyWidth / 2, y: 41, class: 'octave-label' })
      whites.push(label)
      pianoLabels.push({ offset, label })
    }
    white++
  }
  // Black keys go last, so they draw on top of the white keys.
  pianoEl.append(...whites, ...blacks)
}

function showPiano(notes: number[]) {
  const [low, high] = [notes[0], notes.at(-1)]
  const fits = (start: number) => low === undefined || high === undefined || (low >= start && high < start + PIANO_SPAN)
  if (fits(PIANO_LOW)) pianoLow = PIANO_LOW
  else if (!fits(pianoLow) && low !== undefined) {
    pianoLow = Math.min(Math.max(PIANO_LOW + 12 * Math.floor((low - PIANO_LOW) / 12), 7), 127 - PIANO_SPAN + 1)
  }
  const held = new Set(notes)
  for (const { offset, key, mark } of pianoKeys) {
    key.classList.toggle('on', held.has(pianoLow + offset))
    mark.setAttribute('visibility', pianoLow + offset === low ? 'visible' : 'hidden')
  }
  for (const { offset, label } of pianoLabels) {
    label.textContent = noteWithOctave(pianoLow + offset)
    label.classList.toggle('middle', pianoLow + offset === 60)
  }
}

// Splits a name such as "Dm7/C" into its root, quality and bass, so each can have its own weight.
function showName(name: string) {
  nameEl.replaceChildren()
  nameEl.className = ''
  const parts = /^([A-G][♯♭]?)([^/]*)(\/[A-G][♯♭]?)?$/.exec(name)
  if (name === '') {
    nameEl.className = 'empty'
    nameEl.textContent = 'Play a few notes'
  } else if (!parts) {
    nameEl.className = 'interval'
    nameEl.textContent = name
  } else {
    const [, root, quality, bass] = parts
    const span = (text: string, className: string) => Object.assign(document.createElement('span'), { textContent: text, className })
    nameEl.append(root ?? '')
    if (quality) nameEl.append(span(quality, 'quality'))
    if (bass) nameEl.append(span(bass, 'bass'))
  }
}

function padNotes(pads: number[]) {
  const grid = padGrid(settings.layout, settings.key, scaleById(settings.scale), settings.base)
  return pads.flatMap((pad) => {
    const i = pad - FIRST_PAD
    if (i < 0 || i >= ROWS * COLS) return []
    const at = grid[Math.floor(i / COLS)]?.[i % COLS]
    return at ? [at.midi] : []
  })
}

function show() {
  moveEl.toggleAttribute('hidden', !last.move)
  hintEl.toggleAttribute('hidden', last.move)
  hintEl.innerHTML = settings.keys
    ? 'Type <kbd>A</kbd>–<kbd>;</kbd> to play &nbsp;·&nbsp; <kbd>Z</kbd> <kbd>X</kbd> octave'
    : 'Play from any MIDI device, or turn on Keys'

  const notes = [...new Set([...last.notes, ...padNotes(last.pads), ...typed.values()])].sort((a, b) => a - b)
  const bass = notes[0]
  document.body.classList.toggle('held', notes.length > 0)

  notesEl.replaceChildren(
    ...notes.map((m) => Object.assign(document.createElement('li'), { textContent: noteWithOctave(m), className: m === bass ? 'bass' : '' })),
  )
  showPiano(notes)

  const name = nameHeld(notes)
  document.body.classList.toggle('chord', name !== '')
  showName(name)
}

function change() {
  save({
    ...settings,
    key: pitchClass(Number(keyEl.value), settings.key),
    scale: scaleEl.value,
    layout: LAYOUTS.find((l) => l.id === layoutEl.value)?.id ?? settings.layout,
    base: pitchClass(Number(baseEl.value), settings.base),
  })
}
for (const select of [keyEl, scaleEl, layoutEl, baseEl]) select.addEventListener('change', change)

keysEl.addEventListener('click', () => {
  typed.clear()
  save({ ...settings, keys: !settings.keys })
})

window.addEventListener('keydown', (event) => {
  if (!settings.keys || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
  if (event.target instanceof HTMLSelectElement || !panelEl.hidden) return
  const offset = KEY_NOTES[event.code]
  if (offset !== undefined) {
    typed.set(event.code, settings.octave + offset)
    show()
  } else if (event.code === 'KeyZ' || event.code === 'KeyX') {
    const octave = settings.octave + (event.code === 'KeyZ' ? -12 : 12)
    if (octave >= 0 && octave <= KEYS_TOP) save({ ...settings, octave })
  } else {
    return
  }
  event.preventDefault()
})
window.addEventListener('keyup', (event) => {
  if (typed.delete(event.code)) show()
})
// A key lifted while the window is in the background never sends keyup.
window.addEventListener('blur', () => {
  typed.clear()
  show()
})

const numbers = (value: unknown) => (Array.isArray(value) ? value.filter((n): n is number => typeof n === 'number') : [])

function readInputs(value: unknown): Input[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((item: unknown) => {
    if (typeof item !== 'object' || item === null) return []
    if (!('id' in item) || typeof item.id !== 'string' || !('name' in item) || typeof item.name !== 'string') return []
    return [{ id: item.id, name: item.name, on: 'on' in item && item.on === true, move: 'move' in item && item.move === true }]
  })
}

function readOutputs(value: unknown): Outputs {
  if (typeof value !== 'object' || value === null) return { names: [], current: '' }
  const names = 'names' in value && Array.isArray(value.names) ? value.names.filter((n: unknown): n is string => typeof n === 'string') : []
  const current = 'current' in value && typeof value.current === 'string' ? value.current : ''
  return { names, current }
}

function showOutputs() {
  const key = JSON.stringify(last.outputs)
  if (outputEl.dataset.shown === key) return
  outputEl.dataset.shown = key
  options(outputEl, last.outputs.names.map((name) => ({ value: name, label: name })))
  outputEl.value = last.outputs.current
}
outputEl.addEventListener('change', () => window.__JUCE__?.backend.emitEvent('output', outputEl.value))

// The settings panel: MIDI inputs with a switch each, Bluetooth MIDI and the audio output. Only the standalone
// app has it. In a DAW, the DAW chooses the MIDI.
function showInputs() {
  const key = JSON.stringify(last.inputs)
  if (inputsEl.dataset.shown === key) return
  inputsEl.dataset.shown = key
  if (last.inputs.length === 0) {
    inputsEl.replaceChildren(Object.assign(document.createElement('p'), { className: 'none', textContent: 'No MIDI devices. Connect one, or play with Keys.' }))
    return
  }
  inputsEl.replaceChildren(
    ...last.inputs.map((input) => {
      const row = document.createElement('label')
      row.className = 'input'
      const text = document.createElement('span')
      text.append(Object.assign(document.createElement('span'), { className: 'input-name', textContent: input.name }))
      if (input.move) text.append(Object.assign(document.createElement('span'), { className: 'input-note', textContent: 'Pads use the Move layout' }))
      const toggle = Object.assign(document.createElement('input'), { type: 'checkbox', checked: input.on, className: 'switch' })
      toggle.setAttribute('role', 'switch')
      toggle.addEventListener('change', () => window.__JUCE__?.backend.emitEvent('input', { id: input.id, on: toggle.checked }))
      row.append(text, toggle)
      return row
    }),
  )
}

const setPanel = (open: boolean) => {
  panelEl.toggleAttribute('hidden', !open)
  openSettingsEl.setAttribute('aria-expanded', String(open))
  ;(open ? closeSettingsEl : openSettingsEl).focus()
}
openSettingsEl.toggleAttribute('hidden', window.__JUCE__?.initialisationData?.standalone?.[0] !== true)
openSettingsEl.addEventListener('click', () => setPanel(true))
closeSettingsEl.addEventListener('click', () => setPanel(false))
bluetoothEl.addEventListener('click', () => window.__JUCE__?.backend.emitEvent('bluetooth', null))
// Settings… in the macOS app menu (Cmd+,).
window.__JUCE__?.backend.addEventListener('openSettings', () => setPanel(true))
window.addEventListener('keydown', (event) => {
  if (event.code === 'Escape' && !panelEl.hidden) setPanel(false)
})

window.__JUCE__?.backend.addEventListener('held', (payload) => {
  if (typeof payload !== 'object' || payload === null) return
  last = {
    notes: numbers('notes' in payload && payload.notes),
    pads: numbers('pads' in payload && payload.pads),
    move: 'move' in payload && payload.move === true,
    inputs: readInputs('inputs' in payload && payload.inputs),
    outputs: readOutputs('outputs' in payload && payload.outputs),
  }
  show()
  showInputs()
  showOutputs()
})

drawPiano()
showSettings()
show()
showInputs()
