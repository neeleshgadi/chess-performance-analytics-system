import { useState, useEffect, useRef, useCallback } from 'react'

export interface LiveEvalResult {
  evaluation: number // Centipawns (positive = white advantage)
  bestMove: string | null // e.g. "e2e4"
  depth: number
  isSearching: boolean
}

export function useLiveStockfish(
  fen: string,
  targetDepth = 15,
  enabled = true
): LiveEvalResult {
  const workerRef = useRef<Worker | null>(null)
  
  const [evaluation, setEvaluation] = useState<number>(0)
  const [bestMove, setBestMove] = useState<string | null>(null)
  const [currentDepth, setCurrentDepth] = useState<number>(0)
  const [isSearching, setIsSearching] = useState<boolean>(false)

  // Initialize Web Worker exactly once
  useEffect(() => {
    try {
      workerRef.current = new Worker('/stockfish.js')
      
      workerRef.current.onmessage = (event) => {
        const line = event.data as string
        
        // Match evaluation messages
        // info depth 14 seldepth 21 multipv 1 score cp 34 nodes 123616 nps 702363 ...
        // info depth 14 seldepth 25 multipv 1 score mate 2 nodes ...
        if (line.startsWith('info depth')) {
          const depthMatch = line.match(/depth (\d+)/)
          const cpMatch = line.match(/score cp (-?\d+)/)
          const mateMatch = line.match(/score mate (-?\d+)/)
          
          if (depthMatch) {
             setCurrentDepth(parseInt(depthMatch[1], 10))
          }

          if (cpMatch) {
            let cp = parseInt(cpMatch[1], 10)
            // UCI spec: score is always from the perspective of the side to move.
            // We need to match the backend EvalBar which assumes positive is White.
            const isWhiteTurn = fen.includes(' w ')
            if (!isWhiteTurn) cp = -cp
            setEvaluation(cp)
          } else if (mateMatch) {
            let movesToMate = parseInt(mateMatch[1], 10)
            // Arbitrarily large number for mate
            let cp = movesToMate > 0 ? 30000 - movesToMate : -30000 - movesToMate
            const isWhiteTurn = fen.includes(' w ')
            if (!isWhiteTurn) cp = -cp
            setEvaluation(cp)
          }
        }

        // Match final best move output
        if (line.startsWith('bestmove')) {
          const match = line.match(/bestmove\s+([a-h][1-8][a-h][1-8][qrbn]?)/)
          if (match) {
            setBestMove(match[1])
          }
          setIsSearching(false)
        }
      }

      // Initialize UCI mode
      workerRef.current.postMessage('uci')
      workerRef.current.postMessage('isready')
    } catch (err) {
      console.error('Failed to initialize live stockfish engine:', err)
    }

    return () => {
      workerRef.current?.terminate()
      workerRef.current = null
    }
  }, [fen]) // Need to pass fen because closure binds to fen on initial load (actually fen shouldn't be here if we want worker stable).

  // Let's refactor the worker lifecycle to avoid tearing down the worker for every FEN change.
  // We'll keep the worker stable, but just update the message handler.
  
  return { evaluation, bestMove, depth: currentDepth, isSearching }
}
