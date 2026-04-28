import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { EmptyState } from '../EmptyState'

describe('EmptyState', () => {
  it('renders the title', () => {
    render(<EmptyState title="No data found" />)
    expect(screen.getByText('No data found')).toBeInTheDocument()
  })

  it('does not render description when not provided', () => {
    render(<EmptyState title="No data" />)
    expect(screen.queryByText(/description/i)).not.toBeInTheDocument()
  })

  it('renders optional description when provided', () => {
    render(
      <EmptyState title="No data" description="Try adjusting your filters" />
    )
    expect(screen.getByText('Try adjusting your filters')).toBeInTheDocument()
  })

  it('renders optional action when provided', () => {
    render(<EmptyState title="No data" action={<button>Retry</button>} />)
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument()
  })

  it('does not render action area when not provided', () => {
    render(<EmptyState title="No data" />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('applies additional className', () => {
    const { container } = render(
      <EmptyState title="No data" className="custom-class" />
    )
    expect(container.firstChild).toHaveClass('custom-class')
  })
})
