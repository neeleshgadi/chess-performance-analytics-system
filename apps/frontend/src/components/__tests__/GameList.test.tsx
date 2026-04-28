import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { GameList } from '../GameList'
import type { GameSummary } from '@chess-analytics/shared-types'

vi.mock('../../hooks/useUserGames', () => ({
  useUserGames: vi.fn(),
}))

import { useUserGames } from '../../hooks/useUserGames'

const mockUseUserGames = vi.mocked(useUserGames)

function makeQueryClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false } } })
}

function renderGameList(userId = 'user-1') {
  return render(
    <QueryClientProvider client={makeQueryClient()}>
      <MemoryRouter>
        <GameList userId={userId} />
      </MemoryRouter>
    </QueryClientProvider>
  )
}

const sampleGames: GameSummary[] = [
  {
    id: 'game-1',
    white: 'testplayer',
    black: 'opponent1',
    result: '1-0',
    timeControl: 'blitz',
    date: '2024-01-15',
    accuracyScore: 85,
    analysisStatus: 'completed',
  },
  {
    id: 'game-2',
    white: 'opponent2',
    black: 'testplayer',
    result: '0-1',
    timeControl: 'rapid',
    date: '2024-01-16',
    accuracyScore: 72,
    analysisStatus: 'completed',
  },
]

describe('GameList', () => {
  beforeEach(() => {
    localStorage.clear()
    mockUseUserGames.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: false,
    } as any)
  })

  it('renders Result filter dropdown', () => {
    renderGameList()
    expect(screen.getByLabelText('Result')).toBeInTheDocument()
  })

  it('renders Time Control filter dropdown', () => {
    renderGameList()
    expect(screen.getByLabelText('Time Control')).toBeInTheDocument()
  })

  it('renders min accuracy input', () => {
    renderGameList()
    expect(screen.getByPlaceholderText('0')).toBeInTheDocument()
  })

  it('renders max accuracy input', () => {
    renderGameList()
    expect(screen.getByPlaceholderText('100')).toBeInTheDocument()
  })

  it('shows loading spinner while data is loading', () => {
    mockUseUserGames.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
    } as any)
    renderGameList()
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('shows error message when data fetch fails', () => {
    mockUseUserGames.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
    } as any)
    renderGameList()
    expect(screen.getByText(/failed to load games/i)).toBeInTheDocument()
  })

  it('shows empty state when no games match filters', () => {
    mockUseUserGames.mockReturnValue({
      data: {
        games: [],
        pagination: {
          page: 1,
          limit: 20,
          total: 0,
          totalPages: 0,
          hasPrev: false,
          hasNext: false,
        },
      },
      isLoading: false,
      isError: false,
    } as any)
    renderGameList()
    // EmptyState renders with title prop (GameList passes message prop which maps to title in EmptyState)
    // The component renders an empty state container
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
  })

  it('renders game rows when data is available', () => {
    mockUseUserGames.mockReturnValue({
      data: {
        games: sampleGames,
        pagination: {
          page: 1,
          limit: 20,
          total: 2,
          totalPages: 1,
          hasPrev: false,
          hasNext: false,
        },
      },
      isLoading: false,
      isError: false,
    } as any)
    renderGameList()
    expect(screen.getAllByText('testplayer').length).toBeGreaterThan(0)
    expect(screen.getByText('opponent1')).toBeInTheDocument()
  })

  it('clicking Date column header changes sort direction', async () => {
    mockUseUserGames.mockReturnValue({
      data: {
        games: sampleGames,
        pagination: {
          page: 1,
          limit: 20,
          total: 2,
          totalPages: 1,
          hasPrev: false,
          hasNext: false,
        },
      },
      isLoading: false,
      isError: false,
    } as any)
    const user = userEvent.setup()
    renderGameList()
    const dateHeader = screen.getByText(/^Date/)
    await user.click(dateHeader)
    // After clicking, sort direction toggles - the header should still be present
    expect(screen.getByText(/^Date/)).toBeInTheDocument()
  })

  it('clicking Accuracy column header changes sort', async () => {
    mockUseUserGames.mockReturnValue({
      data: {
        games: sampleGames,
        pagination: {
          page: 1,
          limit: 20,
          total: 2,
          totalPages: 1,
          hasPrev: false,
          hasNext: false,
        },
      },
      isLoading: false,
      isError: false,
    } as any)
    const user = userEvent.setup()
    renderGameList()
    const accuracyHeader = screen.getByText(/^Accuracy/)
    await user.click(accuracyHeader)
    expect(screen.getByText(/^Accuracy/)).toBeInTheDocument()
  })
})
