import { DuckChart as DuckChartView } from '~/production/components/diagrams'
import { useSaved } from './store'

export default function DuckChart() {
  return <DuckChartView settings={useSaved().settings} />
}
