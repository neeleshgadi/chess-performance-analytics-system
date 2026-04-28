import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'
import { Cpu, Zap, RefreshCcw } from 'lucide-react'
import { useUserGames } from '../hooks/useUserGames'
import { useBatchAnalyze } from '../hooks/useBatchAnalyze'
import { Badge } from './Badge'
import { TimeControlBadge } from './TimeControlBadge'
import { LoadingSpinner } from './LoadingSpinner'
import { EmptyState } from './EmptyState'
import { cn, formatDate, formatAccuracy } from '../lib/utils'
import type { AnalysisStatus } from '@chess-analytics/shared-types'

type SortKey = 'date' | 'accuracyScore' | 'result' | 'timeControl'
type SortDir = 'asc' | 'desc'

interface GameListProps {
  userId: string
}

function accuracyClass(score?: number) {
  if (score == null) return 'text-slate-500'
  if (score >= 80) return 'text-green-400 font-bold'
  if (score >= 60) return 'text-yellow-400 font-bold'
  return 'text-rose-400 font-bold'
}

function resultBadge(result: string, white: string, username?: string) {
  if (result === 'DRAW' || result === '1/2-1/2')
    return (
      <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider bg-glass text-muted border border-glass">
        Draw
      </span>
    )
  const whiteWon = result === 'WHITE_WIN' || result === '1-0'
  const userIsWhite = username?.toLowerCase() === white.toLowerCase()
  const userWon = (whiteWon && userIsWhite) || (!whiteWon && !userIsWhite)
  return userWon ? (
    <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider bg-green-500/10 text-green-600 border border-green-500/20">
      Win
    </span>
  ) : (
    <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider bg-rose-500/10 text-rose-600 border border-rose-500/20">
      Loss
    </span>
  )
}

export function GameList({ userId }: GameListProps) {
  const [page, setPage] = useState(1)
  const [sortKey, setSortKey] = useState<SortKey>('date')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [resultFilter, setResultFilter] = useState('all')
  const [tcFilter, setTcFilter] = useState('all')
  const [minAcc, setMinAcc] = useState('')
  const [maxAcc, setMaxAcc] = useState('')

  const username = localStorage.getItem('chess_analytics_username') ?? undefined

  const { data, isLoading, isError, refetch } = useUserGames(userId, page, 20)
  const batchAnalyze = useBatchAnalyze()
  const navigate = useNavigate()
  const location = window.location.search

  // Handle auto-batch analysis from dashboard
  useMemo(() => {
    const params = new URLSearchParams(location)
    const quick = params.get('quick')
    if (quick && data?.games) {
      const pendingGames = data.games
        .filter(g => g.status === 'PENDING')
        .slice(0, Number(quick))
        .map(g => g.id)
      
      if (pendingGames.length > 0) {
        batchAnalyze.mutate({ gameIds: pendingGames })
        // Clear params after trigger
        const newUrl = window.location.pathname
        window.history.replaceState({}, '', newUrl)
      }
    }
  }, [location, data?.games, batchAnalyze])

  async function handleAnalyze(gameId: string, status: string) {
    const s = status.toUpperCase()
    if (s === 'COMPLETED' || s === 'IN_PROGRESS') {
      navigate(`/games/${gameId}`)
      return
    }

    try {
      await batchAnalyze.mutateAsync({ gameIds: [gameId] })
      navigate(`/games/${gameId}`)
    } catch (error) {
      console.error('Failed to start analysis', error)
    }
  }

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir(d => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setSortKey(key)
      setSortDir('desc')
    }
  }

  const filtered = useMemo(() => {
    if (!data?.games) return []
    return data.games.filter(g => {
      if (resultFilter !== 'all') {
        const isDraw = g.result === 'DRAW' || g.result === '1/2-1/2'
        const whiteWon = g.result === 'WHITE_WIN' || g.result === '1-0'
        const userIsWhite = username?.toLowerCase() === g.white.toLowerCase()
        const won = (whiteWon && userIsWhite) || (!whiteWon && !userIsWhite)
        if (resultFilter === 'win' && (!won || isDraw)) return false
        if (resultFilter === 'loss' && (won || isDraw)) return false
        if (resultFilter === 'draw' && !isDraw) return false
      }
      if (tcFilter !== 'all' && !g.timeControl.toLowerCase().includes(tcFilter))
        return false
      if (minAcc !== '' && (g.accuracyScore ?? 0) < Number(minAcc)) return false
      if (maxAcc !== '' && (g.accuracyScore ?? 100) > Number(maxAcc))
        return false
      return true
    })
  }, [data?.games, resultFilter, tcFilter, minAcc, maxAcc, username])

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let cmp = 0
      if (sortKey === 'date')
        cmp = new Date(a.date).getTime() - new Date(b.date).getTime()
      else if (sortKey === 'accuracyScore')
        cmp = (a.accuracyScore ?? -1) - (b.accuracyScore ?? -1)
      else if (sortKey === 'result') cmp = a.result.localeCompare(b.result)
      else if (sortKey === 'timeControl')
        cmp = a.timeControl.localeCompare(b.timeControl)
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filtered, sortKey, sortDir])

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col)
      return <ChevronsUpDown className="inline h-3.5 w-3.5 ml-1 opacity-40" />
    return sortDir === 'asc' ? (
      <ChevronUp className="inline h-3.5 w-3.5 ml-1 text-primary-500" />
    ) : (
      <ChevronDown className="inline h-3.5 w-3.5 ml-1 text-primary-500" />
    )
  }

  const pagination = data?.pagination

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="glass-card p-6 flex flex-wrap gap-6 items-end bg-glass border-glass">
        <div className="flex-1 min-w-[140px]">
          <label
            htmlFor="filter-result"
            className="block text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-2 ml-1"
          >
            Match Result
          </label>
          <select
            id="filter-result"
            className="input"
            value={resultFilter}
            onChange={e => {
              setResultFilter(e.target.value)
              setPage(1)
            }}
          >
            <option value="all" className="bg-main text-main">All Outcomes</option>
            <option value="win" className="bg-main text-main">Victories</option>
            <option value="loss" className="bg-main text-main">Defeats</option>
            <option value="draw" className="bg-main text-main">Draws</option>
          </select>
        </div>
        <div className="flex-1 min-w-[140px]">
          <label
            htmlFor="filter-tc"
            className="block text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-2 ml-1"
          >
            Game Type
          </label>
          <select
            id="filter-tc"
            className="input"
            value={tcFilter}
            onChange={e => {
              setTcFilter(e.target.value)
              setPage(1)
            }}
          >
            <option value="all" className="bg-main text-main">All Variants</option>
            <option value="bullet" className="bg-main text-main">Bullet</option>
            <option value="blitz" className="bg-main text-main">Blitz</option>
            <option value="rapid" className="bg-main text-main">Rapid</option>
            <option value="classical" className="bg-main text-main">Classical</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-2 ml-1">
            Accuracy Range
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={0}
              max={100}
              placeholder="0"
              className="input w-20 text-center"
              value={minAcc}
              onChange={e => {
                setMinAcc(e.target.value)
                setPage(1)
              }}
            />
            <span className="text-muted font-black text-[10px] tracking-wider">TO</span>
            <input
              type="number"
              min={0}
              max={100}
              placeholder="100"
              className="input w-20 text-center"
              value={maxAcc}
              onChange={e => {
                setMaxAcc(e.target.value)
                setPage(1)
              }}
            />
          </div>
        </div>

        <button
          onClick={() => {
            if (!data?.games) return
            const pending = data.games
              .filter(g => g.status === 'PENDING')
              .slice(0, 5)
              .map(g => g.id)
            if (pending.length > 0) batchAnalyze.mutate({ gameIds: pending })
          }}
          disabled={batchAnalyze.isPending || !data?.games?.some(g => g.status === 'PENDING')}
          className="btn-primary group px-8 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-cyan-500/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          {batchAnalyze.isPending ? (
            <LoadingSpinner size="sm" />
          ) : (
            <Cpu className="h-4 w-4" />
          )}
          <span className="relative">Analyze Last 5 Sessions</span>
        </button>
      </div>

      {/* Table */}
      <div className="glass-card p-0 overflow-hidden border-white/5">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <LoadingSpinner />
            <p className="text-sm text-muted font-medium animate-pulse">Synchronizing match history…</p>
          </div>
        ) : isError ? (
          <div className="py-12 px-6">
             <EmptyState title="Sync Failed" description="Could not retrieve game history from the server." />
          </div>
        ) : sorted.length === 0 ? (
          <div className="py-12 px-6">
            <EmptyState title="No matches found" description="Adjust your filters to discover older games in your history." />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-glass border-b border-glass transition-colors">
                <tr>
                  <th
                    className="px-6 py-4 text-left font-black uppercase tracking-[0.2em] text-[10px] text-muted cursor-pointer select-none hover:text-main transition-colors"
                    onClick={() => handleSort('date')}
                  >
                    Date <SortIcon col="date" />
                  </th>
                  <th className="px-6 py-4 text-left font-black uppercase tracking-[0.2em] text-[10px] text-muted">
                    Grandmasters
                  </th>
                  <th
                    className="px-6 py-4 text-left font-black uppercase tracking-[0.2em] text-[10px] text-muted cursor-pointer select-none hover:text-main transition-colors"
                    onClick={() => handleSort('result')}
                  >
                    Result <SortIcon col="result" />
                  </th>
                  <th
                    className="px-6 py-4 text-left font-black uppercase tracking-[0.2em] text-[10px] text-muted cursor-pointer select-none hover:text-main transition-colors"
                    onClick={() => handleSort('timeControl')}
                  >
                    Context <SortIcon col="timeControl" />
                  </th>
                  <th
                    className="px-6 py-4 text-left font-black uppercase tracking-[0.2em] text-[10px] text-muted cursor-pointer select-none hover:text-main transition-colors"
                    onClick={() => handleSort('accuracyScore')}
                  >
                    Accuracy <SortIcon col="accuracyScore" />
                  </th>
                  <th className="px-6 py-4 text-left font-black uppercase tracking-[0.2em] text-[10px] text-muted">
                    Status
                  </th>
                  <th className="px-6 py-4" />
                </tr>
              </thead>
              <tbody className="divide-y divide-glass">
                {sorted.map(game => (
                  <tr
                    key={game.id}
                    className="hover:bg-white/5 transition-colors group"
                  >
                    <td className="px-6 py-4 text-muted whitespace-nowrap font-medium">
                      {formatDate(game.date)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            'font-bold tracking-tight',
                            username?.toLowerCase() === game.white.toLowerCase()
                              ? 'text-main'
                              : 'text-muted/60'
                          )}
                        >
                          {game.white}
                        </span>
                        <span className="text-muted/20 font-black text-[10px]">VS</span>
                        <span
                          className={cn(
                            'font-bold tracking-tight',
                            username?.toLowerCase() === game.black.toLowerCase()
                              ? 'text-main'
                              : 'text-muted/60'
                          )}
                        >
                          {game.black}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {resultBadge(game.result, game.white, username)}
                    </td>
                    <td className="px-6 py-4">
                      <TimeControlBadge type={game.timeControl} size="sm" />
                    </td>
                    <td
                      className={cn(
                        'px-6 py-4',
                        accuracyClass(game.accuracyScore)
                      )}
                    >
                      {formatAccuracy(game.accuracyScore)}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        status={game.status.toLowerCase() as AnalysisStatus}
                      />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleAnalyze(game.id, game.status)}
                        disabled={batchAnalyze.isPending && batchAnalyze.variables?.gameIds.includes(game.id)}
                        className={cn(
                          "btn-outline px-4 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all",
                          game.status.toUpperCase() === 'PENDING' ? "opacity-100 border-primary-500/50 text-primary-500 hover:bg-primary-500/10" : "opacity-0 group-hover:opacity-100"
                        )}
                      >
                        {batchAnalyze.isPending && batchAnalyze.variables?.gameIds.includes(game.id) ? (
                          <LoadingSpinner size="sm" />
                        ) : game.status.toUpperCase() === 'PENDING' ? (
                          'Start Analysis'
                        ) : (
                          'View Analysis'
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-muted px-2">
          <span>
            Page {pagination.page} <span className="mx-1 text-muted/20">/</span> {pagination.totalPages}
          </span>
          <div className="flex gap-3">
            <button
              className="btn btn-outline px-4 py-2 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              disabled={pagination.page <= 1}
              onClick={() => setPage(p => p - 1)}
            >
              Previous
            </button>
            <button
              className="btn btn-outline px-4 py-2 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => setPage(p => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
