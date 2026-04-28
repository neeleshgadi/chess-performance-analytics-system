import { cn } from '../lib/utils'
import type { AnalysisStatus } from '@chess-analytics/shared-types'

interface BadgeProps {
  status: AnalysisStatus
  className?: string
}

const statusConfig: Record<AnalysisStatus, { label: string; classes: string }> =
  {
    pending: { label: 'Pending', classes: 'bg-gray-100 text-gray-700' },
    in_progress: { label: 'In Progress', classes: 'bg-blue-100 text-blue-700' },
    completed: { label: 'Completed', classes: 'bg-green-100 text-green-700' },
    failed: { label: 'Failed', classes: 'bg-red-100 text-red-700' },
    cancelled: { label: 'Cancelled', classes: 'bg-yellow-100 text-yellow-700' },
  }

export function Badge({ status, className }: BadgeProps) {
  const config = statusConfig[status]
  return (
    <span className={cn('badge', config.classes, className)}>
      {config.label}
    </span>
  )
}
