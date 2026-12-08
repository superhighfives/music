// The plugin's UI. The plugin sends a "held" event with the held MIDI notes and, in the standalone app, the held
// Move pads. This turns the pads into notes with the same layouts as the Chords page, adds notes played on the
// computer keyboard, and names everything held with the same code. Under the name it shows the key and three
// chords that could follow, with the same code as Amber's suggestions.
import {
  COLS,
  LAYOUTS,
  type Key,
  type Layout,
  NOTE_NAMES,
  ROWS,
  SCALES,
  chordOf,
  closestChord,
  guessKey,
  keyName,
  nameHeld,
  noteWithOctave,
  padGrid,
  scaleById,
  suggestNext,
} from '../../../music/music.ts'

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
const STANDALONE = window.__JUCE__?.initialisationData?.standalone?.[0] === true
// Keys plays from the computer keyboard, only in the standalone app: a host such as Live has its own.
keysEl.hidden = !STANDALONE
const keysOn = () => STANDALONE && settings.keys
const openSettingsEl = element('open-settings', HTMLButtonElement)
const panelEl = element('panel', HTMLElement)
const closeSettingsEl = element('close-settings', HTMLButtonElement)
const panelBodyEl = element('panel-body', HTMLElement)
const inputsEl = element('inputs', HTMLElement)
const bluetoothEl = element('bluetooth', HTMLElement)
const bluetoothSectionEl = element('bluetooth-section', HTMLElement)
const pairEl = element('pair', HTMLButtonElement)
pairEl.addEventListener('click', () => window.__JUCE__?.backend.emitEvent('bluetoothPair', null))
const nameEl = element('name', HTMLElement)
const nextEl = element('next', HTMLElement)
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
type BluetoothDevice = { id: string; name: string; connected: boolean }
// No state means no Bluetooth list: a DAW, or a system other than macOS.
type Bluetooth = { devices: BluetoothDevice[]; canDisconnect: boolean } | null
let last: { notes: number[]; pads: number[]; move: boolean; inputs: Input[]; bluetooth: Bluetooth } = {
  notes: [],
  pads: [],
  move: false,
  inputs: [],
  bluetooth: null,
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

// The keyboard drawing: all 128 notes in one group, slid so the part that matters sits in the 396 × 46 view,
// which shows 21 white keys. Held notes light at their own pitch, and the bass note gets a dot.
// Where it looks: with Keys on, at the keys' range, which moves with Z and X. Otherwise at middle C (C3, as Live
// names it). When a held note would go past an edge, it centers on the held notes. It stays put while they are
// in view and when you let go, so chords that follow each other don't make it jump.
const VIEW_WIDTH = 396
const BLACK_KEYS = new Set([1, 3, 6, 8, 10])
const keyWidth = VIEW_WIDTH / 21
const pianoKeys = new Map<number, { key: SVGElement; mark: SVGElement }>()
const pianoGroup = svg('g', { class: 'keys' })
// The number of white keys below a note, and the horizontal middle of its key in the whole keyboard.
const whitesBelow = (note: number) => {
  let count = 0
  for (let n = 0; n < note; n++) if (!BLACK_KEYS.has(n % 12)) count++
  return count
}
const keyX = (note: number) => whitesBelow(note) * keyWidth + (BLACK_KEYS.has(note % 12) ? 0 : keyWidth / 2)
const fullWidth = whitesBelow(128) * keyWidth
let viewX = keyX(60)
let viewFor = ''

function drawPiano() {
  const whites: SVGElement[] = []
  const blacks: SVGElement[] = []
  for (let note = 0; note < 128; note++) {
    const black = BLACK_KEYS.has(note % 12)
    // A black key sits across the line after the white key before it.
    const [x, w, h] = black ? [keyX(note) - keyWidth * 0.31, keyWidth * 0.62, 28] : [keyX(note) - keyWidth / 2, keyWidth, 46]
    const key = svg('rect', { x: x + 0.5, y: 0.5, width: w - 1, height: h - 1, rx: 3, class: black ? 'black' : 'white' })
    // Above the octave label on white keys.
    const mark = svg('circle', { cx: x + w / 2, cy: h - (black ? 7 : 16), r: 2.25, class: 'mark' })
    mark.setAttribute('visibility', 'hidden')
    pianoKeys.set(note, { key, mark })
    ;(black ? blacks : whites).push(key, mark)
    if (note % 12 === 0) {
      const label = svg('text', { x: x + w / 2, y: 41, class: note === 60 ? 'octave-label middle' : 'octave-label' })
      label.textContent = noteWithOctave(note)
      whites.push(label)
    }
  }
  // Black keys go last, so they draw on top of the white keys.
  pianoGroup.append(...whites, ...blacks)
  pianoEl.append(pianoGroup)
}

function showPiano(notes: number[]) {
  // Turning Keys on, or changing its octave, looks at the keys' range: from its C to the E above the next C.
  const keysView = keysOn() ? String(settings.octave) : 'off'
  if (keysView !== viewFor) {
    viewFor = keysView
    if (keysOn()) viewX = (keyX(settings.octave) + keyX(settings.octave + 16)) / 2
  }

  const [low, high] = [notes[0], notes.at(-1)]
  if (low !== undefined && high !== undefined) {
    // One white key of room at each edge, where the drawing fades.
    const reach = VIEW_WIDTH / 2 - keyWidth
    const inView = (note: number) => Math.abs(keyX(note) - viewX) <= reach
    if (!inView(low) || !inView(high)) {
      // Centers the held notes, or keeps the lowest in view when they are wider than the view.
      viewX = keyX(high) - keyX(low) > 2 * reach ? keyX(low) + reach : (keyX(low) + keyX(high)) / 2
    }
  }
  viewX = Math.min(Math.max(viewX, VIEW_WIDTH / 2), fullWidth - VIEW_WIDTH / 2)
  pianoEl.classList.toggle('at-low', viewX <= VIEW_WIDTH / 2)
  pianoEl.classList.toggle('at-high', viewX >= fullWidth - VIEW_WIDTH / 2)
  pianoGroup.style.transform = `translateX(${VIEW_WIDTH / 2 - viewX}px)`

  const held = new Set(notes)
  for (const [note, { key, mark }] of pianoKeys) {
    key.classList.toggle('on', held.has(note))
    mark.setAttribute('visibility', note === low ? 'visible' : 'hidden')
  }
}

// A chord name such as "Dm7/C", split into its root, quality and bass, so each can have its own weight.
// The quality can hold a slash, as in "m6/9", so only a note at the end is the bass.
function chordNameParts(name: string) {
  const parts = /^([A-G][♯♭]?)(.*?)(\/[A-G][♯♭]?)?$/.exec(name)
  if (!parts) return null
  const [, root, quality, bass] = parts
  const span = (text: string, className: string) => Object.assign(document.createElement('span'), { textContent: text, className })
  return [root ?? '', ...(quality ? [span(quality, 'quality')] : []), ...(bass ? [span(bass, 'bass')] : [])]
}

// The chord's name. With none, the closest chord and the notes left over, or that nothing is held or nothing fits.
function showName(name: string, held: number[]) {
  nameEl.className = ''
  const closest = name === '' ? closestChord(held) : null
  const parts = chordNameParts(closest ? closest.name : name)
  if (closest && parts) {
    const extra = Object.assign(document.createElement('span'), { className: 'extra', textContent: `+ ${closest.extra.join(', ')}` })
    nameEl.replaceChildren(...parts, extra)
  } else if (name === '') {
    nameEl.className = 'empty'
    nameEl.textContent = held.length === 0 ? 'Play a few notes' : 'No chord name'
  } else if (parts) {
    nameEl.replaceChildren(...parts)
  } else {
    // An interval, such as "major 3rd", after its lower note: "C major 3rd".
    const lowest = held.length > 0 ? Math.min(...held) : undefined
    const quality = Object.assign(document.createElement('span'), { className: 'quality', textContent: name })
    nameEl.className = 'interval'
    nameEl.replaceChildren(lowest === undefined ? '' : NOTE_NAMES[lowest % 12], quality)
  }
}

// The chords played, oldest first, for guessing the key. A chord joins when it differs from the last one; notes
// that make no chord don't join.
const history: number[][] = []
const pitchClasses = (notes: number[]) => [...new Set(notes.map((m) => m % 12))].sort((a, b) => a - b).join()

function remember(notes: number[]) {
  if (notes.length < 3 || !chordOf(notes)) return
  if (history.length > 0 && pitchClasses(history.at(-1) ?? []) === pitchClasses(notes)) return
  history.push(notes)
  if (history.length > 8) history.shift()
}

// With Move connected and an in-key layout, the pads' key and scale. Otherwise a guess from the recent chords.
function currentKey(): { key: Key | null; auto: boolean } {
  if (last.move && settings.layout !== 'chromatic') return { key: { tonic: settings.key, scale: scaleById(settings.scale) }, auto: false }
  return { key: guessKey(history), auto: true }
}

// The key, then chords that could follow the one held, or with nothing held, the last one played.
function showNext(held: number[]) {
  const { key, auto } = currentKey()
  const next = key ? suggestNext(held.length > 0 ? held : (history.at(-1) ?? []), key) : []
  nextEl.toggleAttribute('hidden', next.length === 0)
  if (!key || next.length === 0) return nextEl.replaceChildren()
  const span = (textContent: string, className: string) => Object.assign(document.createElement('span'), { textContent, className })
  nextEl.replaceChildren(
    span(keyName(key), 'key'),
    ...(auto ? [span('auto', 'auto')] : []),
    span('next', 'then'),
    ...next.map((s) => {
      const chip = span('', 'chord')
      chip.append(...(chordNameParts(s.name) ?? [s.name]), span(s.numeral, 'numeral'))
      return chip
    }),
  )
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
  hintEl.innerHTML = keysOn()
    ? 'Type <kbd>A</kbd>–<kbd>;</kbd> to play &nbsp;·&nbsp; <kbd>Z</kbd> <kbd>X</kbd> octave'
    : STANDALONE
      ? 'Play from any MIDI device, or your keyboard'
      : 'Play notes into this track'

  const notes = [...new Set([...last.notes, ...padNotes(last.pads), ...typed.values()])].sort((a, b) => a - b)
  const bass = notes[0]
  document.body.classList.toggle('held', notes.length > 0)

  notesEl.replaceChildren(
    ...notes.map((m) => Object.assign(document.createElement('li'), { textContent: noteWithOctave(m), className: m === bass ? 'bass' : '' })),
  )
  showPiano(notes)

  const name = nameHeld(notes)
  document.body.classList.toggle('chord', name !== '')
  showName(name, notes)
  remember(notes)
  showNext(notes)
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

// Lets go of every note played on the computer keyboard.
function releaseTyped() {
  if (typed.size === 0) return
  typed.clear()
  show()
}

window.addEventListener('keydown', (event) => {
  // macOS sends no keyup for other keys while Command is held, as in Cmd+Shift+4, so a note let go then would
  // stay on. Command lets go of them all.
  if (event.metaKey) releaseTyped()
  if (!keysOn() || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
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
// A key lifted while the window is in the background never sends keyup. The plugin also sends "background"
// when the app stops being the front app, in case the page doesn't see the window lose focus.
window.addEventListener('blur', releaseTyped)
document.addEventListener('visibilitychange', releaseTyped)
window.__JUCE__?.backend.addEventListener('background', releaseTyped)

const numbers = (value: unknown) => (Array.isArray(value) ? value.filter((n): n is number => typeof n === 'number') : [])

function readInputs(value: unknown): Input[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((item: unknown) => {
    if (typeof item !== 'object' || item === null) return []
    if (!('id' in item) || typeof item.id !== 'string' || !('name' in item) || typeof item.name !== 'string') return []
    return [{ id: item.id, name: item.name, on: 'on' in item && item.on === true, move: 'move' in item && item.move === true }]
  })
}

function readBluetooth(value: unknown): Bluetooth {
  if (typeof value !== 'object' || value === null || !('devices' in value) || !Array.isArray(value.devices)) return null
  return {
    devices: value.devices.flatMap((item: unknown) => {
      if (typeof item !== 'object' || item === null) return []
      if (!('id' in item) || typeof item.id !== 'string' || !('name' in item) || typeof item.name !== 'string') return []
      return [{ id: item.id, name: item.name, connected: 'connected' in item && item.connected === true }]
    }),
    canDisconnect: 'canDisconnect' in value && value.canDisconnect === true,
  }
}

// The Bluetooth MIDI devices macOS knows, with their status. Pairing opens Apple's Bluetooth MIDI window: apps
// can't connect a device themselves (see bluetoothState in Source/ChordName.cpp).
function showBluetooth() {
  const bluetooth = last.bluetooth
  bluetoothSectionEl.toggleAttribute('hidden', bluetooth === null)
  const key = JSON.stringify(bluetooth)
  if (bluetooth === null || bluetoothEl.dataset.shown === key) return
  bluetoothEl.dataset.shown = key
  bluetoothEl.toggleAttribute('hidden', bluetooth.devices.length === 0)
  bluetoothEl.replaceChildren(
    ...bluetooth.devices.map((device) => {
      const row = document.createElement('div')
      row.className = 'input'
      const text = document.createElement('span')
      text.append(
        Object.assign(document.createElement('span'), { className: 'input-name', textContent: device.name }),
        Object.assign(document.createElement('span'), {
          className: 'input-note',
          textContent: device.connected ? 'Connected' : 'Not connected',
        }),
      )
      row.append(text)
      if (device.connected && bluetooth.canDisconnect) {
        const button = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Disconnect' })
        button.addEventListener('click', () => window.__JUCE__?.backend.emitEvent('bluetoothDisconnect', device.id))
        row.append(button)
      }
      return row
    }),
  )
}


// The settings panel: MIDI inputs with a switch each, and Bluetooth MIDI devices. Only the standalone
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
  if (open) panelBodyEl.scrollTop = 0
  openSettingsEl.setAttribute('aria-expanded', String(open))
  ;(open ? closeSettingsEl : openSettingsEl).focus()
}
openSettingsEl.toggleAttribute('hidden', !STANDALONE)
openSettingsEl.addEventListener('click', () => setPanel(true))
closeSettingsEl.addEventListener('click', () => setPanel(false))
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
    bluetooth: readBluetooth('bluetooth' in payload && payload.bluetooth),
  }
  show()
  showInputs()
  showBluetooth()
})

drawPiano()
showSettings()
show()
showInputs()
requestAnimationFrame(() => pianoEl.classList.add('ready'))
