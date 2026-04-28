

interface MoveDistribution {
  brilliant?: number
  great?: number
  best?: number
  book?: number
  miss?: number
  excellent?: number
  good?: number
  inaccuracy?: number
  inaccuracies?: number
  mistake?: number
  mistakes?: number
  blunder?: number
  blunders?: number
}

interface AnalysisData {
  accuracyScore: number | null
  totalMoves: number
  totalCentipawnLoss?: number
  averageCentipawnLoss?: number
  moveClassification: MoveDistribution
  white?: {
    accuracyScore: number | null
    totalMoves: number
    moveClassification: MoveDistribution
  }
  black?: {
    accuracyScore: number | null
    totalMoves: number
    moveClassification: MoveDistribution
  }
}

interface GameStatsPanelProps {
  analysis: AnalysisData
}

// Chess.com classification colors & symbols
const MOVE_TYPES = [
  { key: 'brilliant',    label: 'Brilliant',   symbol: '!!', color: '#1baca6' },
  { key: 'great',        label: 'Great',       symbol: '!',  color: '#5c8bb0' },
  { key: 'best',         label: 'Best',        symbol: '★',  color: '#95bb4a' },
  { key: 'excellent',    label: 'Excellent',   symbol: '✓',  color: '#96bc4b' },
  { key: 'good',         label: 'Good',        symbol: '✓',  color: '#96bc4b' },
  { key: 'book',         label: 'Book',        symbol: '⊕',  color: '#a88865' },
  { key: 'inaccuracies', label: 'Inaccuracy',  symbol: '?!', color: '#f4bf44' },
  { key: 'mistakes',     label: 'Mistake',     symbol: '?',  color: '#e58f2a' },
  { key: 'miss',         label: 'Miss',        symbol: '×',  color: '#eb615e' },
  { key: 'blunders',     label: 'Blunder',     symbol: '??', color: '#b43d3b' },
]

function getCount(d: MoveDistribution, key: string): number {
  switch (key) {
    case 'brilliant':    return d.brilliant ?? 0
    case 'great':        return d.great ?? 0
    case 'best':         return d.best ?? 0
    case 'excellent':    return d.excellent ?? 0
    case 'good':         return d.good ?? 0
    case 'book':         return d.book ?? 0
    case 'inaccuracies': return d.inaccuracies ?? d.inaccuracy ?? 0
    case 'mistakes':     return d.mistakes ?? d.mistake ?? 0
    case 'miss':         return d.miss ?? 0
    case 'blunders':     return d.blunders ?? d.blunder ?? 0
    default:             return 0
  }
}

function accuracyColor(score: number | null) {
  if (score == null) return 'var(--text-muted)'
  if (score >= 90)   return '#10b981' // Emerald 500
  if (score >= 75)   return '#0ea5e9' // Sky 500
  if (score >= 50)   return '#f59e0b' // Amber 500
  return '#ef4444' // Red 500
}

export function GameStatsPanel({ analysis }: GameStatsPanelProps) {
  const getDistribution = (side: 'white' | 'black') => {
    const d = analysis[side]?.moveClassification ?? analysis.moveClassification ?? {}
    return MOVE_TYPES.map(t => ({ ...t, count: getCount(d as MoveDistribution, t.key) }))
  }

  const wDist = getDistribution('white')
  const bDist = getDistribution('black')
  const wTotal = wDist.reduce((s, x) => s + x.count, 0) || 1
  const bTotal = bDist.reduce((s, x) => s + x.count, 0) || 1

  const wAcc = analysis.white?.accuracyScore ?? null
  const bAcc = analysis.black?.accuracyScore ?? null
  const wMoves = analysis.white?.totalMoves ?? analysis.totalMoves
  const bMoves = analysis.black?.totalMoves ?? analysis.totalMoves

  // Distribution bar segments
  const allSegments = MOVE_TYPES.flatMap(t => {
    const wc = wDist.find(x => x.key === t.key)!.count
    const bc = bDist.find(x => x.key === t.key)!.count
    const grand = wTotal + bTotal
    return [
      wc > 0 && { color: t.color, pct: (wc / grand) * 100, opacity: 1 },
      bc > 0 && { color: t.color, pct: (bc / grand) * 100, opacity: 0.65 },
    ].filter(Boolean) as { color: string; pct: number; opacity: number }[]
  })

  return (
    <div className="space-y-4 w-full">
      {/* Accuracy Cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* White accuracy */}
        <div className="glass-card p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-white border border-glass shadow-sm" />
            <span className="stats-label !mb-0">White</span>
          </div>
          <div
            className="text-6xl font-black tracking-tight leading-none mb-1 tabular-nums transition-all duration-300"
            style={{ 
              color: accuracyColor(wAcc),
              textShadow: `0 0 40px ${accuracyColor(wAcc)}44`
            }}
          >
            {wAcc != null ? Math.round(wAcc) : '—'}
            <span className="text-xl align-top ml-0.5 opacity-50 font-bold">%</span>
          </div>
          <p className="text-muted text-[10px] font-bold uppercase tracking-widest mt-3">
            Accuracy · {wMoves} moves
          </p>
        </div>

        {/* Black accuracy */}
        <div className="glass-card p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="stats-label !mb-0">Black</span>
            <span className="w-2.5 h-2.5 rounded-full bg-main border border-glass" />
          </div>
          <div
            className="text-6xl font-black tracking-tight leading-none mb-1 tabular-nums transition-all duration-300"
            style={{ 
              color: accuracyColor(bAcc),
              textShadow: `0 0 40px ${accuracyColor(bAcc)}44`
            }}
          >
            {bAcc != null ? Math.round(bAcc) : '—'}
            <span className="text-xl align-top ml-0.5 opacity-50 font-bold">%</span>
          </div>
          <p className="text-muted text-[10px] font-bold uppercase tracking-widest mt-3">
            Accuracy · {bMoves} moves
          </p>
        </div>
      </div>

      {/* Game Quality Bar */}
      <div>
        <div className="h-3 flex rounded overflow-hidden bg-glass border border-glass">
          {allSegments.map((seg, i) => (
            <div
              key={i}
              style={{ width: `${seg.pct}%`, background: seg.color, opacity: seg.opacity, minWidth: seg.pct > 0 ? 1 : 0 }}
            />
          ))}
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[9px] text-muted font-bold uppercase tracking-widest">White moves →</span>
          <span className="text-[9px] text-muted font-bold uppercase tracking-widest">← Black moves</span>
        </div>
      </div>

      {/* Move Distribution Table */}
      <div className="glass-card overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-[1fr_100px_1fr] gap-0 px-4 py-2.5 border-b border-glass bg-glass">
          <div className="text-right">
            <span className="stats-label !mb-0">⬜ White</span>
          </div>
          <div className="text-center">
            <span className="stats-label !mb-0">Move</span>
          </div>
          <div className="text-left">
            <span className="stats-label !mb-0">Black ⬛</span>
          </div>
        </div>

        {/* Rows */}
        {MOVE_TYPES.map((type) => {
          const wc = wDist.find(x => x.key === type.key)!.count
          const bc = bDist.find(x => x.key === type.key)!.count
          const wPct = (wc / wTotal) * 100
          const bPct = (bc / bTotal) * 100

          return (
            <div
              key={type.key}
              className="grid grid-cols-[1fr_100px_1fr] items-center gap-0 px-4 py-2.5 border-b border-glass last:border-b-0 transition-colors hover:bg-glass/50"
            >
              {/* White side */}
              <div className="flex items-center justify-end gap-2">
                <span className="text-muted text-[11px] font-bold min-w-[28px] text-right">
                  {wPct > 0 ? `${wPct.toFixed(0)}%` : ''}
                </span>
                <span className="text-main text-xl font-black min-w-[28px] text-right tabular-nums">
                  {wc}
                </span>
                <div className="w-[100px] h-2.5 bg-glass rounded overflow-hidden relative">
                  <div
                    className="absolute right-0 top-0 h-full rounded transition-all duration-700 ease-out"
                    style={{ width: `${wPct}%`, background: type.color }}
                  />
                </div>
              </div>

              {/* Center icon + label */}
              <div className="flex flex-col items-center gap-1">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white font-black text-xs leading-none"
                  style={{ background: type.color, boxShadow: `0 0 10px ${type.color}44` }}
                >
                  {type.symbol}
                </div>
                <span className="text-muted text-[8px] font-bold uppercase tracking-widest">
                  {type.label}
                </span>
              </div>

              {/* Black side */}
              <div className="flex items-center justify-start gap-2">
                <div className="w-[100px] h-2.5 bg-glass rounded overflow-hidden relative">
                  <div
                    className="absolute left-0 top-0 h-full rounded transition-all duration-700 ease-out opacity-80"
                    style={{ width: `${bPct}%`, background: type.color }}
                  />
                </div>
                <span className="text-main text-xl font-black min-w-[28px] text-left tabular-nums">
                  {bc}
                </span>
                <span className="text-muted text-[11px] font-bold min-w-[28px] text-left">
                  {bPct > 0 ? `${bPct.toFixed(0)}%` : ''}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
