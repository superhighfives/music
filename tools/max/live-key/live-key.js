// Sends the key and scale set in Live as MIDI, so Padlight can light Move's pads in them.
// live-key.maxpat runs this in a [v8] object, and the built device in a [v8.codebox].
// Inlet: a bang from [live.thisdevice], once the Live API is ready.
// Outlet 0: raw MIDI bytes, for [midiout]. Outlet 1: the key, for a [comment]. Outlet 2: the status, for a [comment].

inlets = 1
outlets = 3

const NOTE_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B']

/*
 * One key is three control changes, in this order. tools/apps/padlight/Sources/PadlightCore/LiveKey.swift reads them:
 *   CC 20: the root, 0 (C) to 11 (B).
 *   CC 21: which of intervals 0–5 are in the scale, as bits 0–5.
 *   CC 22: the same for intervals 6–11. It ends the message.
 * The scale goes as intervals, not a name, so it doesn't depend on Live's list of names.
 */
const ROOT_CC = 20
const LOW_CC = 21
const HIGH_CC = 22

/** The key's MIDI bytes. On channel 1, because Live puts a track's MIDI on the channel its output is set to. */
function keyBytes(root, intervals) {
  const mask = intervals.reduce((bits, i) => bits | (1 << i % 12), 0)
  return [0xb0, ROOT_CC, root, 0xb0, LOW_CC, mask & 63, 0xb0, HIGH_CC, mask >> 6]
}

/** Repeated, so an app opened later gets the key without waiting for a change. */
const REPEAT_MS = 2000
/** Live reports the root and the scale one at a time. This waits for both, so a mix of old and new is never sent. */
const SETTLE_MS = 30

const PROPERTIES = ['root_note', 'scale_intervals', 'scale_name', 'scale_mode']
let song = null
let observers = []
let settle = null
let repeat = null

function send() {
  if (!song) return
  if (Number(song.get('scale_mode')) !== 1) {
    outlet(1, 'set')
    outlet(2, 'set', "Turn on Scale in Live's control bar")
    return
  }
  const root = Number(song.get('root_note'))
  const intervals = Array.from(song.get('scale_intervals')).map(Number)
  for (const byte of keyBytes(root, intervals)) outlet(0, byte)
  outlet(1, 'set', `${NOTE_NAMES[root]} ${Array.from(song.get('scale_name')).join(' ')}`)
  outlet(2, 'set', 'Sending to MIDI To')
}

function bang() {
  stop()
  song = new LiveAPI('live_set')
  settle = new Task(send)
  observers = PROPERTIES.map((property) => {
    const observer = new LiveAPI(() => settle && settle.schedule(SETTLE_MS), 'live_set')
    observer.property = property
    return observer
  })
  repeat = new Task(send)
  repeat.interval = REPEAT_MS
  repeat.repeat()
}

function stop() {
  for (const observer of observers) observer.property = ''
  observers = []
  if (settle) settle.cancel()
  if (repeat) repeat.cancel()
  settle = repeat = song = null
}

function notifydeleted() {
  stop()
}

// Lets test.mjs load this file in Node. Max does not define `module`.
if (typeof module !== 'undefined') module.exports = { keyBytes }
