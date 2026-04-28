import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, ReferenceLine } from 'recharts'
import type { MoveAnalysisResult } from '../../hooks/useGameMoves'
import { cn } from '../../lib/utils'

interface EvaluationChartProps {
  moves: MoveAnalysisResult[]
  selectedMoveIndex: number | null
  onSelectMove: (index: number) => void
  orientation?: 'white' | 'black'
}

export function EvaluationChart({
  moves,
  selectedMoveIndex,
  onSelectMove,
  orientation = 'white',
}: EvaluationChartProps) {
  // Map moves to data points, converting mate scores or capping massive advantages
  const data = moves.map((move, i) => {
    let evalScore = move.evaluationAfter ?? 0
    // Cap score at +/- 1000 for display purposes
    if (evalScore > 1000) evalScore = 1000
    if (evalScore < -1000) evalScore = -1000

    return {
      index: i,
      name: `${move.moveNumber}${move.color === 'WHITE' ? '.' : '...'} ${move.move}`,
      evaluation: evalScore / 100, // display as standard decimal (e.g. +1.5)
      rawMove: move,
    }
  })

  // To make the gradient shift at zero
  const gradientOffset = () => {
    const dataMax = Math.max(...data.map((i) => i.evaluation))
    const dataMin = Math.min(...data.map((i) => i.evaluation))
    
    if (dataMax <= 0) return 0
    if (dataMin >= 0) return 1
    
    return dataMax / (dataMax - dataMin)
  }
  const off = gradientOffset()

  return (
    <div className="w-full h-[140px] glass-card p-4 rounded-xl flex flex-col relative group">
      <h4 className="absolute top-2 left-4 text-[10px] font-black uppercase tracking-widest text-muted z-10">Advantage Chart</h4>
      <div className="w-full h-full mt-2 cursor-crosshair">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 5, right: 0, left: -20, bottom: 0 }}
            onClick={(e) => {
              if (e && e.activeTooltipIndex !== undefined) {
                onSelectMove(e.activeTooltipIndex)
              }
            }}
          >
            <defs>
              <linearGradient id="splitColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset={off} stopColor="#cbd5e1" stopOpacity={0.8} />
                <stop offset={off} stopColor="#475569" stopOpacity={0.8} />
              </linearGradient>
            </defs>
            <XAxis dataKey="index" hide />
            <YAxis 
              domain={[-10, 10]} 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#64748b' }} 
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload
                  return (
                    <div className="bg-glass backdrop-blur-md px-3 py-2 rounded shadow-xl border border-glass">
                      <p className="text-xs font-bold font-mono">{data.name}</p>
                      <p className={cn(
                        "text-sm font-black mt-1",
                        data.evaluation > 0 ? "text-slate-200" : "text-slate-400"
                      )}>
                        {data.evaluation > 0 ? '+' : ''}{data.evaluation.toFixed(1)}
                      </p>
                    </div>
                  )
                }
                return null
              }}
            />
            <ReferenceLine y={0} stroke="#475569" strokeDasharray="3 3" />
            
            {/* Draw a vertical line for the currently selected move */}
            {selectedMoveIndex !== null && (
              <ReferenceLine 
                x={selectedMoveIndex} 
                stroke="#6366f1" 
                strokeWidth={2}
                opacity={0.5} 
              />
            )}

            <Area
              type="monotone"
              dataKey="evaluation"
              stroke="#94a3b8"
              fill="url(#splitColor)"
              isAnimationActive={false} // Disable animation to feel instant when skipping moves
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
