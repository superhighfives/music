import { useId } from 'preact/hooks'
import type { Grid } from '~/theory/content/lesson'
import { plain } from '~/theory/email/figures'

const LABEL = 80
const ROW = 26
const COUNT = 20
const WIDTH = 600

/**
 * A lesson's step grid on the site, like a drum machine's: one row per sound, one cell per step, with every
 * other beat shaded. It doesn't play: the book's sounds are a piano, and drums on a piano would mislead.
 */
export function StepGrid({ grid, captionHtml }: { grid: Grid; captionHtml: string }) {
  const titleId = useId()
  const per = grid.perBeat ?? 4
  const steps = Math.max(...grid.rows.map((r) => r.hits.length))
  const cell = Math.max(12, Math.min(34, Math.floor((WIDTH - LABEL) / steps)))
  const width = LABEL + steps * cell
  const height = COUNT + grid.rows.length * ROW
  const xOf = (i: number) => LABEL + i * cell

  return (
    <figure className="fig stepgrid">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby={titleId} style={{ maxWidth: width * 1.15 }}>
        <title id={titleId}>{plain(grid.caption)}</title>
        {Array.from({ length: steps }, (_, i) => (
          <text key={i} className={`count${i % per === 0 ? ' beat' : ''}`} x={xOf(i) + cell / 2} y={COUNT / 2} textAnchor="middle" dominantBaseline="central">
            {i % per === 0 ? i / per + 1 : '·'}
          </text>
        ))}
        {grid.rows.map((r, row) => {
          const y = COUNT + row * ROW
          return (
            <g key={row}>
              <text className="sound" x={LABEL - 10} y={y + ROW / 2} textAnchor="end" dominantBaseline="central">
                {r.name}
              </text>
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
      </svg>
      <figcaption dangerouslySetInnerHTML={{ __html: captionHtml }} />
    </figure>
  )
}
