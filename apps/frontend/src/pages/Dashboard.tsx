import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import {
  TrendingUp,
  BarChart2,
  GamepadIcon,
  FileText,
  User,
  X,
  Clock,
  Zap,
  Target,
  Swords,
  TrendingDown,
  Minus,
  Settings,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import { cn } from '../lib/utils'
import { TimeControlBadge } from '../components/TimeControlBadge'
import { useAnalyzeUser } from '../hooks/useAnalyzeUser'
import { useUserStatus } from '../hooks/useUserStatus'
import { useStatsSummary } from '../hooks/useStatsSummary'
import { useAnalyzePgn } from '../hooks/useAnalyzePgn'
import { ErrorMessage } from '../components/ErrorMessage'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { ChessBoard } from '../components/ChessBoard'
import { RadarChart } from '../components/RadarChart'
import { usePlayerDna, useRivals, useOpenings } from '../hooks/useAnalysisData'
import { IntelligenceGuard } from '../components/IntelligenceGuard'
import { usePlayerProfile } from '../hooks/usePlayerProfile'
import { PlayerStatsCard } from '../components/PlayerStatsCard'
import { useDebounce } from '../hooks/useDebounce'

const LS_USER_ID = 'chess_analytics_userId'
const LS_USERNAME = 'chess_analytics_username'

// Username validation: 3-25 chars, alphanumeric + underscores + hyphens
const USERNAME_REGEX = /^[a-zA-Z0-9_-]{3,25}$/

function validateUsername(value: string): string | null {
  if (!value.trim()) return 'Username is required'
  if (value.length < 3) return 'Username must be at least 3 characters'
  if (value.length > 25) return 'Username must be at most 25 characters'
  if (!USERNAME_REGEX.test(value))
    return 'Username may only contain letters, numbers, underscores, and hyphens'
  return null
}

function accuracyColor(accuracy: number): string {
  if (accuracy >= 80) return 'text-green-500'
  if (accuracy >= 60) return 'text-yellow-500'
  return 'text-rose-500'
}

function accuracyBg(accuracy: number): string {
  if (accuracy >= 80) return 'bg-green-500/10 border-green-500/20'
  if (accuracy >= 60) return 'bg-yellow-500/10 border-yellow-500/20'
  return 'bg-rose-500/10 border-rose-500/20'
}

export function Dashboard() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const [userId, setUserId] = useState<string | null>(() =>
    localStorage.getItem(LS_USER_ID)
  )
  const [connectedUsername, setConnectedUsername] = useState<string | null>(
    () => localStorage.getItem(LS_USERNAME)
  )
  const [username, setUsername] = useState('')
  const debouncedUsername = useDebounce(username, 600)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [touched, setTouched] = useState(false)
  const [pgn, setPgn] = useState('')

  // Sync Filters
  const [selectedTimeControls, setSelectedTimeControls] = useState<string[]>([
    'bullet',
    'blitz',
    'rapid',
  ])
  const [syncRange, setSyncRange] = useState<string>('all')
  const [showAdvanced, setShowAdvanced] = useState(false)

  // Choose which username to profile: search input takes precedence for preview
  const profileUsername = debouncedUsername || connectedUsername || ''
  const profile = usePlayerProfile(profileUsername)

  const analyzeUser = useAnalyzeUser()
  const analyzePgn = useAnalyzePgn()

  // Poll status while pending/in_progress
  const { data: statusData, isLoading: statusLoading } = useUserStatus(
    userId ?? undefined
  )

  const isActiveAnalysis =
    (statusData?.status.pending ?? 0) > 0 ||
    (statusData?.status.inProgress ?? 0) > 0

  // Refetch stats when analysis completes
  useEffect(() => {
    if (
      statusData &&
      !isActiveAnalysis &&
      (statusData.status.completed ?? 0) > 0
    ) {
      queryClient.invalidateQueries({ queryKey: ['statsSummary', userId] })
    }
  }, [isActiveAnalysis, statusData, userId, queryClient])

  const { data: statsData, isLoading: statsLoading } = useStatsSummary(
    userId ?? undefined
  )

  const { data: dnaData, isLoading: dnaLoading } = usePlayerDna(
    userId ?? undefined
  )
  const { data: rivalsData } = useRivals(userId ?? undefined)
  const { data: openingsData } = useOpenings(userId ?? undefined)

  // Aggregate stats from summary
  const aggregated =
    statsData?.summary && statsData.summary.completedGames > 0
      ? {
          totalGames: statsData.summary.totalGames,
          averageAccuracy: statsData.summary.averageAccuracy,
          brilliantRate: statsData.summary.brilliantRate,
          missRate: statsData.summary.missRate,
          blunderRate: statsData.summary.blunderRate,
          trend: statsData.summary.trend,
        }
      : null

  // Derive improvement trend
  const trend = statsData?.summary?.trend

  function handleUsernameChange(value: string) {
    setUsername(value)
    if (touched) setValidationError(validateUsername(value))
  }

  function handleBlur() {
    setTouched(true)
    setValidationError(validateUsername(username))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTouched(true)
    const error = validateUsername(username)
    if (error) {
      setValidationError(error)
      return
    }
    setValidationError(null)

    try {
      // Calculate date range
      let dateRange: { start: string } | undefined
      if (syncRange !== 'all') {
        const start = new Date()
        const days = syncRange === '1mo' ? 30 : syncRange === '6mo' ? 180 : 365
        start.setDate(start.getDate() - days)
        dateRange = { start: start.toISOString().split('T')[0] }
      }

      const result = await analyzeUser.mutateAsync({
        username,
        timeControls:
          selectedTimeControls.length < 3 ? selectedTimeControls : undefined,
        dateRange,
      })
      localStorage.setItem(LS_USER_ID, result.userId)
      localStorage.setItem(LS_USERNAME, result.username)
      setUserId(result.userId)
      setConnectedUsername(result.username)
      setUsername('')
      setTouched(false)
      navigate('/games?sync=success')
    } catch {
      setValidationError(
        'Failed to connect profile. Please check the username.'
      )
    }
  }

  function handleLogout() {
    localStorage.removeItem(LS_USER_ID)
    localStorage.removeItem(LS_USERNAME)
    setUserId(null)
    setConnectedUsername(null)
    setUsername('')
    queryClient.clear()
  }

  function handleQuickAnalyze() {
    navigate('/games?quick=5&auto=true')
  }

  async function handlePgnSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!pgn.trim()) return

    try {
      const result = await analyzePgn.mutateAsync({ pgn })
      navigate(`/games/${result.gameId}`)
    } catch {
      // handled by analyzePgn.error below
    }
  }

  const apiError = analyzeUser.error as Error | null

  const progressPercent =
    statusData?.status.total && statusData.status.total > 0
      ? Math.round(
          (statusData.status.completed / statusData.status.total) * 100
        )
      : 0

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Dashboard</h2>
          <p className="text-muted mt-1 max-w-2xl text-sm leading-relaxed">
            Analyze your Chess.com games with enterprise-grade Stockfish engine
            evaluation and deep performance insights.
          </p>
        </div>
        {!userId && (
          <div className="flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-xl text-primary-400 text-sm font-medium animate-pulse">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            Ready for Analysis
          </div>
        )}
      </div>

      {/* Sync Status Hub - top of page for connected users */}
      {userId && statusData && (
        <div className="grid grid-cols-1 gap-8 animate-slide-up">
          {/* Active Profile Context */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">
                Operator Context
              </span>
              <button
                onClick={handleLogout}
                className="text-[10px] font-black uppercase text-rose-500 hover:text-rose-400 transition-colors"
              >
                Switch Intel
              </button>
            </div>
            <PlayerStatsCard
              data={profile.data}
              dnaData={dnaData}
              analyzedCount={statusData?.status.completed ?? 0}
              isLoading={profile.isLoading}
            />
          </div>

          <div className="glass-card p-0 overflow-hidden border-primary-500/20 shadow-2xl shadow-primary-500/5">
            <div className="flex flex-col md:flex-row items-stretch h-full">
              <div className="p-8 border-b md:border-b-0 md:border-r border-glass flex-1 flex flex-col justify-center bg-gradient-to-r from-primary-500/5 to-transparent">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary-500 animate-pulse shadow-lg shadow-primary-500/50"></div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-500">
                    Live Database Intel
                  </span>
                </div>
                <h2 className="text-3xl font-black text-main flex items-center gap-3 tracking-tighter">
                  History Synchronized
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-glass border border-glass text-muted uppercase tracking-widest">
                    Metadata Only
                  </span>
                </h2>
                <p className="text-xs font-medium text-muted mt-2 max-w-md leading-relaxed">
                  We've indexed **{statusData.status.total} games** from your
                  Chess.com profile. Choose specific games to unlock deep engine
                  intelligence.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 bg-primary-500/5 divide-x divide-glass">
                <div className="p-8 flex flex-col items-center justify-center min-w-[120px] hover:bg-glass transition-colors">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-2">
                    Total Indexed
                  </p>
                  <p className="text-3xl font-black text-main tabular-nums">
                    {statusData.status.total}
                  </p>
                </div>
                <div className="p-8 flex flex-col items-center justify-center min-w-[120px] hover:bg-glass transition-colors">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-2">
                    Intelligence
                  </p>
                  <p className="text-3xl font-black text-emerald-500 tabular-nums">
                    {statusData.status.completed}
                  </p>
                </div>
                <div className="p-8 flex flex-col items-center justify-center min-w-[120px] bg-primary-500/5 hover:bg-glass transition-colors">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-2">
                    Awaiting
                  </p>
                  <p className="text-3xl font-black text-primary-500 tabular-nums">
                    {statusData.status.pending}
                  </p>
                </div>
                <div className="p-8 flex items-center bg-main/20">
                  <button
                    onClick={handleQuickAnalyze}
                    className="btn-primary w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl hover:scale-105 active:scale-95 transition-all"
                  >
                    Quick Analyze
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {!userId && (
        <div className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <User className="h-32 w-32 text-main opacity-5" />
          </div>

          <div className="relative">
            <h3 className="text-xl font-bold mb-1">Analyze a Player</h3>
            <p className="text-muted text-sm mb-6">
              Input any Chess.com username to instantly fetch and evaluate their
              recent games.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <div className="w-full relative">
                  <input
                    type="text"
                    placeholder="e.g. GothamChess"
                    className={`input w-full pl-11 bg-glass ${validationError ? 'border-red-500/50 focus:ring-red-500/30' : ''}`}
                    value={username}
                    onChange={e => handleUsernameChange(e.target.value)}
                    onBlur={handleBlur}
                    disabled={analyzeUser.isPending}
                    aria-label="Chess.com username"
                  />
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  {validationError && (
                    <p
                      id="username-error"
                      className="mt-2 text-[10px] font-black uppercase tracking-wider text-red-500 flex items-center gap-1"
                    >
                      <span className="inline-block w-1 h-1 rounded-full bg-red-500"></span>
                      {validationError}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full sm:w-auto px-8 py-3 whitespace-nowrap shadow-xl"
                  disabled={analyzeUser.isPending}
                >
                  {analyzeUser.isPending ? (
                    <span className="flex items-center gap-2">
                      <LoadingSpinner size="sm" />
                      Loading History…
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Load Game History
                      <GamepadIcon className="h-4 w-4" />
                    </span>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-4">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted hover:text-primary-500 transition-colors bg-glass px-3 py-1.5 rounded-lg border border-glass"
              >
                <Settings
                  className={cn(
                    'h-3 w-3 transition-transform',
                    showAdvanced && 'rotate-90'
                  )}
                />
                Sync Settings
                {showAdvanced ? (
                  <ChevronUp className="h-3 w-3" />
                ) : (
                  <ChevronDown className="h-3 w-3" />
                )}
              </button>

              {showAdvanced && (
                <div className="mt-6 p-6 rounded-2xl bg-glass border border-glass animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Time Horizon */}
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-500">
                        Time Horizon
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: '1mo', label: 'Last Month' },
                          { id: '6mo', label: '6 Months' },
                          { id: '1yr', label: '1 Year' },
                          { id: 'all', label: 'Full History' },
                        ].map(range => (
                          <button
                            key={range.id}
                            onClick={() => setSyncRange(range.id)}
                            className={cn(
                              'px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all',
                              syncRange === range.id
                                ? 'bg-primary-500/10 border-primary-500/50 text-primary-500'
                                : 'bg-main/50 border-glass text-muted hover:border-glass'
                            )}
                          >
                            {range.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Variation Context */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-500">
                          Variation Context
                        </label>
                        <span className="text-[8px] font-bold text-muted uppercase">
                          Multi-Select
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[
                          {
                            id: 'bullet',
                            label: 'Bullet',
                            icon: Target,
                            color: 'text-amber-500',
                            bg: 'bg-amber-500/10',
                          },
                          {
                            id: 'blitz',
                            label: 'Blitz',
                            icon: Zap,
                            color: 'text-blue-500',
                            bg: 'bg-blue-500/10',
                          },
                          {
                            id: 'rapid',
                            label: 'Rapid',
                            icon: Clock,
                            color: 'text-emerald-500',
                            bg: 'bg-emerald-500/10',
                          },
                        ].map(tc => {
                          const Icon = tc.icon
                          const isActive = selectedTimeControls.includes(tc.id)
                          return (
                            <button
                              key={tc.id}
                              onClick={() => {
                                setSelectedTimeControls(prev =>
                                  isActive
                                    ? prev.filter(p => p !== tc.id)
                                    : [...prev, tc.id]
                                )
                              }}
                              className={cn(
                                'flex items-center gap-2 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all',
                                isActive
                                  ? `${tc.color} ${tc.bg} border-primary-500/20 shadow-lg`
                                  : 'bg-main/50 border-glass text-muted opacity-50 grayscale'
                              )}
                            >
                              <Icon className="h-3 w-3" />
                              {tc.label}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                  <p className="mt-6 text-[9px] text-muted font-black uppercase tracking-widest text-center border-t border-glass pt-4">
                    Syncing filtered data reduces initial latency and server
                    load.
                  </p>
                </div>
              )}
            </div>
          </div>

          {apiError && (
            <ErrorMessage
              className="mt-6"
              title="Analysis System Error"
              message={apiError.message}
            />
          )}

          {/* Player Preview Card - Search State */}
          {debouncedUsername &&
            (profile.data || profile.isLoading) &&
            !userId && (
              <div className="mt-8 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-glass"></div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted">
                    Identity Discovery
                  </span>
                  <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-glass"></div>
                </div>
                <PlayerStatsCard
                  data={profile.data}
                  dnaData={dnaData}
                  analyzedCount={statusData?.status.completed ?? 0}
                  isLoading={profile.isLoading}
                  onAnalyze={() => handleSubmit(new Event('submit') as any)}
                />
              </div>
            )}

          {profile.isError && debouncedUsername && !userId && (
            <div className="mt-4 p-4 rounded-xl bg-rose-500/5 border border-rose-500/10 text-rose-500 text-xs font-medium flex items-center gap-2">
              <X className="h-4 w-4" />
              {(profile.error as Error).message}
            </div>
          )}
        </div>
      )}

      {/* NEW: Player Intelligence (DNA & Openings) */}
      {userId && !isActiveAnalysis && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Radar Chart Card */}
          <div className="lg:col-span-1 glass-card p-8 flex flex-col items-center justify-between border-glass relative group overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-full text-center mb-6">
              <h3 className="text-xl font-black uppercase tracking-tighter">
                Behavioral <span className="text-primary-500">DNA</span>
              </h3>
              <p className="text-[10px] text-muted font-black uppercase tracking-widest mt-1">
                Behavioral Attribute Mapping
              </p>
            </div>

            <IntelligenceGuard
              analyzedCount={statusData?.status.completed ?? 0}
              requiredCount={3}
              onAction={handleQuickAnalyze}
              description={`Analyze at least 3 games to unlock your Behavioral DNA profile and identify your personal playstyle traits.`}
            >
              {dnaLoading ? (
                <div className="h-[300px] w-full flex items-center justify-center">
                  <LoadingSpinner />
                </div>
              ) : dnaData ? (
                <RadarChart data={dnaData} />
              ) : (
                <div className="h-[300px] w-full flex items-center justify-center flex-col gap-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-glass border border-glass flex items-center justify-center opacity-20">
                    <Target className="w-8 h-8" />
                  </div>
                  <p className="text-[10px] text-muted font-black uppercase tracking-widest opacity-20">
                    Insufficient History Meta
                  </p>
                </div>
              )}
            </IntelligenceGuard>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="badge !border-primary-500/30 text-primary-500">
                Analyst Profile
              </span>
            </div>
          </div>

          {/* Opening Mastery & Rivals */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-card p-8 h-full">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold">Opening Mastery</h3>
                  <p className="text-sm text-muted">
                    Your performance across the most common variations.
                  </p>
                </div>
                <div className="p-3 bg-glass rounded-2xl border border-glass">
                  <BarChart2 className="h-5 w-5 text-primary-500" />
                </div>
              </div>

              <IntelligenceGuard
                analyzedCount={statusData?.status.completed ?? 0}
                requiredCount={5}
                onAction={handleQuickAnalyze}
                description="Analyze at least 5 games to map your performance across common chess openings."
              >
                <div className="space-y-4">
                  {openingsData?.slice(0, 4).map(opening => (
                    <div
                      key={opening.name}
                      className="p-4 rounded-xl bg-glass border border-glass group hover:border-primary-500/30 transition-all"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex flex-col">
                          <span className="text-sm font-black text-main group-hover:text-primary-500 transition-colors uppercase tracking-tight">
                            {opening.name}
                          </span>
                          <span className="text-[10px] text-muted font-black uppercase tracking-widest leading-none mt-1">
                            {opening.games} Games Played
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-xs font-black text-main">
                              {opening.winRate}%
                            </p>
                            <p className="text-[8px] text-muted font-black uppercase tracking-widest">
                              WR
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-black text-primary-500">
                              {opening.accuracy}%
                            </p>
                            <p className="text-[8px] text-muted font-black uppercase tracking-widest">
                              Acc
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-main rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-primary-500 h-full transition-all duration-1000"
                          style={{ width: `${opening.winRate}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                  {(!openingsData || openingsData.length === 0) && (
                    <div className="text-center py-10 opacity-20 font-black uppercase tracking-widest text-[10px]">
                      Analysis required to map mastery
                    </div>
                  )}
                </div>
              </IntelligenceGuard>
            </div>
          </div>
        </div>
      )}

      {/* NEW: Rivals & Nemesis */}
      {userId && rivalsData && rivalsData.length > 0 && (
        <div className="glass-card p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-rose-500/10 rounded-2xl border border-rose-500/20">
              <Swords className="h-6 w-6 text-rose-500" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Nemesis & Rivals</h3>
              <p className="text-sm text-muted">
                Tracking your most persistent opponents across Chess.com.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {rivalsData.map(rival => (
              <div
                key={rival.username}
                className="p-6 rounded-2xl bg-glass border border-glass flex flex-col items-center group hover:bg-rose-500/5 hover:border-rose-500/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-glass border border-glass flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <User className="h-6 w-6 text-muted group-hover:text-rose-500 transition-colors" />
                </div>
                <h4 className="font-black text-sm mb-1 group-hover:text-rose-500 transition-colors">
                  {rival.username}
                </h4>
                <p className="text-[10px] text-muted font-black uppercase tracking-widest mb-4">
                  {rival.games} Games
                </p>

                <div className="flex gap-2 items-center justify-center w-full pt-4 border-t border-glass">
                  <div className="text-center px-2">
                    <p className="text-xs font-black text-green-500">
                      {rival.userWins}
                    </p>
                    <p className="text-[8px] text-muted font-black uppercase">
                      W
                    </p>
                  </div>
                  <div className="text-center px-2">
                    <p className="text-xs font-black text-muted">
                      {rival.draws}
                    </p>
                    <p className="text-[8px] text-muted font-black uppercase">
                      D
                    </p>
                  </div>
                  <div className="text-center px-2">
                    <p className="text-xs font-black text-rose-500">
                      {rival.opponentWins}
                    </p>
                    <p className="text-[8px] text-muted font-black uppercase">
                      L
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Manual PGN Analysis Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 glass-card p-8 flex flex-col items-center justify-between border-glass">
          <div>
            <h3 className="text-xl font-bold mb-2 text-center">
              Board Preview
            </h3>
            <p className="text-sm text-muted mb-6 text-center">
              Real-time visualization of the position being analyzed.
            </p>
          </div>

          <div className="chess-board-container w-full max-w-[280px]">
            <ChessBoard
              fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
              boardWidth={280}
            />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="badge">Standard FEN</span>
            <span className="badge !text-primary-500">Ready</span>
          </div>
        </div>

        <div className="lg:col-span-2 glass-card p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-primary-600/20 rounded-2xl border border-primary-500/20">
              <FileText className="h-6 w-6 text-primary-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Manual PGN Entry</h3>
              <p className="text-sm text-muted">
                Paste a PGN string for instant engine evaluation and accuracy
                mapping.
              </p>
            </div>
          </div>

          <form onSubmit={handlePgnSubmit} className="space-y-6">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-500 to-cyan-500 rounded-2xl opacity-10 group-focus-within:opacity-20 transition duration-500"></div>
              <textarea
                className="input relative w-full h-48 font-mono text-sm p-4 resize-none block"
                placeholder={
                  '[Event "Live Chess"]\n[Site "Chess.com"]\n...\n\n1. e4 e5 2. Nf3 Nc6 3. Bb5 a6...'
                }
                value={pgn}
                onChange={e => setPgn(e.target.value)}
                disabled={analyzePgn.isPending}
                aria-label="Paste PGN here"
              />
            </div>

            <div className="flex justify-between items-center">
              <div className="text-[10px] text-muted font-black uppercase tracking-wider">
                Standard Algebraic Notation (SAN) supported
              </div>
              <div className="flex items-center gap-4">
                <Link
                  to="/analyze"
                  className="px-6 py-3 border border-glass bg-glass rounded-xl text-xs font-black uppercase tracking-widest text-primary-400 hover:bg-primary-500/10 hover:border-primary-500/30 transition-all flex items-center gap-2"
                >
                  <Target className="w-4 h-4" />
                  Local Sandbox
                </Link>
                <button
                  type="submit"
                  className="btn-primary px-10 py-3 flex items-center gap-3 shadow-xl"
                  disabled={analyzePgn.isPending || !pgn.trim()}
                >
                  {analyzePgn.isPending ? (
                    <>
                      <LoadingSpinner size="sm" />
                      Processing PGN…
                    </>
                  ) : (
                    <>
                      <Swords className="h-4 w-4" />
                      Analyze Particular Game
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {analyzePgn.error && (
            <ErrorMessage
              className="mt-6"
              title="PGN Parsing Failed"
              message={(analyzePgn.error as Error).message}
            />
          )}
        </div>
      </div>

      {/* Legacy/Aggregate Summary cards (Keep for global context but condense) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Average Accuracy */}
        <div className="glass-card glass-card-hover p-6">
          <div className="flex items-center justify-between mb-4">
            <div
              className={cn(
                'p-2 rounded-lg border',
                aggregated
                  ? accuracyBg(aggregated.averageAccuracy ?? 0)
                  : 'bg-green-500/10 border-green-500/20'
              )}
            >
              <BarChart2
                className={cn(
                  'h-5 w-5',
                  aggregated
                    ? accuracyColor(aggregated.averageAccuracy ?? 0)
                    : 'text-green-500'
                )}
              />
            </div>
            <span className="text-[10px] font-black text-muted uppercase tracking-[0.2em]">
              Global Acc
            </span>
          </div>
          <div className="stats-label">Aggregate Average</div>
          {statsLoading ? (
            <div className="h-10 w-20 skeleton mt-1" />
          ) : (
            <p
              className={cn(
                'stats-value',
                aggregated && accuracyColor(aggregated.averageAccuracy ?? 0)
              )}
            >
              {aggregated
                ? `${(aggregated.averageAccuracy ?? 0).toFixed(1)}%`
                : '—'}
            </p>
          )}
        </div>

        {/* Brilliant Moves */}
        <div className="glass-card glass-card-hover p-6 group">
          <div className="flex items-center justify-between mb-4">
            <div className="w-9 h-9 flex items-center justify-center bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors border border-cyan-500/20">
              <span className="text-cyan-500 font-black text-sm">!!</span>
            </div>
            <span className="text-[10px] font-black text-cyan-500/40 uppercase tracking-[0.2em]">
              Global Epic
            </span>
          </div>
          <div className="stats-label">Brilliant Rate</div>
          {statsLoading ? (
            <div className="h-10 w-20 skeleton mt-1" />
          ) : (
            <p className="stats-value text-cyan-500">
              {aggregated
                ? `${((aggregated.brilliantRate ?? 0) * 100).toFixed(1)}%`
                : '—'}
            </p>
          )}
        </div>

        {/* Missed Wins */}
        <div className="glass-card glass-card-hover p-6 group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-rose-500/10 rounded-lg group-hover:bg-rose-500/20 transition-colors border border-rose-500/20">
              <X className="h-4 w-4 text-rose-500" />
            </div>
            <span className="text-[10px] font-black text-rose-500/40 uppercase tracking-[0.2em]">
              Global Misses
            </span>
          </div>
          <div className="stats-label">Missed Rate</div>
          {statsLoading ? (
            <div className="h-10 w-20 skeleton mt-1" />
          ) : (
            <p className="stats-value text-rose-500">
              {aggregated
                ? `${((aggregated.missRate ?? 0) * 100).toFixed(1)}%`
                : '—'}
            </p>
          )}
        </div>

        {/* Blunder Rate */}
        <div className="glass-card glass-card-hover p-6 group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-orange-500/10 rounded-lg group-hover:bg-orange-500/20 transition-colors border border-orange-500/20">
              <Swords className="h-5 w-5 text-orange-500" />
            </div>
            <span className="text-[10px] font-black text-orange-500/40 uppercase tracking-[0.2em]">
              Global Risks
            </span>
          </div>
          <div className="stats-label">Blunder Rate</div>
          {statsLoading ? (
            <div className="h-10 w-20 skeleton mt-1" />
          ) : (
            <p className="stats-value text-orange-500">
              {aggregated
                ? `${((aggregated.blunderRate ?? 0) * 100).toFixed(1)}%`
                : '—'}
            </p>
          )}
        </div>

        {/* Improvement Trend */}
        <div className="glass-card glass-card-hover p-6 group whitespace-nowrap">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-indigo-500/10 rounded-lg group-hover:bg-indigo-500/20 transition-colors border border-indigo-500/20">
              <BarChart2 className="h-5 w-5 text-indigo-500" />
            </div>
            <span className="text-[10px] font-black text-indigo-500/40 uppercase tracking-[0.2em]">
              Growth
            </span>
          </div>
          <div className="stats-label">Performance Trend</div>
          {statsLoading ? (
            <div className="h-10 w-20 skeleton mt-1" />
          ) : trend ? (
            <div className="flex items-center gap-2 mt-1">
              {trend === 'improving' && (
                <TrendingUp className="h-8 w-8 text-green-500" />
              )}
              {trend === 'declining' && (
                <TrendingDown className="h-8 w-8 text-rose-500" />
              )}
              {trend === 'stable' && (
                <Minus className="h-8 w-8 text-indigo-500" />
              )}
              <span className="text-lg font-black text-main capitalize">
                {trend}
              </span>
            </div>
          ) : (
            <p className="stats-value opacity-20">—</p>
          )}
        </div>
      </div>

      {/* Empty state when no userId */}
      {!userId && (
        <div className="glass-card p-16 text-center">
          <div className="w-20 h-20 bg-main border border-glass rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <GamepadIcon className="h-10 w-10 text-muted opacity-50" />
          </div>
          <h4 className="text-2xl font-bold mb-2">Unlock Your Potential</h4>
          <p className="text-muted max-w-sm mx-auto mb-8">
            Connect your Chess.com profile to visualize your strengths,
            weaknesses, and progress over time.
          </p>
        </div>
      )}
    </div>
  )
}
