import { useState, useEffect, useRef } from 'react'
import { classifyMoveSophisticated } from '../lib/utils'
import { MoveClassification } from '@chess-analytics/shared-types'

export interface LiveEvalResult {
  evaluation: number
  bestMove: string | null
  depth: number
  isSearching: boolean
  classification: MoveClassification | null
  principalVariation: string[]
}

export function useLiveStockfish(
  fen: string,
  targetDepth = 15,
  enabled = true,
  baseEval?: number
): LiveEvalResult {
  const workerRef  = useRef<Worker | null>(null)
  const fenRef     = useRef(fen)
  const baseEvalRef = useRef(baseEval)

  const [evaluation, setEvaluation]           = useState(0)
  const [secondaryEval, setSecondaryEval]     = useState<number | undefined>(undefined)
  const [bestMove, setBestMove]               = useState<string | null>(null)
  const [currentDepth, setCurrentDepth]       = useState(0)
  const [isSearching, setIsSearching]         = useState(false)
  const [classification, setClassification]   = useState<MoveClassification | null>(null)
  const [principalVariation, setPrincipalVariation] = useState<string[]>([])

  useEffect(() => { fenRef.current = fen },         [fen])
  useEffect(() => { baseEvalRef.current = baseEval }, [baseEval])

  // ─── Worker init (once) ──────────────────────────────────────────────────
  useEffect(() => {
    try {
      workerRef.current = new Worker('/stockfish.js')

      workerRef.current.onmessage = (event: MessageEvent) => {
        const line = event.data as string

        if (line.startsWith('info depth')) {
          const depthMatch = line.match(/depth (\d+)/)
          const cpMatch    = line.match(/score cp (-?\d+)/)
          const mateMatch  = line.match(/score mate (-?\d+)/)
          const pvMatch    = line.match(/ pv (.+)/)

          if (depthMatch) setCurrentDepth(parseInt(depthMatch[1], 10))

          if (pvMatch) {
            const pv = pvMatch[1].trim().split(' ')
            setPrincipalVariation(pv)
            setBestMove(pv[0])
          }

          // Correct active-color check — never use .includes(' w ')
          const isWhiteTurn = fenRef.current.split(' ')[1] === 'w'

          const multipvMatch = line.match(/multipv (\d+)/)
          const multipv = multipvMatch ? parseInt(multipvMatch[1], 10) : 1

          let cp = 0
          if (cpMatch) {
            cp = parseInt(cpMatch[1], 10)
            if (!isWhiteTurn) cp = -cp
          } else if (mateMatch) {
            const m = parseInt(mateMatch[1], 10)
            cp = m > 0 ? 30000 - m : -30000 - Math.abs(m)
            if (!isWhiteTurn) cp = -cp
          }

          if (multipv === 2) {
            setSecondaryEval(cp)
          } else {
            setEvaluation(cp)
            if (baseEvalRef.current !== undefined) {
              // Perspective adjustment: classifyMoveSophisticated expects perspective of the MOVING side
              // When analyzing position N, the perspective is usually the side to move (current turn)
              // But we want to classify the move that LED to this position.
              // So the "moved side" is the OPPOSITE of isWhiteTurn.
              const movedSideIsWhite = !isWhiteTurn
              const evalMovingSide = movedSideIsWhite ? cp : -cp
              const prevEvalMovingSide = movedSideIsWhite ? baseEvalRef.current : -baseEvalRef.current
              const secondBestMovingSide = secondaryEval !== undefined 
                ? (movedSideIsWhite ? secondaryEval : -secondaryEval)
                : undefined

              setClassification(classifyMoveSophisticated({
                currentEval: evalMovingSide,
                prevEval: prevEvalMovingSide,
                secondBestEval: secondBestMovingSide,
                // These are unavailable in the live context without extra props
                isSacrifice: false
              }))
            }
          }
        }

        if (line.startsWith('bestmove')) {
          const match = line.match(/bestmove\s+([a-h][1-8][a-h][1-8][qrbn]?)/)
          if (match) setBestMove(match[1])
          setIsSearching(false)
        }
      }

      workerRef.current.postMessage('uci')
      workerRef.current.postMessage('isready')
    } catch (err) {
      console.error('Failed to initialize live Stockfish engine:', err)
    }

    return () => {
      workerRef.current?.terminate()
      workerRef.current = null
    }
  }, [])

  // ─── Re-run analysis whenever fen / depth / enabled changes ─────────────
  useEffect(() => {
    if (!workerRef.current || !enabled) {
      // Stop engine when disabled — don't just return
      if (!enabled && workerRef.current) {
        workerRef.current.postMessage('stop')
      }
      setIsSearching(false)
      return
    }

    setIsSearching(true)
    setBestMove(null)
    setClassification(null)
    setPrincipalVariation([])

    workerRef.current.postMessage('stop')
    workerRef.current.postMessage('ucinewgame')   // clear hash table
    workerRef.current.postMessage('setoption name MultiPV value 2')
    workerRef.current.postMessage(`position fen ${fen}`)
    workerRef.current.postMessage(`go depth ${targetDepth}`)
  }, [fen, targetDepth, enabled])

  return {
    evaluation,
    bestMove,
    depth: currentDepth,
    isSearching,
    classification,
    principalVariation,
  }
}
