import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { LoadingSpinner } from '../LoadingSpinner'

describe('LoadingSpinner', () => {
  it('has role="status"', () => {
    render(<LoadingSpinner />)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('has aria-label="Loading"', () => {
    render(<LoadingSpinner />)
    expect(screen.getByLabelText('Loading')).toBeInTheDocument()
  })

  it('applies sm size classes', () => {
    render(<LoadingSpinner size="sm" />)
    const el = screen.getByRole('status')
    expect(el.className).toContain('h-4')
    expect(el.className).toContain('w-4')
  })

  it('applies md size classes by default', () => {
    render(<LoadingSpinner />)
    const el = screen.getByRole('status')
    expect(el.className).toContain('h-8')
    expect(el.className).toContain('w-8')
  })

  it('applies lg size classes', () => {
    render(<LoadingSpinner size="lg" />)
    const el = screen.getByRole('status')
    expect(el.className).toContain('h-12')
    expect(el.className).toContain('w-12')
  })

  it('applies additional className', () => {
    render(<LoadingSpinner className="extra-class" />)
    expect(screen.getByRole('status').className).toContain('extra-class')
  })
})
