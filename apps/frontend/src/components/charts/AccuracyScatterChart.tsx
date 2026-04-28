import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  type ChartOptions,
} from 'chart.js'
import { Scatter } from 'react-chartjs-2'
import { useTheme } from '../../components/ThemeProvider'
import type { PerformanceTrend } from '@chess-analytics/shared-types'

ChartJS.register(LinearScale, PointElement, Tooltip, Legend)

interface AccuracyScatterChartProps {
  trends: PerformanceTrend[]
}

export function AccuracyScatterChart({ trends }: AccuracyScatterChartProps) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const textColor = isDark ? '#94a3b8' : '#475569'
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'

  if (trends.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted text-sm">
        No data available
      </div>
    )
  }

  // Group points by color bucket so legend is meaningful
  const green = trends.filter(t => t.accuracyScore >= 80)
  const yellow = trends.filter(
    t => t.accuracyScore >= 60 && t.accuracyScore < 80
  )
  const red = trends.filter(t => t.accuracyScore < 60)

  const makePoints = (subset: PerformanceTrend[]) =>
    subset.map(t => ({ x: t.gamesPlayed, y: t.accuracyScore, date: t.date }))

  const datasets = [
    {
      label: 'High (≥80%)',
      data: makePoints(green),
      backgroundColor: 'rgba(34, 197, 94, 0.8)',
      pointRadius: 6,
      pointHoverRadius: 8,
    },
    {
      label: 'Medium (60–79%)',
      data: makePoints(yellow),
      backgroundColor: 'rgba(234, 179, 8, 0.8)',
      pointRadius: 6,
      pointHoverRadius: 8,
    },
    {
      label: 'Low (<60%)',
      data: makePoints(red),
      backgroundColor: 'rgba(239, 68, 68, 0.8)',
      pointRadius: 6,
      pointHoverRadius: 8,
    },
  ]

  const options: ChartOptions<'scatter'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: textColor,
          font: { family: 'Inter', weight: 600, size: 10 }
        }
      },
      tooltip: {
        callbacks: {
          label: ctx => {
            const raw = ctx.raw as { x: number; y: number; date: string }
            return [
              `Date: ${raw.date}`,
              `Accuracy: ${raw.y.toFixed(1)}%`,
              `Games played: ${raw.x}`,
            ]
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Games Played',
          color: textColor,
          font: { family: 'Inter', weight: 800, size: 10 }
        },
        ticks: {
          color: textColor,
          font: { family: 'Inter', weight: 600, size: 10 }
        },
        grid: {
          color: gridColor,
        },
        min: 0,
      },
      y: {
        title: {
          display: true,
          text: 'Accuracy (%)',
          color: textColor,
          font: { family: 'Inter', weight: 800, size: 10 }
        },
        ticks: {
          color: textColor,
          font: { family: 'Inter', weight: 600, size: 10 }
        },
        grid: {
          color: gridColor,
        },
        min: 0,
        max: 100,
      },
    },
  }

  return (
    <div className="h-64">
      <Scatter data={{ datasets }} options={options} />
    </div>
  )
}
