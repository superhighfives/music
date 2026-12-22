// Tells the Padlight app the key and scale set in Live, so it can light Move's pads in them.
// padlight.maxpat runs this in a [v8] object, and the built device in a [v8.codebox].
// Inlet: a bang from [live.thisdevice], once the Live API is ready.
// Outlet 0: the key, for [udpsend]. Outlet 1: the key's name, for a [comment]. Outlet 2: the status, for a [comment].

inlets = 1
outlets = 3

const NOTE_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B']

/**
 * The key as [udpsend] sends it, in OSC: the root, 0 (C) to 11 (B), then the scale, with bit n set when the
 * interval n is in it. The scale goes as intervals, not a name, so it doesn't depend on Live's list of names.
 * tools/apps/padlight/Sources/PadlightCore/LiveKey.swift reads it.
 */
function keyMessage(root, intervals) {
  return ['/padlight/key', root, intervals.reduce((bits, i) => bits | (1 << i % 12), 0)]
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
  outlet(0, ...keyMessage(root, Array.from(song.get('scale_intervals')).map(Number)))
  outlet(1, 'set', `${NOTE_NAMES[root]} ${Array.from(song.get('scale_name')).join(' ')}`)
  outlet(2, 'set', 'Sending to the Padlight app')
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
if (typeof module !== 'undefined') module.exports = { keyMessage }
