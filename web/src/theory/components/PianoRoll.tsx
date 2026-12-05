import { useId } from 'preact/hooks'
import type { Roll } from '~/theory/content/lesson'
import { plain, rollLayout } from '~/theory/email/figures'
import { usePlayer } from '~/theory/lib/hooks'
import { isBlackKey, midiOf, mod, pitchName } from '~/theory/lib/theory'
import { PlayButton } from './ui'

const LABEL = 36
const ROW = 14
const GAP = 8
const NAMES = 26
const WIDTH = 600

/**
 * A lesson's piano roll on the site: the same rows as the email's (rollLayout), drawn in the site's colors.
 * Play runs the columns in time, with any drone held under them. Click a column to hear it alone.
 */
export function PianoRoll({ roll, captionHtml }: { roll: Roll; captionHtml: string }) {
  const player = usePlayer()
  const titleId = useId()
  const { columns, spans, total, unit, drone, marked, rows } = rollLayout(roll)
  const cell = Math.max(8, Math.min(44, Math.floor((WIDTH - LABEL) / total)))
  const starts = spans.map((_, i) => LABEL + spans.slice(0, i).reduce((a, b) => a + b, 0) * cell)
  const hasNames = roll.names?.some(Boolean)

  const ys: number[] = []
  let y = 0
  for (const r of rows) {
    ys.push(y)
    y += 'gap' in r ? GAP : ROW
  }
  const height = y + (hasNames ? NAMES : 4)
  const width = LABEL + total * cell
  const yOf = (midi: number) => ys[rows.findIndex((r) => 'midi' in r && r.midi === midi)] ?? 0

  const droneMidi = drone ? midiOf(drone) : null
  const sound = (i: number) => [...(columns[i] ?? []).map(midiOf), ...(droneMidi !== null ? [droneMidi] : [])]
  const steps = columns.map((_, i) => ({ notes: sound(i), beats: (spans[i] ?? 1) * unit }))

  return (
    <figure className="fig roll">
      <div className="figbar">
        <PlayButton playing={player.playing} onClick={() => (player.playing ? player.stop() : player.start(steps, { bpm: 72 }))} />
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} role="group" aria-labelledby={titleId} style={{ maxWidth: width * 1.15 }}>
        <title id={titleId}>{plain(roll.caption)}</title>
        {rows.map((r, i) =>
          'gap' in r ? (
            <rect key={i} className="gap" x={0} y={ys[i]} width={width} height={GAP} />
          ) : (
            <g key={i} className={`row ${isBlackKey(r.midi) ? 'black' : 'white'}${mod(r.midi, 12) === 0 ? ' c' : ''}`}>
              <rect className="lane" x={LABEL} y={ys[i]} width={total * cell} height={ROW} />
              <rect className="keycell" x={0} y={ys[i]} width={LABEL} height={ROW} />
              {r.label ? (
                <text className={`rowname${r.used ? ' used' : ''}`} x={LABEL - 4} y={(ys[i] ?? 0) + ROW / 2} textAnchor="end" dominantBaseline="central">
                  {r.label}
                </text>
              ) : null}
            </g>
          ),
        )}
        {starts.slice(1).map((x, i) => (
          <line key={i} className="divider" x1={x} x2={x} y1={0} y2={y} />
        ))}
        {droneMidi !== null && drone ? (
          <g className="note drone">
            <rect x={LABEL + 1} y={yOf(droneMidi) + 1.5} width={total * cell - 2} height={ROW - 3} rx={3} />
            <text x={LABEL + 5} y={yOf(droneMidi) + ROW / 2} dominantBaseline="central">
              {pitchName(drone)} drone
            </text>
          </g>
        ) : null}
        {columns.map((notes, i) => {
          const w = (spans[i] ?? 1) * cell
          const on = player.current === i
          return (
            <g
              key={i}
              className={`col${on ? ' on' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={roll.names?.[i] ? `Play ${plain(roll.names[i] ?? '')}` : `Play column ${i + 1}`}
              onClick={() => player.play(sound(i))}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  player.play(sound(i))
                }
              }}
            >
              <rect className="hit" x={starts[i]} y={0} width={w} height={y} />
              {notes.map((n) => {
                const m = midiOf(n)
                return (
                  <g key={m} className={`note ${marked.has(mod(m, 12)) ? 'cool' : 'lit'}`}>
                    <rect x={(starts[i] ?? 0) + 1} y={yOf(m) + 1.5} width={w - 2} height={ROW - 3} rx={3} />
                    {w >= 24 ? (
                      <text x={(starts[i] ?? 0) + 4} y={yOf(m) + ROW / 2} dominantBaseline="central">
                        {pitchName(n)}
                      </text>
                    ) : null}
                  </g>
                )
              })}
              {hasNames ? (
                <text className="colname" x={(starts[i] ?? 0) + w / 2} y={y + 17} textAnchor="middle">
                  {plain(roll.names?.[i] ?? '')}
                </text>
              ) : null}
            </g>
          )
        })}
      </svg>
      <figcaption dangerouslySetInnerHTML={{ __html: captionHtml }} />
    </figure>
  )
}
