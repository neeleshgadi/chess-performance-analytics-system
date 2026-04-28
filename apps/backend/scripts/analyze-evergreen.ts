/**
 * Parse and analyze the Evergreen Game (Anderssen vs Dufresne, 1852)
 * using the backend's PGN parser and Stockfish engine.
 */
import { Chess } from 'chess.js'
import { PgnParserService } from './src/services/pgn-parser.js'
import { StockfishEngineService } from './src/services/stockfish-engine.js'

const PGN = `[Event "Berlin"]
[Site "Berlin GER"]
[Date "1852.07.24"]
[Round "1"]
[White "Adolf Anderssen"]
[Black "Jean Dufresne"]
[Result "1-0"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4 5. c3 Ba5 6. d4 exd4 7. O-O d3
8. Qb3 Qf6 9. e5 Qg6 10. Re1 Nge7 11. Ba3 b5 12. Qxb5 Rb8 13. Qa4 Bb6
14. Nbd2 Bb7 15. Ne4 Qf5 16. Bxd3 Qh5 17. Nf6+ gxf6 18. exf6 Rg8
19. Rad1 Qxf3 20. Rxe7+ Nxe7 21. Qxd7+ Kxd7 22. Bf5+ Ke8 23. Bd7+ Kf8
24. Bxe7# 1-0`

import {
  classifyMove,
  calculateExpectedPointLoss,
  calculateMaterial,
} from './src/services/chess-intelligence.js'
import { MoveClassification } from '@prisma/client'

const LABELS: Record<string, string> = {
  BRILLIANT: '‼️  Brilliant',
  GREAT: '❕ Great',
  BEST: '⭐ Best',
  BOOK: '📖 Book',
  MISS: '❌ Miss',
  EXCELLENT: '✅ Excellent',
  GOOD: '👍 Good',
  INACCURACY: '⚠️  Inaccuracy',
  MISTAKE: '❌ Mistake',
  BLUNDER: '💀 Blunder',
}

function formatScore(score: number): string {
  if (score >= 29000) return 'Mate(W)'
  if (score <= -29000) return 'Mate(B)'
  return (score >= 0 ? '+' : '') + (score / 100).toFixed(2)
}

async function main() {
  console.log('═'.repeat(60))
  console.log('  THE EVERGREEN GAME — Anderssen vs Dufresne, Berlin 1852')
  console.log('═'.repeat(60))

  // ── Parse PGN ────────────────────────────────────────────────
  console.log('\n📖 Parsing PGN...')
  const parser = new PgnParserService()
  const parsed = await parser.parsePgn(PGN)

  if (!parsed.isValid) {
    console.error('PGN parse failed:', parsed.errors)
    process.exit(1)
  }

  console.log(`✓ ${parsed.moves.length} moves parsed`)
  console.log(`  White : ${parsed.headers.White}`)
  console.log(`  Black : ${parsed.headers.Black}`)
  console.log(`  Result: ${parsed.result}`)

  // ── Initialize engine ────────────────────────────────────────
  console.log('\n♟  Initializing Stockfish engine...')
  const engine = new StockfishEngineService()

  try {
    await engine.initialize()
    console.log('✓ Engine ready\n')
  } catch (err: any) {
    console.warn(`⚠️  Stockfish initialization failed: ${err.message}\n`)
    console.log('Showing parse results only.\n')
    console.log('Moves:', parsed.moves.map(m => m.san).join(' '))
    process.exit(0)
  }

  // ── Evaluate each position ───────────────────────────────────
  console.log(
    'Move'.padEnd(8) +
      'SAN'.padEnd(10) +
      'Score'.padEnd(12) +
      'CPL'.padEnd(8) +
      'Classification'
  )
  console.log('─'.repeat(58))

  const chess = new Chess()
  let prevScore: number | null = null

  type Row = {
    moveNum: number
    color: string
    san: string
    score: number
    cpl: number
    cls: string
  }
  const rows: Row[] = []

  let previousMoveClassification: MoveClassification | null = null

  for (let i = 0; i < parsed.moves.length; i++) {
    const move = parsed.moves[i]
    const moveNum = Math.floor(i / 2) + 1
    const color = i % 2 === 0 ? 'W' : 'B'
    const colorStr = color === 'W' ? 'white' : 'black'

    const fenBefore = chess.fen()
    chess.move(move.san)
    const fenAfter = chess.fen()

    let score = 0
    let deltaE = 0
    let cls = 'GOOD'

    try {
      // Evaluate with MultiPV to detect "Great" moves
      const resBefore = await engine.evaluatePosition(fenBefore, 2)
      const resAfter = await engine.evaluatePosition(fenAfter)
      score = resAfter.evaluation.score

      deltaE = calculateExpectedPointLoss(
        resBefore.evaluation.score,
        resAfter.evaluation.score,
        colorStr
      )

      // Detect Sacrifice
      const matBefore = calculateMaterial(fenBefore)
      const matAfter = calculateMaterial(fenAfter)
      const materialDiff = matAfter - matBefore
      const isSacrifice = color === 'W' ? materialDiff < -1 : materialDiff > 1

      // Second best move delta
      let secondBestDeltaE = 0
      if (resBefore.topMoves && resBefore.topMoves.length > 1) {
        secondBestDeltaE = calculateExpectedPointLoss(
          resBefore.evaluation.score,
          resBefore.topMoves[1].score,
          colorStr
        )
      }

      // Classification
      const classification = classifyMove(deltaE, {
        isBest: move.san === resBefore.evaluation.bestMove,
        isBook: false,
        secondBestDeltaE,
        isSacrifice,
        elo: 2500, // Grandmaster level for Evergreen
      })

      // Miss Logic
      let finalCls = classification
      if (
        (previousMoveClassification === MoveClassification.BLUNDER ||
          previousMoveClassification === MoveClassification.MISTAKE) &&
        (classification === MoveClassification.BLUNDER ||
          classification === MoveClassification.MISTAKE)
      ) {
        finalCls = MoveClassification.MISS
      }

      cls = finalCls
      previousMoveClassification = finalCls
    } catch (err) {
      score = chess.isCheckmate() ? (color === 'W' ? 30000 : -30000) : 0
      cls = 'GOOD'
    }

    const label = `${moveNum}${color === 'W' ? '.' : '...'}`
    console.log(
      label.padEnd(8) +
        move.san.padEnd(10) +
        formatScore(score).padEnd(12) +
        (deltaE > 0 ? (deltaE * 100).toFixed(0) : '-').padEnd(8) +
        (LABELS[cls] ?? cls)
    )

    rows.push({ moveNum, color, san: move.san, score, cpl: deltaE * 100, cls })
  }

  // ── Summary ──────────────────────────────────────────────────
  console.log('\n' + '═'.repeat(60))
  console.log('  SUMMARY')
  console.log('═'.repeat(60))

  for (const side of ['W', 'B'] as const) {
    const name = side === 'W' ? parsed.headers.White : parsed.headers.Black
    const moves = rows.filter(r => r.color === side && r.cpl > 0)
    const avgCpl = moves.length
      ? (moves.reduce((s, m) => s + m.cpl, 0) / moves.length).toFixed(1)
      : 'N/A'

    console.log(`\n${side === 'W' ? '⬜' : '⬛'} ${name}`)
    console.log(`  Avg centipawn loss : ${avgCpl}`)

    const cats = [
      'BRILLIANT',
      'GREAT',
      'BEST',
      'BOOK',
      'MISS',
      'EXCELLENT',
      'GOOD',
      'INACCURACY',
      'MISTAKE',
      'BLUNDER',
    ]
    for (const cat of cats) {
      const count = rows.filter(r => r.color === side && r.cls === cat).length
      if (count > 0) {
        console.log(`  ${LABELS[cat].padEnd(18)} : ${count}`)
      }
    }
  }

  const worst = [...rows]
    .filter(r => r.cpl > 0)
    .sort((a, b) => b.cpl - a.cpl)
    .slice(0, 3)
  if (worst.length) {
    console.log('\nBiggest mistakes:')
    for (const m of worst) {
      console.log(
        `  ${m.moveNum}${m.color === 'W' ? '.' : '...'} ${m.san.padEnd(8)} ${m.cpl.toFixed(0)} cp lost`
      )
    }
  }

  console.log('\n' + '═'.repeat(60))
  await engine.terminate()
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
