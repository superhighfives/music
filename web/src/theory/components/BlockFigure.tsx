import type { Block } from '~/theory/content/lesson'
import { inline, keysRange, pitchClass, plain } from '~/theory/email/figures'
import { midiOf, mod, parseNote, pitchName } from '~/theory/lib/theory'
import { Keyboard, type Mark } from './Keyboard'
import { PianoRoll } from './PianoRoll'
import { StepGrid } from './StepGrid'

/** A lesson or essay figure on the site, drawn natively: the same data the email draws as tables. */
export function BlockFigure({ block }: { block: Block }) {
  // Links in captions stay on the site.
  if ('roll' in block) return <PianoRoll roll={block.roll} captionHtml={inline(block.roll.caption, '')} />
  if ('grid' in block) return <StepGrid grid={block.grid} captionHtml={inline(block.grid.caption, '')} />
  if (!('keys' in block)) return null
  const k = block.keys
  const notes = k.notes.map(parseNote)
  const marked = new Set((k.mark ?? []).map(pitchClass))
  const marks: Record<number, Mark> = {}
  notes.forEach((n, i) => {
    const m = midiOf(n)
    marks[m] = { tone: marked.has(mod(m, 12)) ? 'cool' : 'lit', label: k.labels?.[i] ?? pitchName(n) }
  })
  const { from, to } = keysRange(notes.map(midiOf))
  return (
    <Keyboard
      from={from}
      to={to}
      marks={marks}
      label={plain(k.caption)}
      caption={<span dangerouslySetInnerHTML={{ __html: inline(k.caption, '') }} />}
    />
  )
}
