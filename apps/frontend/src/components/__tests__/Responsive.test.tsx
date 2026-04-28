import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { Layout } from '../Layout'
import { Dashboard } from '../../pages/Dashboard'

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

describe('Responsive', () => {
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

  describe('Layout navigation', () => {
    it('renders all navigation items in the DOM for all screen sizes', () => {
      render(
        <MemoryRouter>
          <Layout>
            <div />
          </Layout>
        </MemoryRouter>
      )
      // Navigation is always in DOM; CSS handles visibility per screen size
      expect(
        screen.getByRole('link', { name: /dashboard/i })
      ).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /games/i })).toBeInTheDocument()
      expect(
        screen.getByRole('link', { name: /statistics/i })
      ).toBeInTheDocument()
    })

    it('renders header for all screen sizes', () => {
      render(
        <MemoryRouter>
          <Layout>
            <div />
          </Layout>
        </MemoryRouter>
      )
      expect(screen.getByRole('banner')).toBeInTheDocument()
    })
  })

  describe('Dashboard summary cards', () => {
    it('renders summary cards grid container', () => {
      render(
        <QueryClientProvider client={makeQueryClient()}>
          <MemoryRouter>
            <Dashboard />
          </MemoryRouter>
        </QueryClientProvider>
      )
      // The grid container with summary cards should be present
      expect(screen.getByText(/games analyzed/i)).toBeInTheDocument()
      expect(screen.getByText(/avg accuracy/i)).toBeInTheDocument()
      expect(screen.getByText(/blunder rate/i)).toBeInTheDocument()
      expect(screen.getByText(/trend/i)).toBeInTheDocument()
    })
  })
})
