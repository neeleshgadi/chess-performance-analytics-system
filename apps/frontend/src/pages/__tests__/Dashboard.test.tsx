import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { Dashboard } from '../Dashboard'

// Mock hooks
vi.mock('../../hooks/useAnalyzeUser', () => ({
  useAnalyzeUser: vi.fn(),
}))
vi.mock('../../hooks/useUserStatus', () => ({
  useUserStatus: vi.fn(),
}))
vi.mock('../../hooks/useStatsSummary', () => ({
  useStatsSummary: vi.fn(),
}))
vi.mock('@tanstack/react-query', async importOriginal => {
  const actual = await importOriginal<typeof import('@tanstack/react-query')>()
  return { ...actual, useQueryClient: () => ({ invalidateQueries: vi.fn() }) }
})

import { useAnalyzeUser } from '../../hooks/useAnalyzeUser'
import { useUserStatus } from '../../hooks/useUserStatus'
import { useStatsSummary } from '../../hooks/useStatsSummary'

const mockUseAnalyzeUser = vi.mocked(useAnalyzeUser)
const mockUseUserStatus = vi.mocked(useUserStatus)
const mockUseStatsSummary = vi.mocked(useStatsSummary)

function makeQueryClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false } } })
}

function renderDashboard() {
  return render(
    <QueryClientProvider client={makeQueryClient()}>
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    </QueryClientProvider>
  )
}

describe('Dashboard', () => {
  beforeEach(() => {
    localStorage.clear()
    mockUseAnalyzeUser.mockReturnValue({
      mutateAsync: vi.fn(),
      isPending: false,
      error: null,
    } as any)
    mockUseUserStatus.mockReturnValue({
      data: undefined,
      isLoading: false,
    } as any)
    mockUseStatsSummary.mockReturnValue({
      data: undefined,
      isLoading: false,
    } as any)
  })

  it('renders the username input', () => {
    renderDashboard()
    expect(screen.getByLabelText('Chess.com username')).toBeInTheDocument()
  })

  it('renders the submit button', () => {
    renderDashboard()
    expect(
      screen.getByRole('button', { name: /analyze games/i })
    ).toBeInTheDocument()
  })

  it('shows validation error when submitting empty form', async () => {
    const user = userEvent.setup()
    renderDashboard()
    await user.click(screen.getByRole('button', { name: /analyze games/i }))
    expect(await screen.findByText('Username is required')).toBeInTheDocument()
  })

  it('shows validation error for username shorter than 3 chars', async () => {
    const user = userEvent.setup()
    renderDashboard()
    await user.type(screen.getByLabelText('Chess.com username'), 'ab')
    await user.click(screen.getByRole('button', { name: /analyze games/i }))
    expect(
      await screen.findByText('Username must be at least 3 characters')
    ).toBeInTheDocument()
  })

  it('shows validation error for invalid characters', async () => {
    const user = userEvent.setup()
    renderDashboard()
    await user.type(screen.getByLabelText('Chess.com username'), 'bad user!')
    await user.click(screen.getByRole('button', { name: /analyze games/i }))
    expect(
      await screen.findByText(
        /may only contain letters, numbers, underscores, and hyphens/i
      )
    ).toBeInTheDocument()
  })

  it('calls mutateAsync on valid submit', async () => {
    const mutateAsync = vi
      .fn()
      .mockResolvedValue({ userId: '1', username: 'validuser' })
    mockUseAnalyzeUser.mockReturnValue({
      mutateAsync,
      isPending: false,
      error: null,
    } as any)
    const user = userEvent.setup()
    renderDashboard()
    await user.type(screen.getByLabelText('Chess.com username'), 'validuser')
    await user.click(screen.getByRole('button', { name: /analyze games/i }))
    await waitFor(() =>
      expect(mutateAsync).toHaveBeenCalledWith({ username: 'validuser' })
    )
  })

  it('shows loading state while mutation is pending', () => {
    mockUseAnalyzeUser.mockReturnValue({
      mutateAsync: vi.fn(),
      isPending: true,
      error: null,
    } as any)
    renderDashboard()
    expect(screen.getByText(/submitting/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /submitting/i })).toBeDisabled()
  })

  it('shows API error message when mutation fails', () => {
    mockUseAnalyzeUser.mockReturnValue({
      mutateAsync: vi.fn(),
      isPending: false,
      error: new Error('User not found'),
    } as any)
    renderDashboard()
    expect(screen.getByText('User not found')).toBeInTheDocument()
  })
})
