import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { ErrorMessage } from '../ErrorMessage'

describe('ErrorMessage', () => {
  it('renders the message', () => {
    render(<ErrorMessage message="Something failed" />)
    expect(screen.getByText('Something failed')).toBeInTheDocument()
  })

  it('renders default title when no title provided', () => {
    render(<ErrorMessage message="oops" />)
    expect(screen.getByText('Something went wrong')).toBeInTheDocument()
  })

  it('renders custom title when provided', () => {
    render(<ErrorMessage title="Custom Error" message="details here" />)
    expect(screen.getByText('Custom Error')).toBeInTheDocument()
  })

  it('has role="alert"', () => {
    render(<ErrorMessage message="error" />)
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('applies additional className', () => {
    render(<ErrorMessage message="error" className="mt-4" />)
    expect(screen.getByRole('alert').className).toContain('mt-4')
  })
})
