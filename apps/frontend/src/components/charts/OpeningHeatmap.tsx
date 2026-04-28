import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { useTheme } from '../../components/ThemeProvider'
import type { OpeningStatistics } from '@chess-analytics/shared-types'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

interface OpeningHeatmapProps {
  openings: OpeningStatistics[]
}

function winRateColor(winRate: number): string {
  // Interpolate from red (0%) to green (100%)
  const r = Math.round(239 - (239 - 34) * winRate)
  const g = Math.round(68 + (197 - 68) * winRate)
  const b = Math.round(68 + (94 - 68) * winRate)
  return `rgba(${r}, ${g}, ${b}, 0.8)`
}

export function OpeningHeatmap({ openings }: OpeningHeatmapProps) {
  const { theme } = useTheme()
  if (!openings) return null
  const isDark = theme === 'dark'
  const textColor = isDark ? '#94a3b8' : '#475569'
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'

  if (openings.length === 0) {
    return (
      <div className="flex items-center justify-center h-72 text-muted text-sm">
        No opening data available
      </div>
    )
  }

  const top10 = [...openings]
    .sort((a, b) => b.gamesPlayed - a.gamesPlayed)
    .slice(0, 10)

  const labels = top10.map(o =>
    o.name.length > 25 ? o.name.slice(0, 22) + '…' : o.name
  )

  const datasets = [
    {
      label: 'Win Rate (%)',
      data: top10.map(o => +(o.winRate * 100).toFixed(1)),
      backgroundColor: top10.map(o => winRateColor(o.winRate)),
      borderColor: top10.map(o => winRateColor(o.winRate).replace('0.8', '1')),
      borderWidth: 1,
      yAxisID: 'y',
    },
    {
      label: 'Avg Accuracy (%)',
      data: top10.map(o => +o.averageAccuracy.toFixed(1)),
      backgroundColor: 'rgba(99, 102, 241, 0.5)',
      borderColor: 'rgb(99, 102, 241)',
      borderWidth: 1,
      yAxisID: 'y',
    },
  ]

  const options: ChartOptions<'bar'> = {
    indexAxis: 'y',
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
          afterLabel: ctx => {
            const opening = top10[ctx.dataIndex]
            return `Games: ${opening.gamesPlayed} | ECO: ${opening.eco}`
          },
        },
      },
    },
    scales: {
      x: {
        min: 0,
        max: 100,
        title: {
          display: true,
          text: 'Percentage (%)',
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
      y: {
        ticks: {
          color: textColor,
          font: { size: 10, weight: 600, family: 'Inter' },
        },
        grid: {
          color: gridColor,
        }
      },
    },
  }

  return (
    <div className="h-72">
      <Bar data={{ labels, datasets }} options={options} />
    </div>
  )
}
