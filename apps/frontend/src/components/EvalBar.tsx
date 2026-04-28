import { useMemo } from 'react'

interface EvalBarProps {
  evaluation: number   // centipawns, positive = white better
  orientation?: 'white' | 'black'
  height?: number
}

/**
 * Sigmoid mapping: centipawns → 5%–95% white percentage.
 * Uses same formula as Lichess (400cp = ~73% white).
 */
function cpToWhitePct(cp: number): number {
  // Clamp mates
  const clamped = Math.max(-3000, Math.min(3000, cp))
  return Math.round(50 + 50 * (2 / (1 + Math.exp(-clamped / 400)) - 1))
}

export function EvalBar({ evaluation, orientation = 'white', height = 480 }: EvalBarProps) {
  const whitePct = useMemo(() => cpToWhitePct(evaluation), [evaluation])
  const blackPct = 100 - whitePct

  // When board is flipped, white is at top — so white fill is at bottom
  const topPct    = orientation === 'white' ? blackPct : whitePct
  const bottomPct = orientation === 'white' ? whitePct : blackPct

  const displayEval = useMemo(() => {
    const abs = Math.abs(evaluation)
    if (abs >= 30000) {
      const movesToMate = abs - 30000
      return evaluation > 0 ? `M${movesToMate}` : `-M${movesToMate}`
    }
    const pawns = evaluation / 100
    return pawns > 0
      ? `+${pawns.toFixed(1)}`
      : pawns.toFixed(1)
  }, [evaluation])

  return (
    <div
      className="flex flex-col rounded-lg overflow-hidden border border-glass relative flex-shrink-0"
      style={{ width: 14, height }}
      title={displayEval}
    >
      {/* Black section (top) */}
      <div
        className="bg-[#312e2b] transition-all duration-500 ease-out"
        style={{ flex: topPct }}
      />
      {/* White section (bottom) */}
      <div
        className="bg-[#f0d9b5] transition-all duration-500 ease-out"
        style={{ flex: bottomPct }}
      />
      {/* Eval label */}
      <div
        className="absolute inset-x-0 flex items-center justify-center"
        style={{ bottom: orientation === 'white' ? 4 : undefined, top: orientation === 'black' ? 4 : undefined }}
      >
        <span
          className="text-[8px] font-black leading-none"
          style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            color: evaluation >= 0 ? '#312e2b' : '#f0d9b5',
          }}
        >
          {displayEval}
        </span>
      </div>
    </div>
  )
}
