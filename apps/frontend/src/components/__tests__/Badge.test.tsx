import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Badge } from '../Badge'
import type { AnalysisStatus } from '@chess-analytics/shared-types'

const statuses: {
  status: AnalysisStatus
  label: string
  colorClass: string
}[] = [
  { status: 'pending', label: 'Pending', colorClass: 'bg-gray-100' },
  { status: 'in_progress', label: 'In Progress', colorClass: 'bg-blue-100' },
  { status: 'completed', label: 'Completed', colorClass: 'bg-green-100' },
  { status: 'failed', label: 'Failed', colorClass: 'bg-red-100' },
  { status: 'cancelled', label: 'Cancelled', colorClass: 'bg-yellow-100' },
]

describe('Badge', () => {
  it.each(statuses)(
    'renders correct label for status "$status"',
    ({ status, label }) => {
      render(<Badge status={status} />)
      expect(screen.getByText(label)).toBeInTheDocument()
    }
  )

  it.each(statuses)(
    'applies correct CSS class for status "$status"',
    ({ status, colorClass }) => {
      render(<Badge status={status} />)
      const badge = screen.getByText(
        statuses.find(s => s.status === status)!.label
      )
      expect(badge.className).toContain(colorClass)
    }
  )

  it('applies additional className when provided', () => {
    render(<Badge status="pending" className="custom-class" />)
    const badge = screen.getByText('Pending')
    expect(badge.className).toContain('custom-class')
  })
})
