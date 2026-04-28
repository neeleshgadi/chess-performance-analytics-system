import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  type ChartOptions,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import type { PerformanceTrend } from '@chess-analytics/shared-types'

import { useTheme } from '../../components/ThemeProvider'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface AccuracyTrendChartProps {
  trends: PerformanceTrend[]
  showCentipawnLoss?: boolean
}

export function AccuracyTrendChart({
  trends,
  showCentipawnLoss = false,
}: AccuracyTrendChartProps) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const textColor = isDark ? '#94a3b8' : '#475569'
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'
  if (trends.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
        No trend data available
      </div>
    )
  }

  const labels = trends.map(t => t.date)

  const datasets = [
    {
      label: 'Accuracy (%)',
      data: trends.map(t => t.accuracyScore),
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4,
      fill: true,
      yAxisID: 'y',
      pointRadius: 4,
      pointHoverRadius: 6,
    },
    ...(showCentipawnLoss
      ? [
          {
            label: 'Centipawn Loss',
            data: trends.map(t => t.centipawnLoss),
            borderColor: 'rgb(239, 68, 68)',
            backgroundColor: 'rgba(239, 68, 68, 0.05)',
            tension: 0.4,
            fill: false,
            yAxisID: 'y1',
            pointRadius: 3,
            pointHoverRadius: 5,
          },
        ]
      : []),
  ]

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          afterBody: items => {
            const idx = items[0]?.dataIndex
            if (idx == null) return []
            const games = trends[idx]?.gamesPlayed
            return games != null ? [`Games played: ${games}`] : []
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          maxTicksLimit: 8,
          maxRotation: 45,
          color: textColor,
          font: { family: 'Inter', weight: 600, size: 10 }
        },
        grid: {
          color: gridColor,
        }
      },
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        min: 0,
        max: 100,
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
        }
      },
      ...(showCentipawnLoss
        ? {
            y1: {
              type: 'linear' as const,
              display: true,
              position: 'right' as const,
              title: {
                display: true,
                text: 'Centipawn Loss',
              },
              grid: {
                drawOnChartArea: false,
              },
            },
          }
        : {}),
    },
  }

  return (
    <div className="h-64">
      <Line data={{ labels, datasets }} options={options} />
    </div>
  )
}
