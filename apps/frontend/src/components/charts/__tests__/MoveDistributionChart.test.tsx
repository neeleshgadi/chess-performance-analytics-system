import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { MoveDistributionChart } from '../MoveDistributionChart'
import type { PlayerStatistics } from '@chess-analytics/shared-types'

vi.mock('react-chartjs-2', () => ({
  Bar: ({ data }: { data: unknown }) => (
    <div data-testid="bar-chart" data-chart={JSON.stringify(data)} />
  ),
}))

vi.mock('chart.js', () => ({
  Chart: { register: vi.fn() },
  CategoryScale: {},
  LinearScale: {},
  PointElement: {},
  LineElement: {},
  BarElement: {},
  Title: {},
  Tooltip: {},
  Legend: {},
  Filler: {},
}))

const sampleStats: PlayerStatistics[] = [
  {
    timeControl: 'blitz',
    blunderRate: 0.05,
    mistakeRate: 0.08,
    inaccuracyRate: 0.12,
    totalGames: 50,
    averageAccuracy: 78,
    winRate: 0.55,
  } as PlayerStatistics,
  {
    timeControl: 'rapid',
    blunderRate: 0.03,
    mistakeRate: 0.06,
    inaccuracyRate: 0.1,
    totalGames: 30,
    averageAccuracy: 82,
    winRate: 0.6,
  } as PlayerStatistics,
]

describe('MoveDistributionChart', () => {
  it('shows "No statistics available" when statistics array is empty', () => {
    render(<MoveDistributionChart statistics={[]} />)
    expect(screen.getByText('No statistics available')).toBeInTheDocument()
  })

  it('does not render chart when statistics is empty', () => {
    render(<MoveDistributionChart statistics={[]} />)
    expect(screen.queryByTestId('bar-chart')).not.toBeInTheDocument()
  })

  it('renders the chart container when statistics are provided', () => {
    render(<MoveDistributionChart statistics={sampleStats} />)
    expect(screen.getByTestId('bar-chart')).toBeInTheDocument()
  })

  it('passes correct labels to the chart', () => {
    render(<MoveDistributionChart statistics={sampleStats} />)
    const chart = screen.getByTestId('bar-chart')
    const chartData = JSON.parse(chart.getAttribute('data-chart')!)
    expect(chartData.labels).toEqual(['blitz', 'rapid'])
  })
})
