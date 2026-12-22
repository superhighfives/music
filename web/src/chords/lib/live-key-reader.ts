/*
 * Reads the key that the Live Key device sends (tools/max/live-key/live-key.js, which describes the messages).
 * It has no imports, so the device's test can load it in Node.
 */

const ROOT_CC = 20
const LOW_CC = 21
const HIGH_CC = 22

export type LiveKey = { readonly root: number; readonly intervals: number[] }

/**
 * Takes one MIDI message at a time and gives the key when a whole one has arrived, or null. Use one reader per
 * input, so two inputs can't mix. The channel is ignored, because Live's MIDI To setting picks it.
 */
export function createKeyReader() {
  let root: number | null = null
  let low: number | null = null
  return ([status = 0, cc, value = 0]: ArrayLike<number> & Iterable<number>): LiveKey | null => {
    if ((status & 0xf0) !== 0xb0) return null
    if (cc === ROOT_CC) {
      root = value < 12 ? value : null
      low = null
    } else if (cc === LOW_CC) {
      // Every scale has its root, so bit 0 is always set.
      low = root !== null && value < 64 && value & 1 ? value : null
    } else if (cc === HIGH_CC) {
      const key = root !== null && low !== null && value < 64 ? { root, mask: low | (value << 6) } : null
      root = low = null
      return key && { root: key.root, intervals: Array.from({ length: 12 }, (_, i) => i).filter((i) => key.mask & (1 << i)) }
    }
    return null
  }
}
