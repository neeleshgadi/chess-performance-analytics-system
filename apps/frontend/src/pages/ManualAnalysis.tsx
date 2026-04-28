import { useState, useEffect } from 'react'
import { ArrowLeft, Upload, RefreshCw, RotateCcw, ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, Book } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useChessAnalysis } from '../hooks/useChessAnalysis'
import { useLichessExplorer } from '../hooks/useLichessExplorer'
import { ChessBoard }        from '../components/ChessBoard'
import { EvalBar }           from '../components/EvalBar'
import { LocalMoveTimeline } from '../components/LocalMoveTimeline'

function parseEvalToCentipawns(evalStr: string | null | undefined): number {
  if (!evalStr) return 0
  if (evalStr.startsWith('#')) {
    const mate = parseInt(evalStr.slice(1), 10)
    return mate > 0 ? 30000 - mate : -30000 - Math.abs(mate)
  }
  return Math.round(parseFloat(evalStr) * 100)
}

export function ManualAnalysis() {
  const {
    currentFen,
    history,
    currentIndex,
    isEngineRunning,
    currentDepth,
    goToMove,
    goFirst,
    goPrev,
    goNext,
    goLast,
    applyMove,
    loadPgn,
    loadFen,
    getPgn,
    chess,
  } = useChessAnalysis()

  const [pgnInput, setPgnInput]       = useState('')
  const [pgnError, setPgnError]       = useState(false)
  const [pgnCopied, setPgnCopied]     = useState(false)
  const [fenInput, setFenInput]       = useState('')
  const [fenError, setFenError]       = useState(false)
  const [fenSuccess, setFenSuccess]   = useState(false)
  const [clickSquare, setClickSquare] = useState<string | null>(null)
  const [optionSquares, setOptionSquares] = useState<Record<string, React.CSSProperties>>({})
  const [flipped, setFlipped]         = useState(false)

  // ─── Derive last move for highlight ─────────────────────────────────────
  const lastMoveProp = currentIndex >= 0 ? history[currentIndex]?.uci?.slice(0, 4) : undefined

  // ─── Legal move dots ─────────────────────────────────────────────────────
  function getMoveOptions(square: string): boolean {
    const moves = chess.moves({ square: square as any, verbose: true })
    if (moves.length === 0) { setOptionSquares({}); return false }
    const sq: Record<string, React.CSSProperties> = {}
    moves.forEach(m => {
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
  }

  // ─── Keyboard navigation ─────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) return
      if (['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault()
        e.stopPropagation()
        if (e.key === 'ArrowRight') goNext()
        else if (e.key === 'ArrowLeft') goPrev()
        else if (e.key === 'ArrowUp') goFirst()
        else if (e.key === 'ArrowDown') goLast()
      } else if (e.key.toLowerCase() === 'f') {
        setFlipped(p => !p)
      }
    }
    window.addEventListener('keydown', handler, true)
    return () => window.removeEventListener('keydown', handler, true)
  }, [goNext, goPrev, goFirst, goLast])

  // ─── Board interaction ───────────────────────────────────────────────────
  const handleBoardMove = (src: string, tgt: string, piece: string): boolean => {
    const promo = piece ? piece[1]?.toLowerCase() : 'q'
    const ok    = applyMove(src, tgt, promo)
    if (ok) { setClickSquare(null); setOptionSquares({}) }
    return ok
  }

  const onDragBegin = (_piece: string, sq: string) => {
    setClickSquare(sq)
    getMoveOptions(sq)
  }

  const handleSquareClick = (square: string) => {
    if (!clickSquare) {
      const piece = chess.get(square as any)
      if (piece && piece.color === chess.turn()) {
        setClickSquare(square)
        getMoveOptions(square)
      }
    } else {
      const ok = applyMove(clickSquare, square)
      if (!ok) {
        const piece = chess.get(square as any)
        if (piece && piece.color === chess.turn()) {
          setClickSquare(square)
          getMoveOptions(square)
        } else {
          setClickSquare(null)
          setOptionSquares({})
        }
      } else {
        setClickSquare(null)
        setOptionSquares({})
      }
    }
  }

  // ─── FEN submit ─────────────────────────────────────────────────────
  const handleFenSubmit = () => {
    const trimmed = fenInput.trim()
    if (!trimmed) return
    const ok = loadFen(trimmed)
    if (ok) {
      setFenInput('')
      setFenError(false)
      setFenSuccess(true)
      setTimeout(() => setFenSuccess(false), 2000)
    } else {
      setFenError(true)
      setFenSuccess(false)
    }
  }

  // ─── PGN submit ──────────────────────────────────────────────────────────
  const handlePgnSubmit = () => {
    if (!pgnInput.trim()) return
    const ok = loadPgn(pgnInput)
    if (ok) { setPgnInput(''); setPgnError(false) }
    else    { setPgnError(true) }
  }

  // ─── PGN copy/export ────────────────────────────────────────────────────
  const handleCopyPgn = async () => {
    const pgn = getPgn()
    if (!pgn) return
    try {
      await navigator.clipboard.writeText(pgn)
      setPgnCopied(true)
      setTimeout(() => setPgnCopied(false), 2000)
    } catch {
      // Fallback: select + execCommand for non-secure contexts
      const el = document.createElement('textarea')
      el.value = pgn
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setPgnCopied(true)
      setTimeout(() => setPgnCopied(false), 2000)
    }
  }

  // ─── Eval display ────────────────────────────────────────────────────────
  const currentEvalStr = currentIndex === -1 ? null : history[currentIndex]?.evaluation
  const centipawns     = parseEvalToCentipawns(currentEvalStr)
  const currentBestMove  = currentIndex === -1 ? null  : history[currentIndex]?.bestMove
  const currentPvSan      = currentIndex === -1 ? []    : history[currentIndex]?.pvSan ?? []
  const orientation       = flipped ? 'black' : 'white'

  // ─── Best move arrow ─────────────────────────────────────────────────────
  const bestArrow: [string, string, string][] = (currentBestMove && currentBestMove.length >= 4)
    ? [[currentBestMove.slice(0, 2), currentBestMove.slice(2, 4), '#15781B']]
    : []

  // ─── Live opening name (Lichess Masters DB) ───────────────────────────────────
  const { data: explorerData } = useLichessExplorer(currentFen)
  const openingName = (explorerData as any)?.opening?.name as string | undefined

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-primary-500 hover:text-primary-400 transition-all group"
        >
          <div className="p-1.5 bg-glass border border-glass rounded-lg group-hover:bg-primary-500/20 transition-all">
            <ArrowLeft className="h-4 w-4" />
          </div>
          Dashboard
        </Link>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 px-4 py-1.5 rounded-full">
            <span className={`w-1.5 h-1.5 rounded-full bg-primary-400 ${isEngineRunning ? 'animate-pulse' : 'opacity-50'}`} />
            <span className="text-[10px] font-black text-primary-400 tracking-widest uppercase">Stockfish</span>
            {isEngineRunning && <RefreshCw className="w-3 h-3 animate-spin text-primary-400" />}
          </div>
          <span className="text-[10px] font-black text-muted tracking-widest uppercase bg-glass px-4 py-1.5 rounded-full border border-glass">
            Analysis Board
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: board + engine info */}
        <div className="lg:col-span-8 flex flex-col items-center gap-4 w-full max-w-[640px] mx-auto">
          {/* Board card */}
          <div className="glass-card p-5 w-full relative">
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

            {/* Eval bar + board */}
            <div className="flex items-stretch gap-3 w-full justify-center">
              <EvalBar evaluation={centipawns} orientation={orientation} height={480} />
              <div className="chess-board-container flex-shrink-0">
                <ChessBoard
                  fen={currentFen}
                  lastMove={lastMoveProp}
                  orientation={orientation}
                  boardWidth={480}
                  isDraggable={true}
                  onMove={handleBoardMove}
                  onSquareClick={handleSquareClick}
                  onPieceDragBegin={onDragBegin}
                  customSquareStyles={optionSquares}
                  customArrows={bestArrow}
                />
              </div>
            </div>
          </div>

          {/* Engine info strip — outside board card, no overlap */}
          <div className="glass-card w-full px-5 py-3 flex flex-col gap-2">
            <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-muted">
              <div>
                Eval:{' '}
                <span className="text-primary-400 font-mono">
                  {currentEvalStr ?? (isEngineRunning ? '…' : '0.0')}
                </span>
              </div>
              {currentDepth > 0 && (
                <div className="border-l border-glass pl-4">
                  Depth:{' '}
                  <span className="text-primary-400 font-mono">{currentDepth}</span>
                </div>
              )}
              {currentBestMove && (
                <div className="border-l border-glass pl-4">
                  Best:{' '}
                  <code className="text-main bg-black/20 px-1.5 py-0.5 rounded font-mono text-xs border border-glass/30">
                    {currentBestMove}
                  </code>
                </div>
              )}
            </div>
            {currentPvSan.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar border-t border-glass pt-2">
                <span className="text-[9px] font-black uppercase tracking-widest text-primary-500 shrink-0">PV:</span>
                {currentPvSan.map((san, i) => (
                  <span key={i} className="text-[10px] font-mono text-muted/80 bg-glass/20 px-1.5 py-0.5 rounded border border-glass/30 shrink-0">
                    {san}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Navigation controls */}
          <div className="flex items-center gap-1.5 w-full justify-center">
            {[
              { icon: ChevronFirst, action: goFirst,  title: 'First move (↑)'  },
              { icon: ChevronLeft,  action: goPrev,   title: 'Previous (←)'    },
              { icon: ChevronRight, action: goNext,   title: 'Next (→)'        },
              { icon: ChevronLast,  action: goLast,   title: 'Last move (↓)'   },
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

          {/* Opening name strip — shows live ECO from Lichess Masters DB */}
          {openingName && (
            <div className="w-full flex items-center gap-4 px-5 py-3 rounded-2xl bg-glass border border-primary-500/20 relative overflow-hidden">
              <div className="absolute inset-y-0 left-0 w-1 bg-primary-500 rounded-l-2xl" />
              <div className="p-2 bg-primary-500/10 rounded-lg border border-primary-500/20">
                <Book className="h-4 w-4 text-primary-400" />
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-primary-500/70">Opening</p>
                <p className="text-sm font-black text-main leading-tight">{openingName}</p>
              </div>
            </div>
          )}

          {/* FEN loader */}
          <div className="w-full glass-card p-5 flex flex-col gap-3">
            <h4 className="stats-label">Load Position (FEN)</h4>
            <div className="flex gap-2">
              <input
                type="text"
                className={`input flex-1 font-mono text-xs ${
                  fenError ? 'border-rose-500/60 focus-visible:ring-rose-500/30' :
                  fenSuccess ? 'border-emerald-500/60 focus-visible:ring-emerald-500/30' : ''
                }`}
                placeholder="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
                value={fenInput}
                onChange={e => { setFenInput(e.target.value); setFenError(false); setFenSuccess(false) }}
                onKeyDown={e => e.key === 'Enter' && handleFenSubmit()}
                spellCheck={false}
              />
              <button
                onClick={handleFenSubmit}
                disabled={!fenInput.trim()}
                className="btn-primary px-5 text-xs tracking-widest whitespace-nowrap"
              >
                Load
              </button>
            </div>
            {fenError && (
              <p className="text-rose-400 text-xs font-bold tracking-wide">
                Invalid FEN — check piece placement, active color, and move counters.
              </p>
            )}
            {fenSuccess && (
              <p className="text-emerald-400 text-xs font-bold tracking-wide">
                Position loaded ✓
              </p>
            )}
          </div>

          {/* PGN loader */}
          <div className="w-full glass-card p-5 flex flex-col gap-3">
            <h4 className="stats-label">Import / Export PGN</h4>
            <textarea
              className={`input font-mono text-xs h-28 resize-none custom-scrollbar ${
                pgnError ? 'border-rose-500/50 focus-visible:ring-rose-500/30' : ''
              }`}
              placeholder="Paste PGN here…"
              value={pgnInput}
              onChange={e => { setPgnInput(e.target.value); setPgnError(false) }}
            />
            {pgnError && (
              <p className="text-rose-400 text-xs font-bold tracking-wide">
                Invalid PGN — could not parse.
              </p>
            )}
            <div className="flex items-center justify-between gap-3">
              <button
                onClick={handleCopyPgn}
                disabled={history.length === 0}
                className={`btn-outline px-5 py-2.5 text-xs tracking-widest ${
                  pgnCopied ? 'border-emerald-500/40 text-emerald-400' : ''
                }`}
              >
                {pgnCopied ? '✓ Copied!' : 'Copy PGN'}
              </button>
              <button
                onClick={handlePgnSubmit}
                disabled={!pgnInput.trim()}
                className="btn-primary px-5 py-2.5 text-xs tracking-widest flex items-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Parse & Load
              </button>
            </div>
          </div>
        </div>

        {/* Right: move timeline — full-width below board on mobile, sidebar on desktop */}
        <div className="lg:col-span-4 min-h-[400px] lg:h-[800px]">
          <LocalMoveTimeline
            history={history}
            currentIndex={currentIndex}
            goToMove={goToMove}
          />
        </div>
      </div>
    </div>
  )
}
