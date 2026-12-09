import { useId, useRef, useState } from 'preact/hooks'
import type { Grid } from '~/theory/content/lesson'
import { plain } from '~/theory/email/figures'
import { soundsFor } from '~/theory/lib/drums'
import { usePlayer } from '~/theory/lib/hooks'
import { PlayButton } from './ui'

const LABEL = 80
const ROW = 26
const COUNT = 20
const WIDTH = 600
/** About how many beats a loop runs before it stops by itself: long enough to mute and unmute rows. */
const BEATS = 64

/**
 * A lesson's step grid on the site, like a drum machine's: one row per sound, one cell per step, with every
 * other beat shaded. Play loops it on a small synthesized kit (lib/drums.ts), and a row's name mutes it, so
 * two rows can be heard against each other. A `still` grid, such as a song's sections, only draws.
 */
export function StepGrid({ grid, captionHtml }: { grid: Grid; captionHtml: string }) {
  const titleId = useId()
  const player = usePlayer()
  const per = grid.perBeat ?? 4
  const steps = Math.max(...grid.rows.map((r) => r.hits.length))
  const cell = Math.max(12, Math.min(34, Math.floor((WIDTH - LABEL) / steps)))
  const width = LABEL + steps * cell
  const height = COUNT + grid.rows.length * ROW
  const xOf = (i: number) => LABEL + i * cell
  const playable = !grid.still

  const [muted, setMuted] = useState(() => grid.rows.map((r) => !!r.muted))
  // The loop reads mutes as it schedules each hit, so a change is heard at once, mid-loop.
  const mutedNow = useRef(muted)
  mutedNow.current = muted
  const toggle = (row: number) => setMuted((m) => m.map((v, i) => (i === row ? !v : v)))

  const play = () => {
    if (player.playing) return player.stop()
    const sounds = soundsFor(grid.rows)
    player.loop(
      grid.rows.map((r, i) => ({ sound: sounds[i] ?? 'block', hits: r.hits, muted: () => !!mutedNow.current[i] })),
      { bpm: grid.bpm ?? 96, perBeat: per, passes: Math.max(2, Math.round(BEATS / (steps / per))) },
    )
  }

  return (
    <figure className={`fig stepgrid${playable ? ' playable' : ''}`}>
      {playable ? (
        <div className="figbar">
          <PlayButton playing={player.playing} onClick={play} />
          {grid.rows.length > 1 ? <span className="fighint">Tap a sound’s name to mute it.</span> : null}
        </div>
      ) : null}
      <svg viewBox={`0 0 ${width} ${height}`} role="group" aria-labelledby={titleId} style={{ maxWidth: width * 1.15 }}>
        <title id={titleId}>{plain(grid.caption)}</title>
        {Array.from({ length: steps }, (_, i) => (
          <text key={i} className={`count${i % per === 0 ? ' beat' : ''}`} x={xOf(i) + cell / 2} y={COUNT / 2} textAnchor="middle" dominantBaseline="central">
            {i % per === 0 ? i / per + 1 : '·'}
          </text>
        ))}
        {grid.rows.map((r, row) => {
          const y = COUNT + row * ROW
          const off = !!muted[row]
          const name = (
            <text className="sound" x={LABEL - 10} y={y + ROW / 2} textAnchor="end" dominantBaseline="central">
              {r.name}
            </text>
          )
          return (
            <g key={row} className={`track${off ? ' muted' : ''}`}>
              {playable ? (
                <g
                  className="mute"
                  role="switch"
                  tabIndex={0}
                  aria-checked={!off}
                  aria-label={r.name}
                  onClick={() => toggle(row)}
                  onKeyDown={(e) => {
                    if (e.key !== 'Enter' && e.key !== ' ') return
                    e.preventDefault()
                    toggle(row)
                  }}
                >
                  <rect className="mutehit" x={0} y={y + 2} width={LABEL - 4} height={ROW - 4} rx={6} />
                  {name}
                </g>
              ) : (
                name
              )}
              {Array.from({ length: steps }, (_, i) => {
                const hit = r.hits[i] ?? '.'
                return (
                  <g key={i}>
                    <rect className={`step${Math.floor(i / per) % 2 ? ' odd' : ''}`} x={xOf(i)} y={y} width={cell} height={ROW} />
                    {hit !== '.' ? <rect className={`hit${hit === 'o' ? ' soft' : ''}`} x={xOf(i) + 2} y={y + 2} width={cell - 4} height={ROW - 4} rx={3} /> : null}
                  </g>
                )
              })}
            </g>
          )
        })}
        {player.current !== null ? <rect className="playhead" x={xOf(player.current)} y={COUNT} width={cell} height={height - COUNT} /> : null}
      </svg>
      <figcaption dangerouslySetInnerHTML={{ __html: captionHtml }} />
    </figure>
  )
}
