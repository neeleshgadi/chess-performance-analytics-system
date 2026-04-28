import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { AccuracyTrendChart } from '../AccuracyTrendChart'
import type { PerformanceTrend } from '@chess-analytics/shared-types'

vi.mock('react-chartjs-2', () => ({
  Line: ({ data }: { data: unknown }) => (
    <div data-testid="line-chart" data-chart={JSON.stringify(data)} />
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

const sampleTrends: PerformanceTrend[] = [
  { date: '2024-01-01', accuracyScore: 75, centipawnLoss: 30, gamesPlayed: 5 },
  { date: '2024-01-08', accuracyScore: 80, centipawnLoss: 25, gamesPlayed: 7 },
  { date: '2024-01-15', accuracyScore: 82, centipawnLoss: 22, gamesPlayed: 6 },
]

describe('AccuracyTrendChart', () => {
  it('shows "No trend data available" when trends array is empty', () => {
    render(<AccuracyTrendChart trends={[]} />)
    expect(screen.getByText('No trend data available')).toBeInTheDocument()
  })

  it('does not render chart when trends is empty', () => {
    render(<AccuracyTrendChart trends={[]} />)
    expect(screen.queryByTestId('line-chart')).not.toBeInTheDocument()
  })

  it('renders the chart container when trends are provided', () => {
    render(<AccuracyTrendChart trends={sampleTrends} />)
    expect(screen.getByTestId('line-chart')).toBeInTheDocument()
  })

  it('passes correct labels (dates) to the chart', () => {
    render(<AccuracyTrendChart trends={sampleTrends} />)
    const chart = screen.getByTestId('line-chart')
    const chartData = JSON.parse(chart.getAttribute('data-chart')!)
    expect(chartData.labels).toEqual(['2024-01-01', '2024-01-08', '2024-01-15'])
  })

  it('passes correct accuracy data to the chart', () => {
    render(<AccuracyTrendChart trends={sampleTrends} />)
    const chart = screen.getByTestId('line-chart')
    const chartData = JSON.parse(chart.getAttribute('data-chart')!)
    const accuracyDataset = chartData.datasets.find(
      (d: { label: string }) => d.label === 'Accuracy (%)'
    )
    expect(accuracyDataset).toBeDefined()
    expect(accuracyDataset.data).toEqual([75, 80, 82])
  })
})
