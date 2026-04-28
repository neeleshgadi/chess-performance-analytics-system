import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { Layout } from '../Layout'

function renderLayout(children = <div>Page Content</div>, username?: string) {
  if (username) {
    localStorage.setItem('chess_analytics_username', username)
  } else {
    localStorage.removeItem('chess_analytics_username')
  }
  return render(
    <MemoryRouter>
      <Layout>{children}</Layout>
    </MemoryRouter>
  )
}

describe('Layout', () => {
  afterEach(() => {
    localStorage.clear()
  })

  it('renders the app title', () => {
    renderLayout()
    expect(screen.getByText('Chess Analytics')).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    renderLayout()
    expect(screen.getByRole('link', { name: /dashboard/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /games/i })).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /statistics/i })
    ).toBeInTheDocument()
  })

  it('nav links have href attributes', () => {
    renderLayout()
    const dashboardLink = screen.getByRole('link', { name: /dashboard/i })
    expect(dashboardLink).toHaveAttribute('href', '/')
    const gamesLink = screen.getByRole('link', { name: /games/i })
    expect(gamesLink).toHaveAttribute('href', '/games')
  })

  it('renders children content', () => {
    renderLayout(<div>My Page Content</div>)
    expect(screen.getByText('My Page Content')).toBeInTheDocument()
  })

  it('shows "Not analyzed" when no username in localStorage', () => {
    renderLayout()
    expect(screen.getByText('Not analyzed')).toBeInTheDocument()
  })

  it('shows username when stored in localStorage', () => {
    renderLayout(<div />, 'testplayer')
    expect(screen.getByText('testplayer')).toBeInTheDocument()
  })

  it('renders header element', () => {
    renderLayout()
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('renders main content area', () => {
    renderLayout()
    expect(screen.getByRole('main')).toBeInTheDocument()
  })
})
