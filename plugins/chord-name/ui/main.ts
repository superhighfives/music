// The plugin's UI. The plugin sends the held MIDI notes as a "held" event, and this names them with the
// same code as the Chords page.
import { NOTE_NAMES, nameHeld } from '../../../web/src/chords/lib/music.ts'

type Juce = { backend: { addEventListener: (id: string, fn: (payload: unknown) => void) => unknown } }
declare global {
  interface Window {
    __JUCE__?: Juce
  }
}

const notesEl = document.getElementById('notes')
const nameEl = document.getElementById('name')
if (!notesEl || !nameEl) throw new Error('index.html needs #notes and #name')

function show(held: number[]) {
  const notes = [...held].sort((a, b) => a - b)
  notesEl.classList.toggle('empty', notes.length === 0)
  notesEl.textContent = notes.length ? [...new Set(notes.map((m) => NOTE_NAMES[m % 12]))].join(' · ') : 'Play some notes'
  nameEl.textContent = nameHeld(notes)
}

window.__JUCE__?.backend.addEventListener('held', (payload) => {
  if (Array.isArray(payload)) show(payload.filter((n): n is number => typeof n === 'number'))
})
