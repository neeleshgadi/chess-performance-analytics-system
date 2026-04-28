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
import type { PlayerStatistics } from '@chess-analytics/shared-types'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

interface MoveDistributionChartProps {
  statistics: PlayerStatistics[]
}

export function MoveDistributionChart({
  statistics,
}: MoveDistributionChartProps) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const textColor = isDark ? '#94a3b8' : '#475569'
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'
  if (statistics.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
        No statistics available
      </div>
    )
  }

  const labels = statistics.map(s => s.timeControl)

  const datasets = [
    {
      label: 'Brilliant (%)',
      data: statistics.map(s => +((s.brilliantRate ?? 0) * 100).toFixed(2)),
      backgroundColor: 'rgba(6, 182, 212, 0.8)', // Cyan
      borderColor: 'rgb(6, 182, 212)',
      borderWidth: 1,
    },
    {
      label: 'Great (%)',
      data: statistics.map(s => +((s.greatRate ?? 0) * 100).toFixed(2)),
      backgroundColor: 'rgba(59, 130, 246, 0.8)', // Blue
      borderColor: 'rgb(59, 130, 246)',
      borderWidth: 1,
    },
    {
      label: 'Miss (%)',
      data: statistics.map(s => +((s.missRate ?? 0) * 100).toFixed(2)),
      backgroundColor: 'rgba(219, 39, 119, 0.8)', // Pink
      borderColor: 'rgb(219, 39, 119)',
      borderWidth: 1,
    },
    {
      label: 'Blunders (%)',
      data: statistics.map(s => +(s.blunderRate * 100).toFixed(2)),
      backgroundColor: 'rgba(239, 68, 68, 0.8)',
      borderColor: 'rgb(239, 68, 68)',
      borderWidth: 1,
    },
    {
      label: 'Mistakes (%)',
      data: statistics.map(s => +(s.mistakeRate * 100).toFixed(2)),
      backgroundColor: 'rgba(249, 115, 22, 0.8)',
      borderColor: 'rgb(249, 115, 22)',
      borderWidth: 1,
    },
    {
      label: 'Inaccuracies (%)',
      data: statistics.map(s => +(s.inaccuracyRate * 100).toFixed(2)),
      backgroundColor: 'rgba(234, 179, 8, 0.8)',
      borderColor: 'rgb(234, 179, 8)',
      borderWidth: 1,
    },
  ]

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y}%`,
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Time Control',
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
        title: {
          display: true,
          text: 'Rate (%)',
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
    },
  }

  return (
    <div className="h-64">
      <Bar data={{ labels, datasets }} options={options} />
    </div>
  )
}
