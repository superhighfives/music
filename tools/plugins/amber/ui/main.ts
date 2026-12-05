// The plugin's UI: one slider per parameter. The plugin sends "params" with each parameter that changed (from
// here or from host automation) and "drones" with the notes the drones play. Moving a slider sends "begin",
// "set" and "end", so hosts record it as one gesture.
// Keys and the settings panel work like Chord Name's (tools/plugins/chord-name/ui/main.ts).
import { noteWithOctave } from '../../../music/music.ts'

type Param = { id: string; name: string; value: number; text: string; default: number; steps: number }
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

// The layout: two columns of sections, then Space across both. Names, values and ranges come from the plugin.
type Section = { title: string; ids: string[] }
const COLUMNS: Section[][] = [
  [{ title: 'Drones', ids: ['droneLevel', 'droneRoot', 'harmonics', 'detune', 'droneTone', 'swell', 'rest', 'hold'] }],
  [
    { title: 'Noise', ids: ['noiseLevel', 'noiseColor', 'noiseTone'] },
    { title: 'Tape', ids: ['hiss', 'crackle', 'wow'] },
  ],
]
const WIDE: Section = { title: 'Space', ids: ['echoTime', 'echoFeedback', 'echoMix', 'reverbMix', 'output'] }
// On/off parameters, shown as a switch.
const SWITCHES = new Set(['hold'])

const backend = window.__JUCE__?.backend
const send = (id: string, payload: unknown) => backend?.emitEvent(id, payload)

function element<T extends Element>(id: string, type: new () => T): T {
  const found = document.getElementById(id)
  if (!(found instanceof type)) throw new Error(`index.html needs #${id}`)
  return found
}

const controlsEl = element('controls', HTMLElement)
const dronesEl = element('drones', HTMLElement)
const keysEl = element('keys', HTMLButtonElement)
const octaveEl = element('octave', HTMLElement)
const hintEl = element('hint', HTMLElement)
const openSettingsEl = element('open-settings', HTMLButtonElement)
const panelEl = element('panel', HTMLElement)
const closeSettingsEl = element('close-settings', HTMLButtonElement)
const panelBodyEl = element('panel-body', HTMLElement)
const outputEl = element('output', HTMLSelectElement)
const inputsEl = element('inputs', HTMLElement)
const bluetoothEl = element('bluetooth', HTMLElement)
const bluetoothSectionEl = element('bluetooth-section', HTMLElement)
const pairEl = element('pair', HTMLButtonElement)

type Control = { input: HTMLInputElement; name: HTMLElement; output: HTMLOutputElement; param?: Param; active: boolean }
const controls = new Map<string, Control>()

function control(id: string): HTMLElement {
  const row = document.createElement('label')
  row.className = 'control'
  const name = document.createElement('span')
  const input = document.createElement('input')
  input.disabled = true
  const output = document.createElement('output')
  row.append(name, input, output)

  const c: Control = { input, name, output, active: false }
  controls.set(id, c)
  name.addEventListener('dblclick', () => {
    if (!c.param) return
    send('begin', id)
    send('set', { id, value: c.param.default })
    send('end', id)
  })
  name.title = 'Double-click to reset'

  if (SWITCHES.has(id)) {
    input.type = 'checkbox'
    input.className = 'switch'
    input.setAttribute('role', 'switch')
    input.addEventListener('change', () => {
      send('begin', id)
      send('set', { id, value: input.checked ? 1 : 0 })
      send('end', id)
    })
    return row
  }

  input.type = 'range'
  input.min = '0'
  input.max = '1'
  input.step = '0.001'

  // A pointer drag fires "input" many times and "change" once at the end. A key press fires both each time.
  input.addEventListener('input', () => {
    if (!c.active) {
      c.active = true
      send('begin', id)
    }
    send('set', { id, value: Number(input.value) })
    paintFill(input)
  })
  input.addEventListener('change', () => {
    if (!c.active) return
    c.active = false
    send('end', id)
  })
  return row
}

function paintFill(input: HTMLInputElement) {
  input.style.setProperty('--fill', `${Number(input.value) * 100}%`)
}

function section({ title, ids }: Section, className = '') {
  const el = document.createElement('section')
  el.className = className
  const heading = document.createElement('h2')
  heading.textContent = title
  el.append(heading, ...ids.map(control))
  return el
}

for (const column of COLUMNS) {
  const el = document.createElement('div')
  el.className = 'column'
  el.append(...column.map((s) => section(s)))
  controlsEl.append(el)
}
controlsEl.append(section(WIDE, 'wide'))

backend?.addEventListener('params', (payload) => {
  if (!Array.isArray(payload)) return
  for (const param of payload as Param[]) {
    const c = controls.get(param.id)
    if (!c) continue
    c.param = param
    c.name.textContent = param.name
    c.output.textContent = param.text
    c.input.disabled = false
    if (c.input.type === 'checkbox') {
      c.input.checked = param.value >= 0.5
      continue
    }
    c.input.setAttribute('aria-valuetext', param.text)
    // Stepped parameters, such as Root, move one step per key press.
    c.input.step = param.steps > 1 && param.steps < 1000 ? String(1 / (param.steps - 1)) : '0.001'
    // Don't move a slider under the pointer; the value it sent is already the newest.
    if (!c.active) c.input.value = String(param.value)
    paintFill(c.input)
  }
})

backend?.addEventListener('drones', (payload) => {
  const { notes, held } = payload as { notes: string[]; held: boolean }
  document.body.classList.toggle('held', held)
  dronesEl.replaceChildren(held ? 'Holding ' : 'Resting on ', ...notes.flatMap((n, i) => {
    const b = document.createElement('b')
    b.textContent = n
    return i === 0 ? [b] : [' · ', b]
  }))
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

type Settings = { keys: boolean; octave: number }
const DEFAULTS: Settings = { keys: true, octave: KEYS_LOW }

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
  }
}

let settings = readSettings(window.__JUCE__?.initialisationData?.settings?.[0])
// Computer keys held down, and the note each one started, so a key lifted after an octave change stops its note.
const typed = new Map<string, number>()

function sendTyped() {
  send('keys', [...new Set(typed.values())])
}

function showSettings() {
  keysEl.setAttribute('aria-pressed', String(settings.keys))
  octaveEl.textContent = noteWithOctave(settings.octave)
  hintEl.innerHTML = settings.keys
    ? 'Type <kbd>A</kbd>–<kbd>;</kbd> to play &nbsp;·&nbsp; <kbd>Z</kbd> <kbd>X</kbd> octave &nbsp;·&nbsp; Double-click a name to reset it'
    : 'Play from any MIDI device, or turn on Keys &nbsp;·&nbsp; Double-click a name to reset it'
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
  if (event.target instanceof HTMLSelectElement || !panelEl.hidden) return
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
openSettingsEl.toggleAttribute('hidden', window.__JUCE__?.initialisationData?.standalone?.[0] !== true)
openSettingsEl.addEventListener('click', () => setPanel(true))
closeSettingsEl.addEventListener('click', () => setPanel(false))
// Settings… in the macOS app menu (Cmd+,).
backend?.addEventListener('openSettings', () => setPanel(true))
window.addEventListener('keydown', (event) => {
  if (event.code === 'Escape' && !panelEl.hidden) setPanel(false)
})

showSettings()

send('ready', null)
