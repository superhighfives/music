// The plugin's UI: Push's four banks of 8 as knobs, a keyboard, and the chord the drones play. The plugin sends
// "params" with each parameter that changed (from here or from host automation) and "drones" with the notes the
// drones play. Turning a knob sends "begin", "set" and "end", so hosts record it as one gesture.
// Keys, the keyboard and the settings panel work like Chord Name's (tools/plugins/chord-name/ui/main.ts), and the
// chord is named with the same code. After the chord come its key and three chords that could follow, from the
// same code as Chord Name's suggestions. Clicking one plays it.
import {
  SCALES,
  NOTE_NAMES,
  type Key,
  type Suggestion,
  chordOf,
  closestChord,
  guessKey,
  keyName,
  nameHeld,
  noteWithOctave,
  scaleById,
  suggestNext,
} from '../../../music/music.ts'

type Param = { id: string; name: string; value: number; text: string; default: number; steps: number }
type Juce = {
  initialisationData?: { settings?: unknown[]; standalone?: unknown[]; presets?: unknown[] }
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

// The banks, in the order Push shows them (see createLayout in Source/Amber.cpp). Names, values and ranges come
// from the plugin. Empty slots stand for the encoders Push leaves unused.
const BANKS: { title: string; ids: string[] }[] = [
  { title: 'Mix', ids: ['droneLevel', 'noiseLevel', 'hiss', 'crackle', 'found', 'echoMix', 'reverbMix', 'output'] },
  { title: 'Sound', ids: ['hold', 'swell', 'glide', 'harmonics', 'detune', 'droneTone', 'noiseTone', 'noiseColor'] },
  { title: 'Found', ids: ['scrape', 'steps', 'melody', 'glass', 'distance', 'drift', 'wow', 'width'] },
  { title: 'Space', ids: ['echoTime', 'echoSync', 'echoFeedback', 'size', 'lowCut', 'highCut'] },
]
// On/off parameters, shown as a button.
const SWITCHES = new Set(['hold'])

const backend = window.__JUCE__?.backend
const send = (id: string, payload: unknown) => backend?.emitEvent(id, payload)

function element<T extends Element>(id: string, type: new () => T): T {
  const found = document.getElementById(id)
  if (!(found instanceof type)) throw new Error(`index.html needs #${id}`)
  return found
}

const controlsEl = element('controls', HTMLElement)
const statusEl = element('status', HTMLElement)
const nameEl = element('name', HTMLElement)
const notesEl = element('notes', HTMLElement)
const pianoEl = element('piano', SVGSVGElement)
const keysEl = element('keys', HTMLButtonElement)
const octaveEl = element('octave', HTMLElement)
const hintEl = element('hint', HTMLElement)
const openSettingsEl = element('open-settings', HTMLButtonElement)
const panelEl = element('panel', HTMLElement)
const closeSettingsEl = element('close-settings', HTMLButtonElement)
const panelBodyEl = element('panel-body', HTMLElement)
const outputEl = element('output', HTMLSelectElement)
const tempoEl = element('tempo', HTMLInputElement)
const tempoPickEl = element('tempo-pick', HTMLElement)
const STANDALONE = window.__JUCE__?.initialisationData?.standalone?.[0] === true
const inputsEl = element('inputs', HTMLElement)
const bluetoothEl = element('bluetooth', HTMLElement)
const bluetoothSectionEl = element('bluetooth-section', HTMLElement)
const pairEl = element('pair', HTMLButtonElement)
const presetEl = element('preset', HTMLSelectElement)
const presetShownEl = element('preset-shown', HTMLElement)
const keyRootEl = element('key-root', HTMLSelectElement)
const keyScaleEl = element('key-scale', HTMLSelectElement)
const keyRootShownEl = element('key-root-shown', HTMLElement)
const keyScaleShownEl = element('key-scale-shown', HTMLElement)
const keyScalePickEl = element('key-scale-pick', HTMLElement)
const keySplitEl = element('key-split', HTMLElement)
const nextEl = element('next', HTMLElement)

const SVG = 'http://www.w3.org/2000/svg'
function svg(name: string, attributes: Record<string, string | number>) {
  const el = document.createElementNS(SVG, name)
  for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, String(value))
  return el
}

// A knob is an ARIA slider: drag up or down, use the arrow keys, or double-click to reset. Its arc covers 270°.
const ARC = 0.75 * 2 * Math.PI * 15
type Knob = { el: HTMLElement; dial: Element; value: HTMLElement; name: HTMLElement; param?: Param; dragging: boolean }
const knobs = new Map<string, Knob>()

function setParam(id: string, value: number) {
  send('begin', id)
  send('set', { id, value: Math.min(1, Math.max(0, value)) })
  send('end', id)
}

function knob(id: string): HTMLElement {
  const cell = document.createElement('div')
  cell.className = 'knob'
  const name = Object.assign(document.createElement('span'), { className: 'knob-name' })
  const value = Object.assign(document.createElement('span'), { className: 'knob-value' })

  if (SWITCHES.has(id)) {
    const button = Object.assign(document.createElement('button'), { type: 'button', className: 'toggle' })
    button.setAttribute('aria-pressed', 'false')
    button.addEventListener('click', () => {
      const k = knobs.get(id)
      if (k?.param) setParam(id, k.param.value >= 0.5 ? 0 : 1)
    })
    cell.append(button, name, value)
    knobs.set(id, { el: button, dial: button, value, name, dragging: false })
    button.setAttribute('aria-labelledby', `${id}-name`)
    name.id = `${id}-name`
    return cell
  }

  const dial = svg('svg', { viewBox: '0 0 38 38', class: 'dial', 'aria-hidden': 'true' })
  const track = svg('circle', { cx: 19, cy: 19, r: 15, class: 'track', 'stroke-dasharray': `${ARC} 1000` })
  const fill = svg('circle', { cx: 19, cy: 19, r: 15, class: 'fill', 'stroke-dasharray': `0 1000` })
  dial.append(track, fill)
  const slider = document.createElement('div')
  slider.className = 'slider'
  slider.tabIndex = 0
  slider.setAttribute('role', 'slider')
  slider.setAttribute('aria-valuemin', '0')
  slider.setAttribute('aria-valuemax', '1')
  slider.setAttribute('aria-labelledby', `${id}-name`)
  name.id = `${id}-name`
  slider.append(dial)
  cell.append(slider, name, value)
  const k: Knob = { el: slider, dial: fill, value, name, dragging: false }
  knobs.set(id, k)

  // Dragging 200 px covers the whole range; Shift makes it finer. The value runs on locally while dragging, so
  // a stepped parameter such as Root moves one step per stretch of drag, not back and forth with the snaps.
  let start = 0
  let from = 0
  slider.addEventListener('pointerdown', (event) => {
    if (!k.param || event.button !== 0) return
    slider.setPointerCapture(event.pointerId)
    slider.focus()
    k.dragging = true
    start = event.clientY
    from = k.param.value
    send('begin', id)
  })
  slider.addEventListener('pointermove', (event) => {
    if (!k.dragging) return
    const value = Math.min(1, Math.max(0, from + ((start - event.clientY) / 200) * (event.shiftKey ? 0.1 : 1)))
    send('set', { id, value })
    paint(k, value)
  })
  const stop = () => {
    if (!k.dragging) return
    k.dragging = false
    send('end', id)
  }
  slider.addEventListener('pointerup', stop)
  slider.addEventListener('pointercancel', stop)
  slider.addEventListener('dblclick', () => k.param && setParam(id, k.param.default))
  value.addEventListener('click', () => editValue(id, k))
  slider.addEventListener('keydown', (event) => {
    if (!k.param) return
    const step = k.param.steps > 1 && k.param.steps < 1000 ? 1 / (k.param.steps - 1) : 0.01
    const keys: Record<string, number> = {
      ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step, PageUp: 0.1, PageDown: -0.1,
      Home: -1, End: 1,
    }
    const change = keys[event.key]
    if (change === undefined) return
    event.preventDefault()
    // Keys don't play notes while a knob has focus and takes them.
    event.stopPropagation()
    setParam(id, k.param.value + change)
  })
  return cell
}

// Continuous parameters take a typed value: click the number, type, and press Enter. The plugin reads it in the
// parameter's units, so "1.2k" is 1200 Hz and "250 ms" works for seconds. Escape, or clicking away with nothing
// changed, keeps the old value. Stepped ones (Key, Hold) don't: they have few values to choose from.
const isContinuous = (param?: Param) => param !== undefined && (param.steps <= 1 || param.steps > 1000)

function editValue(id: string, k: Knob) {
  if (!isContinuous(k.param) || k.value.querySelector('input')) return
  const before = k.param?.text ?? ''
  const input = Object.assign(document.createElement('input'), { type: 'text', value: before, className: 'value-input', spellcheck: false })
  input.setAttribute('aria-label', `${k.name.textContent ?? id} value`)
  releaseTyped()
  k.value.replaceChildren(input)
  input.select()
  let done = false
  const finish = (commit: boolean) => {
    if (done) return
    done = true
    const text = input.value.trim()
    k.value.textContent = k.param?.text ?? before
    if (commit && text !== '' && text !== before) send('text', { id, text })
    k.el.focus()
  }
  input.addEventListener('keydown', (event) => {
    event.stopPropagation()
    if (event.key === 'Enter') finish(true)
    else if (event.key === 'Escape') finish(false)
  })
  input.addEventListener('blur', () => finish(true))
}

function paint(k: Knob, value: number) {
  k.dial.setAttribute('stroke-dasharray', `${value * ARC} 1000`)
}

for (const [index, bank] of BANKS.entries()) {
  const section = document.createElement('section')
  section.className = 'bank'
  const heading = document.createElement('h2')
  heading.append(Object.assign(document.createElement('span'), { textContent: bank.title }), Object.assign(document.createElement('span'), { textContent: `Bank ${index + 1}` }))
  const grid = Object.assign(document.createElement('div'), { className: 'knobs' })
  grid.append(...bank.ids.map(knob))
  for (let i = bank.ids.length; i < 8; i++) {
    const empty = Object.assign(document.createElement('div'), { className: 'knob empty' })
    empty.setAttribute('aria-hidden', 'true')
    empty.append(Object.assign(document.createElement('span'), { className: 'empty-dial' }), Object.assign(document.createElement('span'), { className: 'knob-name', textContent: '—' }))
    grid.append(empty)
  }
  section.append(heading, grid)
  controlsEl.append(section)
}

backend?.addEventListener('params', (payload) => {
  if (!Array.isArray(payload)) return
  for (const param of payload as Param[]) {
    const k = knobs.get(param.id)
    if (!k) continue
    k.param = param
    k.name.textContent = param.name
    k.value.classList.toggle('editable', isContinuous(param))
    if (!k.value.querySelector('input')) k.value.textContent = param.text
    if (SWITCHES.has(param.id)) {
      k.el.setAttribute('aria-pressed', String(param.value >= 0.5))
      continue
    }
    k.el.setAttribute('aria-valuenow', String(param.value))
    k.el.setAttribute('aria-valuetext', param.text)
    // Don't move a knob under the pointer; the value it sent is already the newest.
    if (!k.dragging) paint(k, param.value)
  }
  showSync()
  showNext()
})

// Sync: with a note value chosen, the echo follows the tempo (the host's, or in the standalone app, its Tempo
// setting), so Echo time dims and shows the time Sync sets. The beats match syncBeats in Source/Engine.h.
const SYNC_BEATS = [0.25, 0.375, 1 / 3, 0.5, 0.75, 2 / 3, 1, 1.5, 2]
let tempo = 120

function showSync() {
  const time = knobs.get('echoTime')
  const sync = knobs.get('echoSync')?.param
  if (!time?.param || !sync) return
  const beats = SYNC_BEATS[Math.round(sync.value * SYNC_BEATS.length) - 1]
  time.el.closest('.knob')?.classList.toggle('synced', beats !== undefined)
  if (time.value.querySelector('input')) return
  time.value.textContent = beats === undefined ? time.param.text : `${Math.round(Math.min(2000, (beats * 60000) / tempo))} ms`
  time.value.title = beats === undefined ? '' : `Set by Sync at ${Math.round(tempo)} BPM`
}

backend?.addEventListener('tempo', (payload) => {
  if (typeof payload !== 'number' || payload <= 0) return
  tempo = payload
  showSync()
})

// The keyboard: Chord Name's drawing (tools/plugins/chord-name/ui/main.ts), all 128 notes in one group, slid so
// the part that matters sits in the 396 × 46 view. The drones' notes light, and the lowest gets a dot. Clicking a key plays it, like a key on the computer keyboard.
const VIEW_WIDTH = 396
const BLACK_KEYS = new Set([1, 3, 6, 8, 10])
const keyWidth = VIEW_WIDTH / 21
const pianoKeys = new Map<number, { key: SVGElement; mark: SVGElement }>()
const pianoGroup = svg('g', { class: 'keys' })
const whitesBelow = (note: number) => {
  let count = 0
  for (let n = 0; n < note; n++) if (!BLACK_KEYS.has(n % 12)) count++
  return count
}
const keyX = (note: number) => whitesBelow(note) * keyWidth + (BLACK_KEYS.has(note % 12) ? 0 : keyWidth / 2)
const fullWidth = whitesBelow(128) * keyWidth
let viewX = keyX(60)
let viewFor = ''
let drones: { notes: number[]; held: boolean } = { notes: [], held: false }

function drawPiano() {
  const whites: SVGElement[] = []
  const blacks: SVGElement[] = []
  for (let note = 0; note < 128; note++) {
    const black = BLACK_KEYS.has(note % 12)
    const [x, w, h] = black ? [keyX(note) - keyWidth * 0.31, keyWidth * 0.62, 28] : [keyX(note) - keyWidth / 2, keyWidth, 46]
    const key = svg('rect', { x: x + 0.5, y: 0.5, width: w - 1, height: h - 1, rx: 3, class: black ? 'black' : 'white' })
    key.dataset.note = String(note)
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

function showPiano() {
  const notes = drones.notes
  // Turning Keys on, or changing its octave, looks at the keys' range: from its C to the E above the next C.
  const keysView = settings.keys ? String(settings.octave) : 'off'
  if (keysView !== viewFor) {
    viewFor = keysView
    if (settings.keys) viewX = (keyX(settings.octave) + keyX(settings.octave + 16)) / 2
  }
  const [low, high] = [notes[0], notes.at(-1)]
  if (low !== undefined && high !== undefined) {
    const reach = VIEW_WIDTH / 2 - keyWidth
    const inView = (note: number) => Math.abs(keyX(note) - viewX) <= reach
    if (!inView(low) || !inView(high)) viewX = keyX(high) - keyX(low) > 2 * reach ? keyX(low) + reach : (keyX(low) + keyX(high)) / 2
  }
  viewX = Math.min(Math.max(viewX, VIEW_WIDTH / 2), fullWidth - VIEW_WIDTH / 2)
  pianoEl.classList.toggle('at-low', viewX <= VIEW_WIDTH / 2)
  pianoEl.classList.toggle('at-high', viewX >= fullWidth - VIEW_WIDTH / 2)
  pianoGroup.style.transform = `translateX(${VIEW_WIDTH / 2 - viewX}px)`
  const lit = new Set(notes)
  for (const [note, { key, mark }] of pianoKeys) {
    key.classList.toggle('on', lit.has(note))
    mark.setAttribute('visibility', note === low ? 'visible' : 'hidden')
  }
}

// Notes held with the pointer on the keyboard. They go to the plugin with the computer keyboard's notes.
const clicked = new Set<number>()
pianoEl.addEventListener('pointerdown', (event) => {
  const note = event.target instanceof SVGElement ? Number(event.target.dataset.note) : NaN
  if (!Number.isInteger(note) || event.button !== 0) return
  pianoEl.setPointerCapture(event.pointerId)
  clicked.add(note)
  sendTyped()
})
const releaseClicked = () => {
  if (clicked.size === 0) return
  clicked.clear()
  sendTyped()
}
pianoEl.addEventListener('pointerup', releaseClicked)
pianoEl.addEventListener('pointercancel', releaseClicked)

// The chord, as Chord Name shows it (tools/plugins/chord-name/ui/main.ts), but smaller: a name such as "Dm7/C"
// split into its root, quality and bass, so each can have its own color. The quality can hold a slash, as in
// "m6/9", so only a note at the end is the bass.
function chordNameParts(name: string) {
  const parts = /^([A-G][♯♭]?)(.*?)(\/[A-G][♯♭]?)?$/.exec(name)
  if (!parts) return null
  const [, root, quality, bass] = parts
  const span = (text: string, className: string) => Object.assign(document.createElement('span'), { textContent: text, className })
  return [root ?? '', ...(quality ? [span(quality, 'quality')] : []), ...(bass ? [span(bass, 'bass')] : [])]
}

// The name. With none, the closest chord and the notes left over. An interval follows its lower note, as in
// "C major 3rd". Notes that nothing fits show only as chips.
function showName(notes: number[]) {
  nameEl.className = ''
  const name = nameHeld(notes)
  const closest = name === '' ? closestChord(notes) : null
  const parts = chordNameParts(closest ? closest.name : name)
  if (closest && parts) {
    nameEl.replaceChildren(...parts, Object.assign(document.createElement('span'), { className: 'extra', textContent: `+ ${closest.extra.join(', ')}` }))
  } else if (parts) {
    nameEl.replaceChildren(...parts)
  } else if (name !== '' && notes[0] !== undefined) {
    nameEl.className = 'interval'
    nameEl.replaceChildren(NOTE_NAMES[notes[0] % 12] ?? '', Object.assign(document.createElement('span'), { className: 'quality', textContent: name }))
  } else {
    nameEl.replaceChildren()
  }
}

// The chords the drones have played, oldest first, for guessing the key. A chord joins when it differs from the
// last one; notes that make no chord don't join.
const history: number[][] = []
const pitchClasses = (notes: number[]) => [...new Set(notes.map((m) => m % 12))].sort((a, b) => a - b).join()

function remember(notes: number[]) {
  if (notes.length < 3 || !chordOf(notes)) return
  if (history.length > 0 && pitchClasses(history.at(-1) ?? []) === pitchClasses(notes)) return
  history.push(notes)
  if (history.length > 8) history.shift()
}

// The key: the root and scale chosen in the header, as Live's Scale menus list them, or with the root on Auto,
// a guess from the recent chords. Plug-ins can't read Live's Scale, so Auto is the default, and the scale menu
// hides while it is on. The choice is saved with the UI's settings.
const ROOT_NAMES = ['C', 'C♯/D♭', 'D', 'D♯/E♭', 'E', 'F', 'F♯/G♭', 'G', 'G♯/A♭', 'A', 'A♯/B♭', 'B']
const autoOption = new Option('Auto', 'auto')
keyRootEl.replaceChildren(autoOption, ...ROOT_NAMES.map((name, pc) => new Option(name, String(pc))))
keyScaleEl.replaceChildren(...SCALES.map((scale) => new Option(scale.name, scale.id)))

function currentKey(): { key: Key | null; auto: boolean } {
  if (settings.root === null) return { key: guessKey(history), auto: true }
  return { key: { tonic: settings.root, scale: scaleById(settings.scale) }, auto: false }
}

function showKey() {
  const { key, auto } = currentKey()
  autoOption.textContent = auto && key ? `Auto · ${keyName(key)}` : 'Auto'
  keyRootEl.value = settings.root === null ? 'auto' : String(settings.root)
  keyScaleEl.value = settings.scale
  keyScalePickEl.hidden = auto
  keySplitEl.classList.toggle('single', auto)
  // The faces show the selects' choices (see .pick in index.html).
  keyRootShownEl.textContent = keyRootEl.selectedOptions[0]?.textContent ?? ''
  keyScaleShownEl.textContent = keyScaleEl.selectedOptions[0]?.textContent ?? ''
}

for (const select of [keyRootEl, keyScaleEl]) {
  select.addEventListener('change', () => {
    const root = keyRootEl.value === 'auto' ? null : Number(keyRootEl.value)
    // Leaving Auto keeps the scale it guessed, so Auto · F major then F reads F major.
    const guessed = settings.root === null && select === keyRootEl ? currentKey().key : null
    save({ ...settings, root, scale: guessed ? guessed.scale.id : keyScaleEl.value })
    // Keys go back to playing notes, not to the menu's type-ahead.
    select.blur()
    showNext()
  })
}

// Chords that could follow: from the chord playing, or with the drones silent, the last one played. Pressing
// one plays it until you let go, so with Hold on the drones keep it. The buttons stay put while one is pressed,
// though the chord it plays changes them, so the press ends on the button it started on. A press lasts at least
// MIN_PRESS ms: the audio thread reads the notes once per block, so a quicker click could come and go unheard.
const MIN_PRESS = 150
const suggested = new Set<number>()
let pressedAt = 0
let shownNext = ''

function releaseSuggested() {
  if (suggested.size === 0) return
  const wait = pressedAt + MIN_PRESS - performance.now()
  if (wait > 0) {
    setTimeout(releaseSuggested, wait)
    return
  }
  suggested.clear()
  sendTyped()
  showNext()
}
window.addEventListener('pointerup', releaseSuggested)
window.addEventListener('pointercancel', releaseSuggested)
window.addEventListener('blur', releaseSuggested)

function showNext() {
  if (suggested.size > 0) return
  const { key, auto } = currentKey()
  const from = drones.held && drones.notes.length > 0 ? drones.notes : (history.at(-1) ?? [])
  const next: Suggestion[] = key ? suggestNext(from, key) : []
  const shown = JSON.stringify([key && keyName(key), auto, next])
  if (shown === shownNext) return
  shownNext = shown
  nextEl.parentElement?.toggleAttribute('hidden', next.length === 0)
  showKey()
  nextEl.replaceChildren(
    ...next.map((suggestion) => {
      const button = Object.assign(document.createElement('button'), { type: 'button', className: 'chord' })
      button.append(...(chordNameParts(suggestion.name) ?? [suggestion.name]), Object.assign(document.createElement('span'), { className: 'numeral', textContent: suggestion.numeral }))
      button.title = `Play ${suggestion.name} (${suggestion.notes.map(noteWithOctave).join(' ')})`
      const press = () => {
        releaseTyped()
        suggested.clear()
        for (const note of suggestion.notes) suggested.add(note)
        pressedAt = performance.now()
        sendTyped()
      }
      button.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return
        press()
      })
      button.addEventListener('keydown', (event) => {
        if ((event.key === 'Enter' || event.key === ' ') && !event.repeat) {
          event.preventDefault()
          event.stopPropagation()
          press()
        }
      })
      button.addEventListener('keyup', (event) => {
        if (event.key === 'Enter' || event.key === ' ') releaseSuggested()
      })
      return button
    }),
  )
}

// The drones' notes, lowest first, and whether notes are held. The lowest note's chip is marked, as the bass.
backend?.addEventListener('drones', (payload) => {
  const { notes, held } = payload as { notes: number[]; held: boolean }
  drones = { notes: [...notes].sort((a, b) => a - b), held }
  if (held) remember(drones.notes)
  document.body.classList.toggle('held', held)
  statusEl.textContent = held ? 'Holding' : 'Resting'
  showName(drones.notes)
  notesEl.replaceChildren(
    ...drones.notes.map((m, i) => Object.assign(document.createElement('li'), { textContent: noteWithOctave(m), className: i === 0 ? 'bass' : '' })),
  )
  showPiano()
  showNext()
})

// Keys: the computer keyboard, as in Live. The middle row plays white keys from C, the row above plays black
// keys, and Z and X change the octave. Codes name physical keys, so the layout of the keyboard does not matter.
const KEY_NOTES: Record<string, number> = {
  KeyA: 0, KeyW: 1, KeyS: 2, KeyE: 3, KeyD: 4, KeyF: 5, KeyT: 6, KeyG: 7, KeyY: 8, KeyH: 9,
  KeyU: 10, KeyJ: 11, KeyK: 12, KeyO: 13, KeyL: 14, KeyP: 15, Semicolon: 16,
}
// The lowest note on the computer keyboard: C3, as in Live, and the highest that keeps every key under 128.
const KEYS_LOW = 60
const KEYS_TOP = 108

// Keys and its octave, the key (a root pitch class, or null for Auto, and a scale's id), and the standalone
// app's tempo, which a host's tempo replaces.
type Settings = { keys: boolean; octave: number; root: number | null; scale: string; tempo: number }
const DEFAULTS: Settings = { keys: true, octave: KEYS_LOW, root: null, scale: 'major', tempo: 120 }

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
    keys: 'keys' in parsed && typeof parsed.keys === 'boolean' ? parsed.keys : DEFAULTS.keys,
    octave:
      'octave' in parsed && typeof parsed.octave === 'number' && parsed.octave % 12 === 0 && parsed.octave >= 0 && parsed.octave <= KEYS_TOP
        ? parsed.octave
        : DEFAULTS.octave,
    root: 'root' in parsed && typeof parsed.root === 'number' && Number.isInteger(parsed.root) && parsed.root >= 0 && parsed.root < 12 ? parsed.root : null,
    scale: 'scale' in parsed && SCALES.some((x) => x.id === parsed.scale) ? String(parsed.scale) : DEFAULTS.scale,
    tempo: 'tempo' in parsed && typeof parsed.tempo === 'number' && parsed.tempo >= 40 && parsed.tempo <= 240 ? parsed.tempo : DEFAULTS.tempo,
  }
}

let settings = readSettings(window.__JUCE__?.initialisationData?.settings?.[0])
// Computer keys held down, and the note each one started, so a key lifted after an octave change stops its note.
const typed = new Map<string, number>()

function sendTyped() {
  send('keys', [...new Set([...typed.values(), ...clicked, ...suggested])])
}

function showSettings() {
  if (document.activeElement !== tempoEl) tempoEl.value = String(settings.tempo)
  keysEl.setAttribute('aria-pressed', String(settings.keys))
  octaveEl.textContent = noteWithOctave(settings.octave)
  showKey()
  showPiano()
  hintEl.innerHTML = settings.keys
    ? 'Type <kbd>A</kbd>–<kbd>;</kbd> to play &nbsp;·&nbsp; <kbd>Z</kbd> <kbd>X</kbd> octave &nbsp;·&nbsp; Drag a knob, or click its value to type'
    : 'Play from any MIDI device, or the computer keyboard (top right) &nbsp;·&nbsp; Drag a knob, or click its value to type'
}

function save(next: Settings) {
  settings = next
  send('settings', settings)
  showSettings()
}

keysEl.addEventListener('click', () => {
  releaseTyped()
  save({ ...settings, keys: !settings.keys })
})

// Lets go of every note played on the computer keyboard.
function releaseTyped() {
  if (typed.size === 0) return
  typed.clear()
  sendTyped()
}

window.addEventListener('keydown', (event) => {
  // macOS sends no keyup for other keys while Command is held, as in Cmd+Shift+4, so a note let go then would
  // stay on. Command lets go of them all.
  if (event.metaKey) releaseTyped()
  if (!settings.keys || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
  if (event.target instanceof HTMLSelectElement || event.target instanceof HTMLInputElement || !panelEl.hidden) return
  const offset = KEY_NOTES[event.code]
  if (offset !== undefined) {
    typed.set(event.code, settings.octave + offset)
    sendTyped()
  } else if (event.code === 'KeyZ' || event.code === 'KeyX') {
    const octave = settings.octave + (event.code === 'KeyZ' ? -12 : 12)
    if (octave >= 0 && octave <= KEYS_TOP) save({ ...settings, octave })
  } else {
    return
  }
  event.preventDefault()
})
window.addEventListener('keyup', (event) => {
  if (typed.delete(event.code)) sendTyped()
})
// A key lifted while the window is in the background never sends keyup. The plugin also sends "background"
// when the app stops being the front app, in case the page doesn't see the window lose focus.
window.addEventListener('blur', releaseTyped)
document.addEventListener('visibilitychange', releaseTyped)
backend?.addEventListener('background', releaseTyped)

// The settings panel, only in the standalone app: the audio output, MIDI inputs with a switch each, and
// Bluetooth MIDI devices. In a DAW, the DAW chooses the audio and MIDI.
type Input = { id: string; name: string; on: boolean }
type BluetoothDevice = { id: string; name: string; connected: boolean }
type Bluetooth = { devices: BluetoothDevice[]; canDisconnect: boolean } | null
type Output = { devices: string[]; current: string }

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null

function readInputs(value: unknown): Input[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((item: unknown) => {
    if (!isObject(item) || typeof item.id !== 'string' || typeof item.name !== 'string') return []
    return [{ id: item.id, name: item.name, on: item.on === true }]
  })
}

function readBluetooth(value: unknown): Bluetooth {
  if (!isObject(value) || !Array.isArray(value.devices)) return null
  return {
    devices: value.devices.flatMap((item: unknown) => {
      if (!isObject(item) || typeof item.id !== 'string' || typeof item.name !== 'string') return []
      return [{ id: item.id, name: item.name, connected: item.connected === true }]
    }),
    canDisconnect: value.canDisconnect === true,
  }
}

function readOutput(value: unknown): Output {
  if (!isObject(value) || !Array.isArray(value.devices)) return { devices: [], current: '' }
  return {
    devices: value.devices.filter((name): name is string => typeof name === 'string'),
    current: typeof value.current === 'string' ? value.current : '',
  }
}

function showOutput(output: Output) {
  const key = JSON.stringify(output)
  if (outputEl.dataset.shown === key) return
  outputEl.dataset.shown = key
  // A device that is gone still shows, so the list never claims a different device than the one in use.
  const names = output.current !== '' && !output.devices.includes(output.current) ? [output.current, ...output.devices] : output.devices
  outputEl.replaceChildren(...names.map((name) => new Option(name, name, false, name === output.current)))
  outputEl.disabled = names.length === 0
}
outputEl.addEventListener('change', () => send('output', outputEl.value))
tempoEl.addEventListener('change', () => {
  const bpm = Math.round(Number(tempoEl.value))
  const tempo = Number.isFinite(bpm) ? Math.min(240, Math.max(40, bpm)) : settings.tempo
  tempoEl.value = String(tempo)
  save({ ...settings, tempo })
  send('tempo', tempo)
})
tempoEl.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') tempoEl.blur()
  if (event.key === 'Escape') {
    tempoEl.value = String(settings.tempo)
    tempoEl.blur()
  }
})
tempoEl.addEventListener('focus', () => tempoEl.select())
tempoPickEl.hidden = !STANDALONE

function showInputs(inputs: Input[]) {
  const key = JSON.stringify(inputs)
  if (inputsEl.dataset.shown === key) return
  inputsEl.dataset.shown = key
  if (inputs.length === 0) {
    inputsEl.replaceChildren(Object.assign(document.createElement('p'), { className: 'none', textContent: 'No MIDI devices. Connect one, or play with Keys.' }))
    return
  }
  inputsEl.replaceChildren(
    ...inputs.map((input) => {
      const row = document.createElement('label')
      row.className = 'input'
      const text = document.createElement('span')
      text.append(Object.assign(document.createElement('span'), { className: 'input-name', textContent: input.name }))
      const toggle = Object.assign(document.createElement('input'), { type: 'checkbox', checked: input.on, className: 'switch' })
      toggle.setAttribute('role', 'switch')
      toggle.addEventListener('change', () => send('input', { id: input.id, on: toggle.checked }))
      row.append(text, toggle)
      return row
    }),
  )
}

// The Bluetooth MIDI devices macOS knows, with their status. Pairing opens Apple's Bluetooth MIDI window: apps
// can't connect a device themselves.
function showBluetooth(bluetooth: Bluetooth) {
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
        Object.assign(document.createElement('span'), { className: 'input-note', textContent: device.connected ? 'Connected' : 'Not connected' }),
      )
      row.append(text)
      if (device.connected && bluetooth.canDisconnect) {
        const button = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Disconnect' })
        button.addEventListener('click', () => send('bluetoothDisconnect', device.id))
        row.append(button)
      }
      return row
    }),
  )
}
pairEl.addEventListener('click', () => send('bluetoothPair', null))

backend?.addEventListener('devices', (payload) => {
  if (!isObject(payload)) return
  showOutput(readOutput(payload.output))
  showInputs(readInputs(payload.inputs))
  showBluetooth(readBluetooth(payload.bluetooth))
})

const setPanel = (open: boolean) => {
  if (open) releaseTyped()
  panelEl.toggleAttribute('hidden', !open)
  if (open) panelBodyEl.scrollTop = 0
  openSettingsEl.setAttribute('aria-expanded', String(open))
  ;(open ? closeSettingsEl : openSettingsEl).focus()
}
openSettingsEl.toggleAttribute('hidden', !STANDALONE)
openSettingsEl.addEventListener('click', () => setPanel(true))
closeSettingsEl.addEventListener('click', () => setPanel(false))
// Settings… in the macOS app menu (Cmd+,).
backend?.addEventListener('openSettings', () => setPanel(true))
window.addEventListener('keydown', (event) => {
  if (event.code === 'Escape' && !panelEl.hidden) setPanel(false)
})

// The presets: a menu in the header, which the host's program list matches. The plugin sends the preset in use
// and whether the sound has changed since. Then the menu says "edited", and choosing the preset again goes
// back to it.
const presetNames = (window.__JUCE__?.initialisationData?.presets?.[0] ?? []) as unknown
const PRESETS = Array.isArray(presetNames) ? presetNames.filter((n): n is string => typeof n === 'string') : []
// The "edited" option only labels the menu: it is hidden and disabled, so type-ahead can't choose it either.
const editedOption = Object.assign(new Option('', 'edited'), { hidden: true, disabled: true })
presetEl.replaceChildren(...PRESETS.map((name, i) => new Option(name, String(i))), editedOption)
let preset = { index: 0, edited: false }
const showPreset = () => {
  editedOption.textContent = `${PRESETS[preset.index] ?? 'Preset'} (edited)`
  presetEl.value = preset.edited ? 'edited' : String(preset.index)
  presetShownEl.replaceChildren(
    PRESETS[preset.index] ?? 'Preset',
    // Edited: an amber asterisk after the name, the usual mark for changes. (A dot would read as the status
    // light.) The hidden menu option still says "(edited)" for screen readers.
    ...(preset.edited ? [Object.assign(document.createElement('span'), { className: 'edited', title: 'Edited', textContent: '*' })] : []),
  )
}
presetEl.addEventListener('change', () => {
  if (presetEl.value === 'edited') showPreset()
  else send('preset', Number(presetEl.value))
  // Keys go back to playing notes, not to the menu's type-ahead.
  presetEl.blur()
})
backend?.addEventListener('preset', (payload) => {
  const { index, edited } = payload as { index: number; edited: boolean }
  preset = { index, edited }
  showPreset()
})

// The header's menus (.pick in index.html). Opened with the pointer, they show no focus ring. After a choice,
// focus goes back to the page, so Keys play notes, and the hover look waits for the pointer to leave: WebKit
// doesn't update :hover after a native menu closes until the mouse moves on and off.
for (const pick of document.querySelectorAll<HTMLElement>('.pick')) {
  const select = pick.querySelector('select')
  if (!select) continue
  select.addEventListener('pointerdown', () => pick.classList.add('pointer'))
  select.addEventListener('keydown', () => pick.classList.remove('pointer'))
  const done = () => {
    pick.classList.add('quiet')
    select.blur()
  }
  select.addEventListener('change', done)
  select.addEventListener('blur', () => pick.classList.remove('pointer'))
  pick.addEventListener('pointerleave', () => pick.classList.remove('quiet'))
}

// The standalone app's tempo goes to the plugin when the page loads. In a host it changes nothing.
if (STANDALONE) send('tempo', settings.tempo)

drawPiano()
showSettings()
showNext()
showPreset()

send('ready', null)
