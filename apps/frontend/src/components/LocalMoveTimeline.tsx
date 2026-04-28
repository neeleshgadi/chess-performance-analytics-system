import { useEffect, useRef, forwardRef } from 'react'
import { cn } from '../lib/utils'
import type { HistoryNode } from '../hooks/useChessAnalysis'
import { MoveBadge } from './MoveBadge'

interface LocalMoveTimelineProps {
  history: HistoryNode[]
  currentIndex: number
  goToMove: (index: number) => void
}

/**
 * Show eval from the moving side's perspective (matches Lichess behavior).
 * Even index = white's move, odd index = black's move.
 */
function formatEval(evalStr: string | null, index: number): string | null {
  if (!evalStr) return null
  if (evalStr.startsWith('#')) return evalStr
  const n = parseFloat(evalStr)
  if (isNaN(n)) return evalStr
  // Black's move: flip sign
  if (index % 2 === 1) {
    return n === 0 ? '0.0' : n > 0 ? `-${n.toFixed(1)}` : `+${Math.abs(n).toFixed(1)}`
  }
  return evalStr
}

export function LocalMoveTimeline({ history, currentIndex, goToMove }: LocalMoveTimelineProps) {
  const selectedRef  = useRef<HTMLButtonElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el  = selectedRef.current
    const box = containerRef.current
    if (!el || !box) return
    const parent = el.parentElement
    if (!parent) return
    const offset = parent.offsetTop
    const height = parent.offsetHeight
    const ch     = box.offsetHeight
    const scroll = box.scrollTop
    if (offset < scroll) box.scrollTop = offset - 10
    else if (offset + height > scroll + ch) box.scrollTop = offset + height - ch + 10
  }, [currentIndex])

  const pairs: [HistoryNode, HistoryNode | null][] = []
  for (let i = 0; i < history.length; i += 2) {
    pairs.push([history[i], history[i + 1] ?? null])
  }

  return (
    <div className="flex flex-col h-full glass-card overflow-hidden">
      <div className="sticky top-0 z-10 bg-glass backdrop-blur-xl border-b border-glass px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-muted grid grid-cols-[2.5rem_1fr_1fr] gap-2">
        <span>#</span>
        <span>White</span>
        <span>Black</span>
      </div>

      <div ref={containerRef} className="overflow-y-auto custom-scrollbar flex-1 p-2 space-y-0.5">
        {pairs.length === 0 && (
          <div className="flex items-center justify-center h-24 text-[11px] font-black uppercase tracking-widest text-muted/40 italic">
            No moves yet
          </div>
        )}
        {pairs.map(([white, black], pairIdx) => {
          const wi = pairIdx * 2
          const bi = pairIdx * 2 + 1
          return (
            <div
              key={`pair-${pairIdx}`}
              className="grid grid-cols-[2.5rem_1fr_1fr] gap-2 px-2 py-0.5 items-center rounded-lg transition-colors hover:bg-glass/50"
            >
              <span className="text-muted/40 font-mono text-[11px] font-black text-right pr-1">
                {pairIdx + 1}.
              </span>
              <MoveCell
                move={white}
                index={wi}
                selected={currentIndex === wi}
                onSelect={goToMove}
                ref={currentIndex === wi ? selectedRef : null}
              />
              {black ? (
                <MoveCell
                  move={black}
                  index={bi}
                  selected={currentIndex === bi}
                  onSelect={goToMove}
                  ref={currentIndex === bi ? selectedRef : null}
                />
              ) : (
                <div />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

const CLASSIFICATION_COLORS: Record<string, string> = {
  brilliant:   '#1baca6',
  great:       '#5c8bb0',
  best:        '#95bb4a',
  excellent:   '#96bc4b',
  good:        '#96bc4b',
  book:        '#a88865',
  inaccuracy:  '#f4bf44',
  mistake:     '#e58f2a',
  miss:        '#eb615e',
  blunder:     '#b43d3b',
}

const MoveCell = forwardRef<
  HTMLButtonElement,
  { move: HistoryNode; index: number; selected: boolean; onSelect: (i: number) => void }
>(({ move, index, selected, onSelect }, ref) => {
  const evalDisplay = formatEval(move.evaluation, index)
  const borderColor = move.classification
    ? CLASSIFICATION_COLORS[move.classification.toLowerCase()] ?? undefined
    : undefined

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onSelect(index)}
      style={borderColor ? { borderLeftColor: borderColor } : undefined}
      className={cn(
        'flex items-center justify-between gap-1 rounded-lg px-2 py-1.5 text-left transition-all duration-200 w-full border-l-2 border-transparent font-black group',
        selected
          ? 'bg-primary-500/10 text-primary-400 shadow-sm'
          : 'text-muted hover:text-main hover:bg-glass'
      )}
    >
      <div className="flex items-center gap-2 truncate">
        <span className="font-mono text-[13px] font-bold tracking-tight">
          {move.san}
        </span>
        <MoveBadge 
          classification={move.classification} 
          className="h-3.5 w-3.5" 
        />
      </div>
      {evalDisplay && (
        <span className="text-[10px] font-mono opacity-50 shrink-0">
          {evalDisplay}
        </span>
      )}
    </button>
  )
})
MoveCell.displayName = 'MoveCell'
