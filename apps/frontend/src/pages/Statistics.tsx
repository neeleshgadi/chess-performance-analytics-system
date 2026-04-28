import { useState, useMemo } from 'react'
import { cn } from '../lib/utils'
import { useStatsSummary } from '../hooks/useStatsSummary'
import { AccuracyTrendChart } from '../components/charts/AccuracyTrendChart'
import { MoveDistributionChart } from '../components/charts/MoveDistributionChart'
import { AccuracyScatterChart } from '../components/charts/AccuracyScatterChart'
import { OpeningHeatmap } from '../components/charts/OpeningHeatmap'
import { BarChart2, Zap, Clock, Target, Activity, Layers } from 'lucide-react'
import { useOpenings } from '../hooks/useOpenings'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { ErrorMessage } from '../components/ErrorMessage'
import { IntelligenceGuard } from '../components/IntelligenceGuard'
import { useNavigate } from 'react-router-dom'
import { useUserStatus } from '../hooks/useUserStatus'

const LS_USER_ID = 'chess_analytics_userId'

type DateRangeOption = 30 | 90 | 180 | 365

const DATE_RANGE_OPTIONS: { label: string; value: DateRangeOption }[] = [
  { label: 'Last 30 days', value: 30 },
  { label: 'Last 90 days', value: 90 },
  { label: 'Last 180 days', value: 180 },
  { label: 'Last 365 days', value: 365 },
]

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function Statistics() {
  const navigate = useNavigate()
  const userId = localStorage.getItem(LS_USER_ID) ?? undefined
  const { data: statusData } = useUserStatus(userId)

  function handleQuickAnalyze() {
    navigate('/games?quick=5&auto=true')
  }

  const { data, isLoading, error } = useStatsSummary(userId)

  const [dateRange, setDateRange] = useState<DateRangeOption>(90)
  const [selectedTimeControl, setSelectedTimeControl] = useState<string>('all')

  const { data: openingData, isLoading: openingLoading } = useOpenings(
    userId,
    selectedTimeControl
  )

  const timeControls = useMemo(() => {
    if (!data?.statistics) return []
    return Array.from(new Set(data.statistics.map((s: any) => s.timeControl)))
  }, [data])

  const filteredTrends = useMemo(() => {
    if (!data?.trends) return []
    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() - dateRange)
    return data.trends.filter((t: any) => new Date(t.date) >= cutoff)
  }, [data, dateRange])

  const filteredStatistics = useMemo(() => {
    if (!data?.statistics) return []
    if (selectedTimeControl === 'all') return data.statistics
    return data.statistics.filter((s: any) => s.timeControl === selectedTimeControl)
  }, [data, selectedTimeControl])

  if (!userId) {
    return (
      <div className="space-y-8 animate-slide-up">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Statistics</h2>
          <p className="text-muted mt-1 max-w-2xl">
            Performance trends and detailed analysis of your competitive history.
          </p>
        </div>
        <div className="glass-card p-16 text-center">
          <div className="w-20 h-20 bg-main border border-glass rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <BarChart2 className="h-10 w-10 text-muted opacity-50" />
          </div>
          <h4 className="text-2xl font-bold mb-2">No statistical data</h4>
          <p className="text-muted max-w-sm mx-auto mb-8">
            Go to the Dashboard and analyze a Chess.com username first to generate your performance metrics.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Performance Analytics</h2>
          {data && (
            <p className="text-muted mt-1 flex items-center gap-2">
              <span className="font-bold text-primary-500">{data.username}</span>
              <span className="w-1 h-1 rounded-full bg-glass"></span>
              Last updated {formatDate(data.lastUpdated)}
            </p>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <ErrorMessage
          title="Telemetry System Error"
          message={(error as { message?: string })?.message ?? 'Failed to synchronize performance data.'}
        />
      )}

      {/* Loading */}
      {isLoading && (
        <div className="glass-card p-20 flex flex-col items-center justify-center gap-4 text-muted">
          <LoadingSpinner size="md" />
          <span className="font-medium animate-pulse text-sm">Aggregating historical data…</span>
        </div>
      )}

      {/* Filters */}
      {data && (
        <div className="glass-card p-6 flex flex-wrap gap-8 items-center bg-glass border-glass">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="date-range"
              className="text-[10px] font-black uppercase tracking-[0.2em] text-muted ml-1"
            >
              Time Horizon
            </label>
            <select
              id="date-range"
              className="input h-10 w-44"
              value={dateRange}
              onChange={e =>
                setDateRange(Number(e.target.value) as DateRangeOption)
              }
            >
              {DATE_RANGE_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value} className="bg-main text-main">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-3 w-full">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted ml-1">
              Variation Context
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedTimeControl('all')}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all border",
                  selectedTimeControl === 'all' 
                    ? "bg-primary-500/10 border-primary-500/50 text-primary-500 shadow-lg shadow-primary-500/10" 
                    : "bg-glass border-glass text-muted hover:border-glass hover:bg-white/5"
                )}
              >
                <Layers className="h-3.5 w-3.5" />
                All Games
              </button>
              
              {timeControls.map(tc => {
                const normalized = tc.toLowerCase()
                const isActive = selectedTimeControl === tc
                
                let theme = {
                  color: 'text-primary-500',
                  bg: 'bg-primary-500/10',
                  border: 'border-primary-500/50',
                  shadow: 'shadow-primary-500/10',
                  Icon: Activity
                }

                if (normalized.includes('bullet') || normalized === '60') { 
                  theme = { color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/50', shadow: 'shadow-amber-500/10', Icon: Target }
                } else if (normalized.includes('blitz') || normalized === '180' || normalized === '180+2' || normalized === '300') { 
                  theme = { color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/50', shadow: 'shadow-blue-500/10', Icon: Zap }
                } else if (normalized.includes('rapid') || normalized === '600' || normalized === '900' || normalized === '1200' || normalized === '1800') { 
                  theme = { color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/50', shadow: 'shadow-emerald-500/10', Icon: Clock }
                }

                const { Icon, color, bg, border, shadow } = theme

                return (
                  <button
                    key={tc}
                    onClick={() => setSelectedTimeControl(tc)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all border",
                      isActive 
                        ? `${bg} ${border} ${color} shadow-lg ${shadow}` 
                        : "bg-glass border-glass text-muted hover:border-glass hover:bg-white/5"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tc}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Charts grid */}
      {data && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Accuracy Trend */}
          <div className="glass-card p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 shadow-lg shadow-green-500/20"></span>
              Accuracy Evolution
            </h3>
            <IntelligenceGuard 
              analyzedCount={statusData?.status.completed ?? 0}
              requiredCount={3}
              onAction={handleQuickAnalyze}
              description="Analyze at least 3 games to generate your historical accuracy trend map."
            >
              <div className="h-[300px]">
                <AccuracyTrendChart trends={filteredTrends as any} />
              </div>
            </IntelligenceGuard>
          </div>

          {/* Move Distribution */}
          <div className="glass-card p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-500 shadow-lg shadow-primary-500/20"></span>
              Move Classification
            </h3>
            <IntelligenceGuard 
              analyzedCount={statusData?.status.completed ?? 0}
              requiredCount={1}
              onAction={handleQuickAnalyze}
              label="Evaluation Data Required"
              description="Engine evaluation is needed to classify moves as Brilliant, Great, or Blunders."
            >
              <div className="h-[300px]">
                <MoveDistributionChart statistics={filteredStatistics as any} />
              </div>
            </IntelligenceGuard>
          </div>

          {/* Accuracy Scatter */}
          <div className="glass-card p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/20"></span>
              Performance Correlation
            </h3>
            <IntelligenceGuard 
              analyzedCount={statusData?.status.completed ?? 0}
              requiredCount={5}
              onAction={handleQuickAnalyze}
              description="We need at least 5 analyzed games to map the correlation between your accuracy and game results."
            >
              <div className="h-[300px]">
                <AccuracyScatterChart trends={filteredTrends as any} />
              </div>
            </IntelligenceGuard>
          </div>

          {/* Opening Heatmap */}
          <div className="glass-card p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/20"></span>
              Strategic Mastery
            </h3>
            <IntelligenceGuard 
              analyzedCount={statusData?.status.completed ?? 0}
              requiredCount={5}
              onAction={handleQuickAnalyze}
              description="Strategic mastery data is aggregated from your engine evaluations across different opening variations."
            >
              {openingLoading ? (
                <div className="h-[300px] flex items-center justify-center">
                  <LoadingSpinner size="sm" />
                </div>
              ) : (
                <div className="h-[300px]">
                  <OpeningHeatmap openings={(openingData?.openings as any) ?? []} />
                </div>
              )}
            </IntelligenceGuard>
          </div>
        </div>
      )}

      {/* Empty state when data loaded but no content */}
      {data &&
        filteredTrends.length === 0 &&
        filteredStatistics.length === 0 &&
        (!openingData || openingData.openings.length === 0) && (
          <div className="glass-card p-20 text-center">
             <h4 className="text-2xl font-bold mb-2">No records found</h4>
            <p className="text-muted max-w-sm mx-auto">
              The selected filters yielded no results. Try adjusting the time horizon or variation context.
            </p>
          </div>
        )}
    </div>
  )
}
