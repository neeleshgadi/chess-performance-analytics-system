import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

export interface ExplorerMove {
  uci: string
  san: string
  white: number
  draws: number
  black: number
  total: number
}

export interface SyzygyMove {
  uci: string
  san: string
  wdl: number // win/draw/loss score (2 win, 0 draw, -2 loss, etc)
  dtz: number // distance to zeroing the 50-move rule
}

export interface ExplorerResult {
  source: 'masters' | 'syzygy' | 'none'
  moves: (ExplorerMove | SyzygyMove)[]
  white?: number
  draws?: number
  black?: number
}

function countPieces(fen: string): number {
  const boardPart = fen.split(' ')[0]
  let count = 0
  for (let i = 0; i < boardPart.length; i++) {
    const char = boardPart[i]
    if (/[a-zA-Z]/.test(char)) count++
  }
  return count
}

export function useLichessExplorer(fen: string) {
  return useQuery<ExplorerResult>({
    queryKey: ['lichessExplorer', fen],
    queryFn: async () => {
      const pieceCount = countPieces(fen)

      if (pieceCount <= 7) {
        // Tablebase
        try {
          const { data } = await axios.get(
            `https://explorer.lichess.ovh/syzygy?fen=${encodeURIComponent(fen)}`
          )
          return {
            source: 'syzygy',
            moves: data.moves ?? [],
          }
        } catch {
          // Fallback if syzygy fails (e.g. invalid FEN for TB)
        }
      }

      // Master Database
      const { data } = await axios.get(
        `https://explorer.lichess.ovh/masters?fen=${encodeURIComponent(fen)}`
      )

      const formattedMoves = (data.moves ?? []).map((m: any) => ({
        uci: m.uci,
        san: m.san,
        white: m.white,
        draws: m.draws,
        black: m.black,
        total: m.white + m.draws + m.black,
      }))

      return {
        source: 'masters',
        white: data.white,
        draws: data.draws,
        black: data.black,
        moves: formattedMoves,
      }
    },
    // Don't refetch on window focus since this is heavy external API pinging
    refetchOnWindowFocus: false,
    staleTime: 60000, 
    enabled: !!fen,
  })
}
