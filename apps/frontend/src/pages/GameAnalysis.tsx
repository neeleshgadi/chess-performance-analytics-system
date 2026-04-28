import React, { useState, useEffect, useRef, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, RefreshCw, Book, ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { Chess } from 'chess.js'
import { useGameDetails }   from '../hooks/useGameDetails'
import { useGameMoves }     from '../hooks/useGameMoves'
import { useLiveStockfish } from '../hooks/useLiveStockfish'
import { useBatchAnalyze }  from '../hooks/useBatchAnalyze'
import { ChessBoard }       from '../components/ChessBoard'
import { EvalBar }          from '../components/EvalBar'
import { AnalysisProgress } from '../components/AnalysisProgress'
import { ErrorMessage }     from '../components/ErrorMessage'
import { LoadingSpinner }   from '../components/LoadingSpinner'
import { GameList }         from '../components/GameList'
import { MoveBadge }        from '../components/MoveBadge'
import { GameStatsPanel }   from '../components/GameStatsPanel'
import { RadarChart }       from '../components/RadarChart'
import { usePlayerDna }      from '../hooks/useAnalysisData'
import { IntelligenceGuard } from '../components/IntelligenceGuard'
import { formatDate, formatTimeControl } from '../lib/utils'

const STARTING_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

// Chess.com classification colors for move-cell left border
const MOVE_CLASS_COLORS: Record<string, string> = {
  brilliant:  '#1baca6',
  great:      '#5c8bb0',
  best:       '#95bb4a',
  excellent:  '#96bc4b',
  good:       '#96bc4b',
  book:       '#a88865',
  inaccuracy: '#f4bf44',
  mistake:    '#e58f2a',
  miss:       '#eb615e',
  blunder:    '#b43d3b',
}

// ─── Eval sign formatting for move list (moving side's perspective) ──────────
function formatMoveEval(evalCp: number | null | undefined, index: number): string | null {
  if (evalCp == null) return null
  if (Math.abs(evalCp) >= 30000) {
    const m = Math.abs(evalCp) - 30000
    return evalCp > 0 ? `M${m}` : `-M${m}`
  }
  const pawns = evalCp / 100
  // index 0 = white first move, index 1 = black first move, etc.
  const fromBlack = index % 2 === 1
  const display   = fromBlack ? -pawns : pawns
  return display > 0
    ? `+${display.toFixed(1)}`
    : display.toFixed(1)
}

function GameDetailView({ gameId, userId }: { gameId: string; userId: string | null }) {
  const [selectedMoveIndex, setSelectedMoveIndex] = useState<number | null>(null)
  const [explorationFens, setExplorationFens]     = useState<string[]>([])
  const [clickSquare, setClickSquare]             = useState<string | null>(null)
  const [optionSquares, setOptionSquares]         = useState<Record<string, React.CSSProperties>>({})
  const [flipped, setFlipped]                     = useState(false)

  // Stable ref for keyboard handler
  const selectedMoveIndexRef = useRef(selectedMoveIndex)
  useEffect(() => { selectedMoveIndexRef.current = selectedMoveIndex }, [selectedMoveIndex])

  // Move list scroll refs
  const moveListRef  = useRef<HTMLDivElement>(null)
  const activeBtnRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    activeBtnRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [selectedMoveIndex])

  const handleSelectMove = (index: number | null) => {
    setSelectedMoveIndex(index)
    setExplorationFens([])
    setClickSquare(null)
    setOptionSquares({})
  }

  const { data: details, isLoading: detailsLoading, isError: detailsError } = useGameDetails(gameId)
  const isPending    = (details as any)?.game?.status === 'PENDING'
  const isInProgress = (details as any)?.game?.status === 'IN_PROGRESS'
  const isAnalyzing  = isPending || isInProgress

  const { data: moves, isLoading: movesLoading } = useGameMoves(gameId, isAnalyzing)
  const moveList   = moves ?? []
  const batchAnalyze = useBatchAnalyze()
  const { data: dnaData } = usePlayerDna(userId ?? undefined)

  // ─── Keyboard navigation — stable handler via ref ──────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault()
        e.stopPropagation()
        const idx = selectedMoveIndexRef.current
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          handleSelectMove(
            idx === null
              ? moveList.length > 0 ? 0 : null
              : Math.min(idx + 1, moveList.length - 1)
          )
        } else {
          handleSelectMove(
            idx === null || idx === 0 ? null : idx - 1
          )
        }
      } else if (e.key.toLowerCase() === 'f') {
        setFlipped(p => !p)
      }
    }
    window.addEventListener('keydown', handler, true)
    return () => window.removeEventListener('keydown', handler, true)
  }, [moveList.length]) // only re-register when list grows

  // ─── FEN & eval derivation ─────────────────────────────────────────────
  const baseFen = useMemo(() => {
    if (selectedMoveIndex !== null && moveList[selectedMoveIndex]) {
      return moveList[selectedMoveIndex].fen
    }
    return moveList.length > 0 ? moveList[moveList.length - 1].fen : STARTING_FEN
  }, [selectedMoveIndex, moveList])

  const currentFen  = explorationFens.length > 0
    ? explorationFens[explorationFens.length - 1]
    : baseFen

  const baseEvalCp  = useMemo(() => {
    if (selectedMoveIndex !== null && moveList[selectedMoveIndex]) {
      return moveList[selectedMoveIndex].evaluationAfter ?? 0
    }
    return moveList.length > 0 ? moveList[moveList.length - 1].evaluationAfter ?? 0 : 0
  }, [selectedMoveIndex, moveList])

  const isExploring = explorationFens.length > 0

  const {
    evaluation: liveEvalCp,
    bestMove,
    depth: liveDepth,
    isSearching,
    classification: liveClassification,
    principalVariation,
  } = useLiveStockfish(currentFen, 15, isExploring, baseEvalCp)

  // ─── Last move highlight ───────────────────────────────────────────────
  const lastMoveProp = useMemo(() => {
    if (isExploring) return undefined
    if (selectedMoveIndex !== null && moveList[selectedMoveIndex]) {
      const m = moveList[selectedMoveIndex]
      return m.move.slice(0, 4)
    }
    return undefined
  }, [isExploring, selectedMoveIndex, moveList])

  // Centipawns for eval bar — use live when exploring, stored otherwise
  const currentEvalCp = isExploring
    ? liveEvalCp
    : (baseEvalCp ?? 0)

  // ─── Loading / error states ────────────────────────────────────────────
  const isLoading = detailsLoading || movesLoading
  if (isLoading) return <div className="flex justify-center py-16"><LoadingSpinner /></div>
  if (detailsError || !details) {
    return <ErrorMessage title="Failed to load game" message="Could not retrieve game details." />
  }

  const { game, analysis } = details as any

  // ─── Board interaction (sandbox) ──────────────────────────────────────
  function getMoveOptions(square: string): boolean {
    try {
      const chess = new Chess(currentFen)
      const legalMoves = chess.moves({ square: square as any, verbose: true })
      if (legalMoves.length === 0) { setOptionSquares({}); return false }
      const sq: Record<string, React.CSSProperties> = {}
      legalMoves.forEach(m => {
        const isCapture = !!chess.get(m.to as any)
        sq[m.to] = {
          background: isCapture
            ? 'radial-gradient(circle, rgba(0,0,0,.25) 80%, transparent 80%)'
            : 'radial-gradient(circle, rgba(0,0,0,.20) 28%, transparent 28%)',
          borderRadius: '50%',
        }
      })
      sq[square] = { background: 'rgba(255,255,0,0.4)' }
      setOptionSquares(sq)
      return true
    } catch { setOptionSquares({}); return false }
  }

  const executeSandboxMove = (src: string, tgt: string, piece?: string): boolean => {
    try {
      const chess = new Chess(currentFen)
      const move  = chess.move({
        from: src,
        to: tgt,
        promotion: piece ? piece[1]?.toLowerCase() : 'q',
      })
      if (move) {
        setExplorationFens(prev => [...prev, chess.fen()])
        setClickSquare(null)
        setOptionSquares({})
        return true
      }
    } catch {}
    return false
  }

  const onBoardMove  = (src: string, tgt: string, piece: string) => executeSandboxMove(src, tgt, piece)
  const onDragBegin  = (_p: string, sq: string) => { setClickSquare(sq); getMoveOptions(sq) }
  const onSquareClick = (square: string) => {
    if (!clickSquare) {
      try {
        const chess = new Chess(currentFen)
        const piece = chess.get(square as any)
        if (piece && piece.color === chess.turn()) { setClickSquare(square); getMoveOptions(square) }
      } catch {}
    } else {
      const ok = executeSandboxMove(clickSquare, square)
      if (!ok) {
        try {
          const chess = new Chess(currentFen)
          const piece = chess.get(square as any)
          if (piece && piece.color === chess.turn()) { setClickSquare(square); getMoveOptions(square) }
          else { setClickSquare(null); setOptionSquares({}) }
        } catch {}
      }
    }
  }

  // ─── Orientation ──────────────────────────────────────────────────────
  const username      = localStorage.getItem('chess_analytics_username')?.toLowerCase()
  const baseOrient    = (username === game?.black?.username?.toLowerCase()) ? 'black' : 'white'
  const orientation   = flipped
    ? (baseOrient === 'white' ? 'black' : 'white')
    : baseOrient

  const resultLabel =
    game.result === 'WHITE_WIN' || game.result === '1-0' ? 'White wins' :
    game.result === 'BLACK_WIN' || game.result === '0-1' ? 'Black wins' :
    game.result === 'DRAW'      || game.result === '1/2-1/2' ? 'Draw' : '*'

  // ─── Move list pairs ───────────────────────────────────────────────────
  const movePairs: [typeof moveList[0], typeof moveList[0] | null][] = []
  for (let i = 0; i < moveList.length; i += 2) {
    movePairs.push([moveList[i], moveList[i + 1] ?? null])
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Back link */}
      <div className="flex items-center justify-between">
        <Link
          to="/games"
          className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-primary-500 hover:text-primary-400 transition-all group"
        >
          <div className="p-1.5 bg-glass border border-glass rounded-lg group-hover:bg-primary-500/20 transition-all">
            <ArrowLeft className="h-4 w-4" />
          </div>
          Games
        </Link>
        <span className="text-[10px] font-black text-muted tracking-widest uppercase bg-glass px-4 py-1.5 rounded-full border border-glass">
          Game Review
        </span>
      </div>

      {/* Game header */}
      <div className="glass-card px-6 py-6 text-center relative overflow-hidden">
        <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
        <h3 className="text-2xl tracking-tight flex items-center justify-center gap-3 relative z-10 flex-wrap">
          <span className="text-main font-black">{game.white.username}</span>
          <span className="text-muted text-sm font-bold opacity-50">({game.white.rating})</span>
          <span className="text-primary-500 mx-2 font-black italic text-base">vs</span>
          <span className="text-main font-black">{game.black.username}</span>
          <span className="text-muted text-sm font-bold opacity-50">({game.black.rating})</span>
        </h3>
        <p className="stats-label mt-4 flex items-center justify-center gap-3 relative z-10">
          {formatDate(game.date)}
          <span className="w-1 h-1 rounded-full bg-primary-500/50" />
          {formatTimeControl(game.timeControl.display)}
          <span className="w-1 h-1 rounded-full bg-primary-500/50" />
          <span className="text-primary-400">{resultLabel}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ── Left col: board ───────────────────────────────────────────── */}
        <div className="lg:col-span-8 flex flex-col items-center gap-4 w-full max-w-[640px] mx-auto">
          {/* Board card */}
          <div className="glass-card p-5 w-full relative">
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

            {/* Sandbox badge */}
            {isExploring && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary-500 text-white font-black uppercase tracking-widest text-[9px] px-4 py-1 rounded-full shadow-lg z-20 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                Sandbox Mode
                {isSearching && <RefreshCw className="w-3 h-3 animate-spin ml-1" />}
                {liveClassification && !isSearching && (
                  <div className="ml-2 pl-2 border-l border-white/30 flex items-center scale-[0.8] origin-left">
                    <MoveBadge classification={liveClassification} />
                  </div>
                )}
              </div>
            )}

            <div className="flex items-stretch gap-3 w-full justify-center">
              <EvalBar evaluation={currentEvalCp} orientation={orientation} height={480} />
              <div className="chess-board-container flex-shrink-0">
                <ChessBoard
                  fen={currentFen}
                  lastMove={lastMoveProp}
                  orientation={orientation}
                  boardWidth={480}
                  isDraggable={true}
                  onMove={onBoardMove}
                  onSquareClick={onSquareClick}
                  onPieceDragBegin={onDragBegin}
                  customSquareStyles={optionSquares}
                />
              </div>
            </div>
          </div>

          {/* Sandbox engine strip — outside board card */}
          {isExploring && (
            <div className="glass-card w-full px-5 py-3 flex flex-col gap-2">
              <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-muted">
                <div>
                  Depth: <span className="text-primary-400 font-mono">{liveDepth}</span>
                </div>
                {bestMove && (
                  <div className="border-l border-glass pl-4">
                    Best:{' '}
                    <code className="text-main bg-black/20 px-1.5 py-0.5 rounded font-mono text-xs border border-glass/30">
                      {bestMove}
                    </code>
                  </div>
                )}
                <button
                  onClick={() => { setExplorationFens([]); setClickSquare(null); setOptionSquares({}) }}
                  className="ml-auto text-xs font-black uppercase tracking-widest bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 px-3 py-1.5 rounded-xl border border-rose-500/20 transition-all"
                >
                  Reset
                </button>
              </div>
              {principalVariation.length > 0 && (
                <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar border-t border-glass pt-2">
                  <span className="text-[9px] font-black uppercase tracking-widest text-primary-500 shrink-0">PV:</span>
                  {principalVariation.slice(0, 6).map((uci, i) => (
                    <span key={i} className="text-[10px] font-mono text-muted/80 bg-glass/20 px-1.5 py-0.5 rounded border border-glass/30 shrink-0">
                      {uci}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Nav controls */}
          <div className="flex items-center gap-1.5 w-full justify-center">
            {[
              { icon: ChevronFirst,  action: () => handleSelectMove(null),                                                 title: 'Start (↑)'    },
              { icon: ChevronLeft,   action: () => handleSelectMove(selectedMoveIndex === null ? null : (selectedMoveIndex === 0 ? null : selectedMoveIndex - 1)), title: 'Previous (←)' },
              { icon: ChevronRight,  action: () => handleSelectMove(selectedMoveIndex === null ? (moveList.length > 0 ? 0 : null) : Math.min(selectedMoveIndex + 1, moveList.length - 1)), title: 'Next (→)'     },
              { icon: ChevronLast,   action: () => handleSelectMove(moveList.length > 0 ? moveList.length - 1 : null),    title: 'End (↓)'      },
            ].map(({ icon: Icon, action, title }) => (
              <button
                key={title}
                onClick={action}
                title={title}
                className="btn-ghost p-2.5 rounded-xl"
              >
                <Icon className="w-5 h-5" />
              </button>
            ))}
            <div className="w-px h-6 bg-glass mx-1" />
            <button
              onClick={() => setFlipped(p => !p)}
              title="Flip board (F)"
              className="btn-ghost p-2.5 rounded-xl"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Opening tag */}
          {(game.opening || game.eco) && (
            <div className="w-full glass-card p-4 flex items-center gap-4 relative overflow-hidden">
              <div className="absolute inset-y-0 left-0 w-1 bg-primary-500 rounded-l-2xl" />
              <div className="p-2 bg-primary-500/10 rounded-lg border border-primary-500/20">
                <Book className="h-4 w-4 text-primary-400" />
              </div>
              <div className="flex-1">
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-primary-500/70">Opening</p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-black text-main leading-tight">{game.opening}</span>
                  {game.eco && (
                    <span className="badge text-primary-400">
                      ECO: {game.eco}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Stats / analysis status */}
          <div className="w-full">
            {isInProgress ? (
              <div className="glass-card p-10"><AnalysisProgress /></div>
            ) : isPending ? (
              <div className="glass-card p-12 text-center flex flex-col items-center gap-6">
                <h4 className="text-xl font-black text-main">Analysis Queue Pending</h4>
                <p className="text-sm font-bold text-muted max-w-sm mx-auto">Evaluation pending initiation.</p>
                <button
                  onClick={() => batchAnalyze.mutate({ gameIds: [gameId] })}
                  disabled={batchAnalyze.isPending}
                  className="btn-primary px-8 py-3 flex items-center gap-3 mx-auto font-black tracking-widest text-sm"
                >
                  {batchAnalyze.isPending
                    ? <><LoadingSpinner size="sm" />Allocating Engine…</>
                    : <>▶ Initiate Deep Evaluation</>}
                </button>
              </div>
            ) : analysis && analysis.totalMoves > 0 ? (
              <GameStatsPanel analysis={analysis} />
            ) : null}
          </div>

          {/* Player DNA / Intelligence Integration */}
          {analysis && analysis.totalMoves > 0 && (
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-card p-6 flex flex-col items-center justify-center border-glass group relative overflow-hidden min-h-[340px]">
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary-500/30 to-transparent"></div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted mb-6">Behavioral DNA</h4>
                <div className="w-full h-[250px] relative">
                  <IntelligenceGuard 
                    analyzedCount={analysis.totalMoves > 0 ? 3 : 0} 
                    requiredCount={3}
                  >
                    {dnaData ? <RadarChart data={dnaData} /> : <div className="flex items-center justify-center h-full"><LoadingSpinner size="sm" /></div>}
                  </IntelligenceGuard>
                </div>
              </div>
              
              <div className="glass-card p-6 border-glass flex flex-col justify-center">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted mb-4">Analyst Profile</h4>
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-primary-500/5 border border-primary-500/10">
                    <p className="text-[9px] font-black uppercase tracking-widest text-primary-500 mb-1">Current Intel</p>
                    <p className="text-xs font-bold text-main">Evaluation patterns are being mapped to your global DNA profile.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-glass border border-glass">
                    <p className="text-[9px] font-black uppercase tracking-widest text-muted mb-1">Next Objective</p>
                    <p className="text-xs font-bold text-muted/60">Analyze more games to refine tactical dominance metrics.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Right col: move list ──────────────────────────────────────── */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="glass-card overflow-hidden">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-glass backdrop-blur-xl border-b border-glass px-4 py-3 grid grid-cols-[2.5rem_1fr_1fr] gap-2">
              <span className="stats-label">#</span>
              <span className="stats-label">White</span>
              <span className="stats-label">Black</span>
            </div>

            {/* Scrollable move pairs */}
            <div ref={moveListRef} className="overflow-y-auto max-h-[520px] custom-scrollbar p-2 space-y-0.5">
              {movePairs.length === 0 && (
                <div className="flex items-center justify-center h-16 text-[11px] text-muted/40 font-black uppercase tracking-widest italic">
                  No moves
                </div>
              )}
              {movePairs.map(([white, black], pairIdx) => {
                const wi = pairIdx * 2
                const bi = pairIdx * 2 + 1
                return (
                  <div
                    key={`pair-${pairIdx}`}
                    className="grid grid-cols-[2.5rem_1fr_1fr] gap-1.5 px-2 py-0.5 items-center rounded-lg hover:bg-glass/50 transition-colors"
                  >
                    <span className="text-muted/40 font-mono text-[11px] font-black text-right pr-1">
                      {pairIdx + 1}.
                    </span>

                    {/* White move */}
                    <button
                      ref={selectedMoveIndex === wi ? activeBtnRef : null}
                      onClick={() => handleSelectMove(wi)}
                      style={white.classification ? { borderLeftColor: MOVE_CLASS_COLORS[white.classification.toLowerCase()] || 'transparent' } : undefined}
                      className={`flex items-center justify-between gap-1 rounded-lg px-2 py-1.5 text-left transition-all w-full border-l-2 border-transparent font-black ${
                        selectedMoveIndex === wi
                          ? 'bg-primary-500/10 text-primary-400'
                          : 'text-muted hover:text-main hover:bg-glass'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="font-mono text-[13px] font-bold tracking-tight">
                          {white.move}
                        </span>
                        <MoveBadge 
                          classification={white.classification} 
                          className="h-3.5 w-3.5" 
                        />
                      </div>
                      {white.evaluationAfter != null && (
                        <span className="text-[10px] font-mono opacity-50 shrink-0">
                          {formatMoveEval(white.evaluationAfter, wi)}
                        </span>
                      )}
                    </button>

                    {/* Black move */}
                    {black ? (
                      <button
                        ref={selectedMoveIndex === bi ? activeBtnRef : null}
                        onClick={() => handleSelectMove(bi)}
                        style={black.classification ? { borderLeftColor: MOVE_CLASS_COLORS[black.classification.toLowerCase()] || 'transparent' } : undefined}
                        className={`flex items-center justify-between gap-1 rounded-lg px-2 py-1.5 text-left transition-all w-full border-l-2 border-transparent font-black ${
                          selectedMoveIndex === bi
                            ? 'bg-primary-500/10 text-primary-400'
                            : 'text-muted hover:text-main hover:bg-glass'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 truncate">
                          <span className="font-mono text-[13px] font-bold tracking-tight">
                            {black.move}
                          </span>
                          <MoveBadge 
                            classification={black.classification} 
                            className="h-3.5 w-3.5" 
                          />
                        </div>
                        {black.evaluationAfter != null && (
                          <span className="text-[10px] font-mono opacity-50 shrink-0">
                            {formatMoveEval(black.evaluationAfter, bi)}
                          </span>
                        )}
                      </button>
                    ) : (
                      <div />
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function GameAnalysis() {
  const { gameId } = useParams<{ gameId?: string }>()
  const userId  = localStorage.getItem('chess_analytics_userId')
  const username = localStorage.getItem('chess_analytics_username')

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-main">Game Analysis</h2>
        <p className="text-muted mt-1 max-w-2xl text-sm leading-relaxed">
          {username ? `Comprehensive breakdown for ${username}.` : 'Detailed analysis of your chess games.'}
        </p>
      </div>
      {gameId
        ? <GameDetailView gameId={gameId} userId={userId} />
        : userId
          ? <div className="glass-card p-0 overflow-hidden"><GameList userId={userId} /></div>
          : null}
    </div>
  )
}
