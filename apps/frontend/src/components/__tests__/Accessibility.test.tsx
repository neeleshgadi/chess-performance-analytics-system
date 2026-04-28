import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ErrorMessage } from '../ErrorMessage'
import { LoadingSpinner } from '../LoadingSpinner'
import { Layout } from '../Layout'
import { GameList } from '../GameList'
import { Dashboard } from '../../pages/Dashboard'

// Mock hooks for Dashboard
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

// Mock hooks for GameList
vi.mock('../../hooks/useUserGames', () => ({
  useUserGames: vi.fn(),
}))

import { useAnalyzeUser } from '../../hooks/useAnalyzeUser'
import { useUserStatus } from '../../hooks/useUserStatus'
import { useStatsSummary } from '../../hooks/useStatsSummary'
import { useUserGames } from '../../hooks/useUserGames'

const mockUseAnalyzeUser = vi.mocked(useAnalyzeUser)
const mockUseUserStatus = vi.mocked(useUserStatus)
const mockUseStatsSummary = vi.mocked(useStatsSummary)
const mockUseUserGames = vi.mocked(useUserGames)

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

function renderGameList() {
  return render(
    <QueryClientProvider client={makeQueryClient()}>
      <MemoryRouter>
        <GameList userId="user-1" />
      </MemoryRouter>
    </QueryClientProvider>
  )
}

describe('Accessibility', () => {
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
    mockUseUserGames.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: false,
    } as any)
  })

  describe('ErrorMessage', () => {
    it('has role="alert"', () => {
      render(<ErrorMessage message="Something went wrong" />)
      expect(screen.getByRole('alert')).toBeInTheDocument()
    })
  })

  describe('LoadingSpinner', () => {
    it('has role="status"', () => {
      render(<LoadingSpinner />)
      expect(screen.getByRole('status')).toBeInTheDocument()
    })

    it('has aria-label="Loading"', () => {
      render(<LoadingSpinner />)
      expect(screen.getByRole('status')).toHaveAttribute(
        'aria-label',
        'Loading'
      )
    })
  })

  describe('Dashboard', () => {
    it('username input has aria-label="Chess.com username"', () => {
      renderDashboard()
      expect(screen.getByLabelText('Chess.com username')).toBeInTheDocument()
    })

    it('username input has aria-describedby pointing to error element when validation error shown', async () => {
      const user = userEvent.setup()
      renderDashboard()
      const input = screen.getByLabelText('Chess.com username')
      await user.click(screen.getByRole('button', { name: /analyze games/i }))
      await waitFor(() => {
        expect(input).toHaveAttribute('aria-describedby', 'username-error')
      })
      expect(screen.getByText('Username is required')).toHaveAttribute(
        'id',
        'username-error'
      )
    })

    it('progress bar has role="progressbar" with aria attributes when analysis is active', () => {
      mockUseUserStatus.mockReturnValue({
        data: {
          userId: 'u1',
          username: 'testplayer',
          status: {
            pending: 5,
            inProgress: 2,
            completed: 3,
            failed: 0,
            total: 10,
          },
        },
        isLoading: false,
      } as any)
      localStorage.setItem('chess_analytics_userId', 'u1')
      renderDashboard()
      const progressbar = screen.getByRole('progressbar')
      expect(progressbar).toBeInTheDocument()
      expect(progressbar).toHaveAttribute('aria-valuenow')
      expect(progressbar).toHaveAttribute('aria-valuemin', '0')
      expect(progressbar).toHaveAttribute('aria-valuemax', '100')
    })
  })

  describe('Layout navigation', () => {
    it('navigation links have href attributes (keyboard accessible)', () => {
      render(
        <MemoryRouter>
          <Layout>
            <div />
          </Layout>
        </MemoryRouter>
      )
      const links = screen.getAllByRole('link')
      const navLinks = links.filter(link => link.getAttribute('href'))
      expect(navLinks.length).toBeGreaterThan(0)
      navLinks.forEach(link => {
        expect(link).toHaveAttribute('href')
      })
    })
  })

  describe('GameList filters', () => {
    it('Result select has associated label with htmlFor', () => {
      renderGameList()
      const resultSelect = screen.getByLabelText('Result')
      expect(resultSelect.tagName).toBe('SELECT')
    })

    it('Time Control select has associated label with htmlFor', () => {
      renderGameList()
      const tcSelect = screen.getByLabelText('Time Control')
      expect(tcSelect.tagName).toBe('SELECT')
    })
  })
})
