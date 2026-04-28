import { useEffect, useRef, forwardRef } from 'react'
import {
  cn,
} from '../lib/utils'
import { MoveBadge } from './MoveBadge'
import type { MoveAnalysisResult } from '../hooks/useGameMoves'

interface MoveTimelineProps {
  moves: MoveAnalysisResult[]
  selectedMoveIndex: number | null
  onSelectMove: (index: number) => void
}

export function MoveTimeline({
  moves,
  selectedMoveIndex,
  onSelectMove,
}: MoveTimelineProps) {
  const selectedRef = useRef<HTMLButtonElement | null>(null)

  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (selectedRef.current && containerRef.current) {
      const container = containerRef.current
      const element = selectedRef.current
      const parent = element.parentElement // The move cell grid row
      if (!parent) return

      const offset = parent.offsetTop
      const height = parent.offsetHeight
      const containerHeight = container.offsetHeight
      const currentScroll = container.scrollTop

      // Simple manual scroll logic to keep it in view
      if (offset < currentScroll) {
        container.scrollTop = offset - 10
      } else if (offset + height > currentScroll + containerHeight) {
        container.scrollTop = offset + height - containerHeight + 10
      }
    }
  }, [selectedMoveIndex])

  // Group moves into pairs: [white, black?]
  const pairs: Array<[MoveAnalysisResult, MoveAnalysisResult | null]> = []
  for (let i = 0; i < moves.length; i += 2) {
    pairs.push([moves[i], moves[i + 1] ?? null])
  }

  return (
    <div className="flex flex-col h-full glass-card overflow-hidden">
      <div className="sticky top-0 z-10 bg-glass backdrop-blur-xl border-b border-glass px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted grid grid-cols-[3rem_1fr_1fr] gap-4">
        <span>#</span>
        <span>White</span>
        <span>Black</span>
      </div>
      <div ref={containerRef} className="overflow-y-auto custom-scrollbar flex-1 p-2 space-y-1">
        {pairs.map(([white, black], pairIdx) => {
          const whiteIdx = pairIdx * 2
          const blackIdx = pairIdx * 2 + 1
          return (
            <div
              key={white.id}
              className="grid grid-cols-[3rem_1fr_1fr] gap-4 px-4 py-1 items-center rounded-xl transition-colors hover:bg-glass"
            >
              <span className="text-muted/40 font-mono text-[11px] font-black">
                {white.moveNumber}.
              </span>
              <MoveCell
                move={white}
                index={whiteIdx}
                selected={selectedMoveIndex === whiteIdx}
                onSelect={onSelectMove}
                ref={selectedMoveIndex === whiteIdx ? selectedRef : null}
              />
              {black ? (
                <MoveCell
                  move={black}
                  index={blackIdx}
                  selected={selectedMoveIndex === blackIdx}
                  onSelect={onSelectMove}
                  ref={selectedMoveIndex === blackIdx ? selectedRef : null}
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

interface MoveCellProps {
  move: MoveAnalysisResult
  index: number
  selected: boolean
  onSelect: (index: number) => void
}

const MoveCell = forwardRef<HTMLButtonElement, MoveCellProps>(
  ({ move, index, selected, onSelect }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        onClick={() => onSelect(index)}
        className={cn(
          'flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-left transition-all duration-300 group w-full border font-black',
          selected 
            ? 'bg-primary-500/10 border-primary-500/30 shadow-[0_4px_12px_-2px_rgba(99,102,241,0.15)] text-primary-500' 
            : 'text-muted hover:text-main hover:bg-glass border-transparent'
        )}
      >
        <span className="font-mono text-[13px] font-bold tracking-tight">{move.move}</span>
        <MoveBadge classification={move.classification} className="scale-90 shadow-sm" />
      </button>
    )
  }
)
