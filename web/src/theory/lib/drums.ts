/*
 * A small drum kit made with Web Audio: every sound is built from an oscillator or noise, so there's
 * nothing to download. It plays the step grids, and shares the piano's audio context.
 */

export const SOUNDS = ['kick', 'snare', 'clap', 'hat', 'open-hat', 'ride', 'crash', 'shaker', 'bass', 'tick', 'block', 'block-low'] as const
export type Sound = (typeof SOUNDS)[number]

const BY_NAME: [RegExp, Sound][] = [
  [/kick/i, 'kick'],
  [/snare|backbeat/i, 'snare'],
  [/clap/i, 'clap'],
  [/open hat/i, 'open-hat'],
  [/hi-?hat|hats?\b/i, 'hat'],
  [/ride/i, 'ride'],
  [/crash|cymbal/i, 'crash'],
  [/shaker/i, 'shaker'],
  [/bass/i, 'bass'],
  [/^(beats?|count|click|foot|pulse|bar|half bar|1 2 3 4)$/i, 'tick'],
]

/**
 * The sound for each row of a grid: the row's own `sound`, or one guessed from its name ("Kick",
 * "Open hat", "Beat"). Rows with other names, such as "Tresillo" or "Vocal", get a wood block, high
 * and low in turn, so two of them can be told apart.
 */
export function soundsFor(rows: { name: string; sound?: Sound | undefined }[]): Sound[] {
  let blocks = 0
  return rows.map((r) => r.sound ?? BY_NAME.find(([re]) => re.test(r.name))?.[1] ?? (blocks++ % 2 === 0 ? 'block' : 'block-low'))
}

const noises = new WeakMap<BaseAudioContext, AudioBuffer>()

/** One second of white noise, made once per context. */
function noise(ac: BaseAudioContext) {
  let buffer = noises.get(ac)
  if (!buffer) {
    buffer = ac.createBuffer(1, ac.sampleRate, ac.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    noises.set(ac, buffer)
  }
  return buffer
}

/** A gain that jumps to `level` at `at` and dies away over about `decay` seconds. */
function envelope(ac: BaseAudioContext, at: number, level: number, decay: number) {
  const g = ac.createGain()
  g.gain.setValueAtTime(0, at)
  g.gain.linearRampToValueAtTime(level, at + 0.002)
  g.gain.exponentialRampToValueAtTime(0.0001, at + decay)
  return g
}

/** Filtered noise through an envelope. */
function burst(ac: BaseAudioContext, out: AudioNode, at: number, o: { type: BiquadFilterType; freq: number; q?: number; level: number; decay: number }) {
  const src = ac.createBufferSource()
  src.buffer = noise(ac)
  const filter = ac.createBiquadFilter()
  filter.type = o.type
  filter.frequency.value = o.freq
  if (o.q) filter.Q.value = o.q
  const env = envelope(ac, at, o.level, o.decay)
  src.connect(filter).connect(env).connect(out)
  src.start(at)
  src.stop(at + o.decay + 0.05)
  src.onended = () => env.disconnect()
}

/** An oscillator through an envelope, its pitch gliding from `from` to `to` Hz. */
function tone(ac: BaseAudioContext, out: AudioNode, at: number, o: { type: OscillatorType; from: number; to?: number; glide?: number; level: number; decay: number }) {
  const osc = ac.createOscillator()
  osc.type = o.type
  osc.frequency.setValueAtTime(o.from, at)
  if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, at + (o.glide ?? o.decay))
  const env = envelope(ac, at, o.level, o.decay)
  osc.connect(env).connect(out)
  osc.start(at)
  osc.stop(at + o.decay + 0.05)
  osc.onended = () => env.disconnect()
}

/** Plays one hit at `at` on the audio clock. `velocity` is 0 to 1: grids use 1 for "x" and less for "o". */
export function hit(ac: BaseAudioContext, out: AudioNode, sound: Sound, at: number, velocity = 1) {
  const v = velocity
  switch (sound) {
    case 'kick':
      tone(ac, out, at, { type: 'sine', from: 150, to: 45, glide: 0.12, level: 0.9 * v, decay: 0.45 })
      tone(ac, out, at, { type: 'triangle', from: 600, to: 100, glide: 0.02, level: 0.25 * v, decay: 0.03 })
      return
    case 'snare':
      tone(ac, out, at, { type: 'triangle', from: 220, to: 160, level: 0.35 * v, decay: 0.12 })
      burst(ac, out, at, { type: 'highpass', freq: 1200, level: 0.5 * v, decay: 0.2 })
      return
    case 'clap':
      // A clap is a few hands a few milliseconds apart, then the room.
      for (const [d, l] of [[0, 1.1], [0.011, 1], [0.022, 0.9]] as const) burst(ac, out, at + d, { type: 'bandpass', freq: 1400, q: 1.2, level: l * v, decay: 0.02 })
      burst(ac, out, at + 0.03, { type: 'bandpass', freq: 1300, q: 0.9, level: 1 * v, decay: 0.2 })
      return
    case 'hat':
      burst(ac, out, at, { type: 'highpass', freq: 7500, level: 0.3 * v, decay: 0.05 })
      return
    case 'open-hat':
      burst(ac, out, at, { type: 'highpass', freq: 7000, level: 0.28 * v, decay: 0.32 })
      return
    case 'ride':
      burst(ac, out, at, { type: 'bandpass', freq: 6000, q: 0.8, level: 0.25 * v, decay: 0.4 })
      tone(ac, out, at, { type: 'square', from: 3200, level: 0.03 * v, decay: 0.3 })
      return
    case 'crash':
      burst(ac, out, at, { type: 'highpass', freq: 4500, level: 0.3 * v, decay: 1.3 })
      return
    case 'shaker':
      burst(ac, out, at, { type: 'bandpass', freq: 5500, q: 1.5, level: 0.22 * v, decay: 0.06 })
      return
    case 'bass':
      tone(ac, out, at, { type: 'triangle', from: 65.4, level: 0.7 * v, decay: 0.3 })
      tone(ac, out, at, { type: 'sine', from: 130.8, level: 0.2 * v, decay: 0.2 })
      return
    case 'tick':
      tone(ac, out, at, { type: 'sine', from: 1500, level: 0.25 * v, decay: 0.03 })
      return
    case 'block':
      tone(ac, out, at, { type: 'sine', from: 900, level: 0.45 * v, decay: 0.08 })
      burst(ac, out, at, { type: 'bandpass', freq: 2500, q: 3, level: 0.15 * v, decay: 0.012 })
      return
    case 'block-low':
      tone(ac, out, at, { type: 'sine', from: 560, level: 0.5 * v, decay: 0.1 })
      burst(ac, out, at, { type: 'bandpass', freq: 1800, q: 3, level: 0.15 * v, decay: 0.012 })
      return
  }
}
