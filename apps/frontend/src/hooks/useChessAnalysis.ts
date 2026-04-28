import { useState, useRef, useEffect, useCallback } from 'react'
import { Chess, type Color, type PieceSymbol } from 'chess.js'
import { classifyMoveSophisticated } from '../lib/utils'
import { MoveClassification } from '@chess-analytics/shared-types'

export interface HistoryNode {
  san: string
  uci: string
  fen: string
  from: string
  to: string
  evaluation: string | null
  bestMove: string | null
  pv: string[]      // raw UCI moves (for engine use)
  pvSan: string[]   // human-readable SAN moves (for display)
  classification: MoveClassification | null
  secondaryEval?: number
  isSacrifice?: boolean
  wasInCheck?: boolean
}

export function useChessAnalysis() {
  const [chess] = useState(() => new Chess())
  const [history, setHistory] = useState<HistoryNode[]>([])
  const [currentIndex, setCurrentIndex] = useState(-1)
  const [isEngineRunning, setIsEngineRunning] = useState(false)
  const [currentDepth, setCurrentDepth] = useState(0)

  const engineRef = useRef<Worker | null>(null)
  const currentIndexRef = useRef(-1)
  const historyRef = useRef<HistoryNode[]>([])
  const isEngineRunningRef = useRef(false)
  const hasInitializedRef = useRef(false)

  // Keep refs in sync
  useEffect(() => { currentIndexRef.current = currentIndex }, [currentIndex])
  useEffect(() => { historyRef.current = history }, [history])

  // ─── UCI → SAN conversion using a temp Chess instance ───────────────────
  const uciToSan = useCallback((uci: string, fen: string): string => {
    const from = uci.slice(0, 2)
    const to = uci.slice(2, 4)
    const promo = uci[4] || undefined
    try {
      const temp = new Chess(fen)
      const result = temp.move({ from, to, promotion: promo })
      return result ? result.san : uci
    } catch {
      return uci
    }
  }, [])

  // ─── Engine analysis request — no stale closure because uses refs ────────
  const requestEngineAnalysis = useCallback((index: number, fen: string) => {
    if (!engineRef.current) return

    if (isEngineRunningRef.current) {
      engineRef.current.postMessage('stop')
    }

    isEngineRunningRef.current = true
    setIsEngineRunning(true)

    const fenToEvaluate = index === -1 ? 'startpos' : fen

    engineRef.current.postMessage('ucinewgame')
    engineRef.current.postMessage('setoption name MultiPV value 2')
    engineRef.current.postMessage(`position fen ${fenToEvaluate}`)
    engineRef.current.postMessage('go depth 20')
  }, []) // stable — no state deps

  // ─── Stockfish Web Worker init ───────────────────────────────────────────
  useEffect(() => {
    try {
      engineRef.current = new Worker('/stockfish.js')

      engineRef.current.onmessage = (e: MessageEvent) => {
        const msg = e.data as string

        if (msg.startsWith('info depth')) {
          const depthMatch = msg.match(/info depth (\d+)/)
          const cpMatch   = msg.match(/score cp (-?\d+)/)
          const mateMatch = msg.match(/score mate (-?\d+)/)
          const pvMatch   = msg.match(/ pv (.+)/)

          if (depthMatch) setCurrentDepth(parseInt(depthMatch[1], 10))
          if (!pvMatch) return

          const pvUci   = pvMatch[1].trim().split(' ')
          const bestUci = pvUci[0]

          const cIdx = currentIndexRef.current
          const currentFen =
            cIdx === -1
              ? 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
              : historyRef.current[cIdx]?.fen

          if (!currentFen) return

          const bestSan = uciToSan(bestUci, currentFen)

          // Correct sign: centipawns are always from white's perspective
          const isBlackToMove = currentFen.split(' ')[1] === 'b'

          let scoreDisplay: string | null = null
          if (mateMatch) {
            scoreDisplay = `#${mateMatch[1]}`
          } else if (cpMatch) {
            const cp = parseInt(cpMatch[1], 10)
            const adjusted = isBlackToMove ? -cp : cp
            scoreDisplay =
              adjusted > 0
                ? `+${(adjusted / 100).toFixed(1)}`
                : (adjusted / 100).toFixed(1)
          }

          if (cIdx >= 0) {
            setHistory(prev => {
              const next = [...prev]
              const node = next[cIdx]
              if (node) {
                const multipvMatch = msg.match(/multipv (\d+)/)
                const multipv = multipvMatch ? parseInt(multipvMatch[1], 10) : 1

                let currentCp = 0
                if (cpMatch) {
                  currentCp = parseInt(cpMatch[1], 10)
                } else if (mateMatch) {
                  const m = parseInt(mateMatch[1], 10)
                  currentCp = m > 0 ? 30000 - m : -30000 - Math.abs(m)
                }

                // Update secondary eval if this is PV2
                if (multipv === 2) {
                  next[cIdx] = { ...node, secondaryEval: currentCp }
                  return next
                }

                // Classification logic for PV1
                const prevNode = cIdx > 0 ? next[cIdx - 1] : null
                let prevCp = 20 // Default slight white edge
                if (prevNode?.evaluation && !prevNode.evaluation.startsWith('#')) {
                  const prevVal = parseFloat(prevNode.evaluation) * 100
                  const prevWasBlack = (cIdx - 1) % 2 === 1
                  prevCp = prevWasBlack ? -prevVal : prevVal
                } else if (prevNode?.evaluation?.startsWith('#')) {
                  const m = parseInt(prevNode.evaluation.slice(1), 10)
                  prevCp = (cIdx - 1) % 2 === 1 
                    ? (m > 0 ? -30000 + m : 30000 - Math.abs(m))
                    : (m > 0 ? 30000 - m : -30000 - Math.abs(m))
                }

                // Perspective adjustment: classifyMoveSophisticated expects perspective of the MOVING side
                const movedSideIsWhite = !isBlackToMove
                const evalMovingSide = movedSideIsWhite ? currentCp : -currentCp
                const prevEvalMovingSide = movedSideIsWhite ? prevCp : -prevCp
                const secondBestMovingSide = node.secondaryEval !== undefined 
                  ? (movedSideIsWhite ? node.secondaryEval : -node.secondaryEval)
                  : undefined

                const moveClassification = classifyMoveSophisticated({
                  currentEval: evalMovingSide,
                  prevEval: prevEvalMovingSide,
                  secondBestEval: secondBestMovingSide,
                  isSacrifice: node.isSacrifice,
                  wasInCheck: node.wasInCheck
                })

                // Convert PV UCI → SAN for human-readable display
                const pvSan: string[] = []
                try {
                  const tempPv = new Chess(currentFen)
                  for (const uci of pvUci.slice(0, 8)) {
                    const m = tempPv.move({ from: uci.slice(0,2), to: uci.slice(2,4), promotion: uci[4] || undefined })
                    if (!m) break
                    pvSan.push(m.san)
                  }
                } catch { /* ignore */ }

                next[cIdx] = {
                  ...node,
                  evaluation: scoreDisplay,
                  bestMove: bestSan,
                  pv: pvUci,
                  pvSan,
                  classification: moveClassification
                }
              }
              return next
            })
          }
        }

        if (msg.startsWith('bestmove')) {
          isEngineRunningRef.current = false
          setIsEngineRunning(false)
        }
      }

      engineRef.current.postMessage('uci')
      engineRef.current.postMessage('isready')
    } catch (err) {
      console.error('Failed to initialize Stockfish worker:', err)
    }

    return () => {
      engineRef.current?.terminate()
      engineRef.current = null
    }
  }, [uciToSan])

  // ─── One-shot startup analysis ───────────────────────────────────────────
  useEffect(() => {
    if (!hasInitializedRef.current) {
      hasInitializedRef.current = true
      requestEngineAnalysis(
        -1,
        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
      )
    }
  }, [requestEngineAnalysis])

  // ─── Core navigation ─────────────────────────────────────────────────────
  const goToMove = useCallback(
    (index: number) => {
      const clamped = Math.max(-1, Math.min(historyRef.current.length - 1, index))
      setCurrentIndex(clamped)
      currentIndexRef.current = clamped

      if (clamped === -1) {
        chess.reset()
        requestEngineAnalysis(
          -1,
          'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
        )
      } else {
        const fen = historyRef.current[clamped].fen
        chess.load(fen)
        requestEngineAnalysis(clamped, fen)
      }
    },
    [chess, requestEngineAnalysis]
  )

  // All use refs so they never go stale
  const goFirst = useCallback(() => goToMove(-1), [goToMove])
  const goPrev  = useCallback(() => goToMove(currentIndexRef.current - 1), [goToMove])
  const goNext  = useCallback(() => goToMove(currentIndexRef.current + 1), [goToMove])
  const goLast  = useCallback(() => goToMove(historyRef.current.length - 1), [goToMove])

  // ─── Make a move (click or drag) ─────────────────────────────────────────
  const applyMove = useCallback(
    (from: string, to: string, promotion = 'q'): boolean => {
      try {
        // Truncate future moves if branching mid-game
        let base = historyRef.current
        if (currentIndexRef.current < base.length - 1) {
          base = base.slice(0, currentIndexRef.current + 1)
        }

        const baseFen =
          currentIndexRef.current === -1
            ? 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
            : base[currentIndexRef.current].fen

        chess.load(baseFen)
        
        // Simplified sacrifice detection:
        // A move is a potential sacrifice if the moving side was not in check,
        // and after the move, a piece of ours is hanging (attacked by lower value or undefended).
        const wasInCheck = chess.isCheck()
        const movedPiece = chess.get(from as any)
        
        const result = chess.move({ from, to, promotion })
        if (!result) return false
        
        // Temporarily check board after move for hanging pieces
        const boardAfter = new Chess(chess.fen())
        const pieceValues: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }
        
        // Basic heuristic: if we moved into a square where we can be captured by a pawn/piece, 
        // and we didn't capture something equal/greater, it might be a sacrifice.
        const targetPieceVal = result.captured ? pieceValues[result.captured as PieceSymbol] : 0
        const movedPieceVal = movedPiece ? pieceValues[movedPiece.type] : 0
        
        // Check if the target square is attacked by opponent
        const opponentColor: Color = (movedPiece?.color === 'w' ? 'b' : 'w')
        const isAttacked = boardAfter.attackers(to as any, opponentColor).length > 0
        const isSacrifice = isAttacked && movedPieceVal > targetPieceVal && movedPieceVal >= 3

        const node: HistoryNode = {
          san: result.san,
          uci: from + to + (promotion || ''),
          fen: chess.fen(),
          from,
          to,
          evaluation: null,
          bestMove: null,
          pv: [],
          pvSan: [],
          classification: null,
          isSacrifice,
          wasInCheck
        }

        const newHistory = [...base, node]
        setHistory(newHistory)
        historyRef.current = newHistory

        const newIndex = newHistory.length - 1
        setCurrentIndex(newIndex)
        currentIndexRef.current = newIndex
        requestEngineAnalysis(newIndex, node.fen)

        return true
      } catch {
        return false
      }
    },
    [chess, requestEngineAnalysis]
  )

  // ─── PGN loader ──────────────────────────────────────────────────────────
  const loadPgn = useCallback(
    (pgnText: string): boolean => {
      try {
        const temp = new Chess()
        temp.loadPgn(pgnText)
        const moves = temp.history({ verbose: true })

        chess.reset()
        const newHistory: HistoryNode[] = []

        for (const m of moves) {
          chess.move(m.san)
          newHistory.push({
            san: m.san,
            uci: m.from + m.to + (m.promotion || ''),
            fen: chess.fen(),
            from: m.from,
            to: m.to,
            evaluation: null,
            bestMove: null,
            pv: [],
            pvSan: [],
            classification: null
          })
        }

        setHistory(newHistory)
        historyRef.current = newHistory

        const lastIdx = newHistory.length - 1
        setCurrentIndex(lastIdx)
        currentIndexRef.current = lastIdx

        if (lastIdx >= 0) {
          const fen = newHistory[lastIdx].fen
          chess.load(fen)
          requestEngineAnalysis(lastIdx, fen)
        }

        return true
      } catch (e) {
        console.error('Invalid PGN', e)
        return false
      }
    },
    [chess, requestEngineAnalysis]
  )

  // ─── FEN loader ──────────────────────────────────────────────────────────
  const loadFen = useCallback(
    (fenText: string): boolean => {
      try {
        // Validate by constructing a Chess instance from the FEN
        const temp = new Chess(fenText.trim())
        // If we get here, the FEN is valid
        chess.load(temp.fen())

        // Reset history — FEN has no move history
        setHistory([])
        historyRef.current = []
        setCurrentIndex(-1)
        currentIndexRef.current = -1

        // Analyse the new position immediately
        requestEngineAnalysis(-1, temp.fen())
        return true
      } catch {
        return false
      }
    },
    [chess, requestEngineAnalysis]
  )

  // ─── PGN exporter ────────────────────────────────────────────────────────
  // Replays history through a fresh instance so navigation state doesn't
  // corrupt output (chess is mutated by goToMove/chess.load).
  const getPgn = useCallback((): string => {
    const temp = new Chess()
    for (const node of historyRef.current) {
      try { temp.move(node.san) } catch { break }
    }
    return temp.pgn()
  }, [])

  const currentFen =
    currentIndex === -1
      ? 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
      : history[currentIndex]?.fen ??
        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'

  return {
    chess,
    history,
    currentIndex,
    isEngineRunning,
    currentDepth,
    currentFen,
    goToMove,
    goFirst,
    goPrev,
    goNext,
    goLast,
    applyMove,
    loadPgn,
    loadFen,
    getPgn,
  }
}
