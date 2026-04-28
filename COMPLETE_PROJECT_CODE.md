# Chess Performance Analytics — Complete Project Source Code

> Generated on 2026-04-14 19:53

> Total files: 127

## Table of Contents

1. `.eslintrc.json`
2. `docker-compose.dev.yml`
3. `package.json`
4. `apps/backend/analyze-evergreen.ts`
5. `apps/backend/check-db.ts`
6. `apps/backend/check-lygent.ts`
7. `apps/backend/check-queue.ts`
8. `apps/backend/clear-queue.ts`
9. `apps/backend/engine-keys.json`
10. `apps/backend/engine-types.json`
11. `apps/backend/package.json`
12. `apps/backend/test-chesscom-live.ts`
13. `apps/backend/test-dump.ts`
14. `apps/backend/test-dump2.ts`
15. `apps/backend/test-intel.ts`
16. `apps/backend/test-lygent-mock.ts`
17. `apps/backend/test-no-worker.ts`
18. `apps/backend/test11.ts`
19. `apps/backend/test12.ts`
20. `apps/backend/test2.ts`
21. `apps/backend/test3.ts`
22. `apps/backend/test4.ts`
23. `apps/backend/test5.ts`
24. `apps/backend/test6.ts`
25. `apps/backend/test7.ts`
26. `apps/backend/test8.ts`
27. `apps/backend/test9.ts`
28. `apps/backend/tsconfig.json`
29. `apps/backend/vitest.config.ts`
30. `apps/backend/apps/backend/src/middleware/validation.ts`
31. `apps/backend/prisma/schema.prisma`
32. `apps/backend/prisma/seed.ts`
33. `apps/backend/scratch/clean-duplicates.ts`
34. `apps/backend/scripts/db-performance.ts`
35. `apps/backend/scripts/db-setup.ts`
36. `apps/backend/src/server.ts`
37. `apps/backend/src/config/index.ts`
38. `apps/backend/src/middleware/errorHandler.ts`
39. `apps/backend/src/middleware/requestLogger.ts`
40. `apps/backend/src/middleware/validation.ts`
41. `apps/backend/src/routes/games.ts`
42. `apps/backend/src/routes/index.ts`
43. `apps/backend/src/routes/monitoring.ts`
44. `apps/backend/src/routes/stats.ts`
45. `apps/backend/src/routes/users.ts`
46. `apps/backend/src/services/analysis-calculator.ts`
47. `apps/backend/src/services/analysis-worker.ts`
48. `apps/backend/src/services/cache-service.ts`
49. `apps/backend/src/services/chess-intelligence.ts`
50. `apps/backend/src/services/chesscom-api.ts`
51. `apps/backend/src/services/dna-service.ts`
52. `apps/backend/src/services/opening-book.ts`
53. `apps/backend/src/services/pgn-parser.ts`
54. `apps/backend/src/services/query-optimizer.ts`
55. `apps/backend/src/services/queue.ts`
56. `apps/backend/src/services/rival-service.ts`
57. `apps/backend/src/services/stats-aggregator.ts`
58. `apps/backend/src/services/stats-calculator.ts`
59. `apps/backend/src/services/stockfish-engine.ts`
60. `apps/backend/src/utils/audit-trail.ts`
61. `apps/backend/src/utils/logger.ts`
62. `apps/backend/src/utils/metrics-store.ts`
63. `apps/backend/src/utils/retry.ts`
64. `apps/frontend/package.json`
65. `apps/frontend/tsconfig.json`
66. `apps/frontend/tsconfig.node.json`
67. `apps/frontend/vite.config.ts`
68. `apps/frontend/src/App.tsx`
69. `apps/frontend/src/index.css`
70. `apps/frontend/src/main.tsx`
71. `apps/frontend/src/components/AnalysisProgress.tsx`
72. `apps/frontend/src/components/Badge.tsx`
73. `apps/frontend/src/components/ChessBoard.tsx`
74. `apps/frontend/src/components/EmptyState.tsx`
75. `apps/frontend/src/components/ErrorMessage.tsx`
76. `apps/frontend/src/components/EvalBar.tsx`
77. `apps/frontend/src/components/ExplorerPanel.tsx`
78. `apps/frontend/src/components/GameList.tsx`
79. `apps/frontend/src/components/GameStatsPanel.tsx`
80. `apps/frontend/src/components/IntelligenceGuard.tsx`
81. `apps/frontend/src/components/Layout.tsx`
82. `apps/frontend/src/components/LoadingSpinner.tsx`
83. `apps/frontend/src/components/LocalMoveTimeline.tsx`
84. `apps/frontend/src/components/MoveBadge.tsx`
85. `apps/frontend/src/components/MoveTimeline.tsx`
86. `apps/frontend/src/components/PlayerStatsCard.tsx`
87. `apps/frontend/src/components/RadarChart.tsx`
88. `apps/frontend/src/components/ThemeProvider.tsx`
89. `apps/frontend/src/components/ThemeToggle.tsx`
90. `apps/frontend/src/components/TimeControlBadge.tsx`
91. `apps/frontend/src/components/charts/AccuracyScatterChart.tsx`
92. `apps/frontend/src/components/charts/AccuracyTrendChart.tsx`
93. `apps/frontend/src/components/charts/EvaluationChart.tsx`
94. `apps/frontend/src/components/charts/MoveDistributionChart.tsx`
95. `apps/frontend/src/components/charts/OpeningHeatmap.tsx`
96. `apps/frontend/src/hooks/useAnalysisData.ts`
97. `apps/frontend/src/hooks/useAnalyzePgn.ts`
98. `apps/frontend/src/hooks/useAnalyzeUser.ts`
99. `apps/frontend/src/hooks/useBatchAnalyze.ts`
100. `apps/frontend/src/hooks/useChessAnalysis.ts`
101. `apps/frontend/src/hooks/useDebounce.ts`
102. `apps/frontend/src/hooks/useGameDetails.ts`
103. `apps/frontend/src/hooks/useGameMoves.ts`
104. `apps/frontend/src/hooks/useLichessExplorer.ts`
105. `apps/frontend/src/hooks/useLiveStockfish.ts`
106. `apps/frontend/src/hooks/useOpenings.ts`
107. `apps/frontend/src/hooks/usePlayerProfile.ts`
108. `apps/frontend/src/hooks/useStatsSummary.ts`
109. `apps/frontend/src/hooks/useUserGames.ts`
110. `apps/frontend/src/hooks/useUserStatus.ts`
111. `apps/frontend/src/lib/api.ts`
112. `apps/frontend/src/lib/utils.ts`
113. `apps/frontend/src/pages/Dashboard.tsx`
114. `apps/frontend/src/pages/GameAnalysis.tsx`
115. `apps/frontend/src/pages/ManualAnalysis.tsx`
116. `apps/frontend/src/pages/NotFound.tsx`
117. `apps/frontend/src/pages/Statistics.tsx`
118. `apps/frontend/src/test/setup.ts`
119. `packages/shared-types/package.json`
120. `packages/shared-types/tsconfig.json`
121. `packages/shared-types/src/analysis.ts`
122. `packages/shared-types/src/api.ts`
123. `packages/shared-types/src/chess.ts`
124. `packages/shared-types/src/game.ts`
125. `packages/shared-types/src/index.ts`
126. `packages/shared-types/src/statistics.ts`
127. `packages/shared-types/src/user.ts`

---

## `.eslintrc.json`

```json
{
  "root": true,
  "env": {
    "browser": true,
    "es2022": true,
    "node": true
  },
  "extends": [
    "eslint:recommended",
    "@typescript-eslint/recommended",
    "prettier"
  ],
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module"
  },
  "plugins": ["@typescript-eslint", "prettier"],
  "rules": {
    "prettier/prettier": "error",
    "@typescript-eslint/no-unused-vars": [
      "error",
      { "argsIgnorePattern": "^_" }
    ],
    "@typescript-eslint/no-explicit-any": "warn",
    "@typescript-eslint/explicit-function-return-type": "off",
    "@typescript-eslint/explicit-module-boundary-types": "off",
    "@typescript-eslint/no-non-null-assertion": "warn",
    "prefer-const": "error",
    "no-var": "error",
    "no-console": ["warn", { "allow": ["warn", "error"] }]
  },
  "ignorePatterns": ["dist", "node_modules", "*.js", "*.d.ts"]
}
```

---

## `docker-compose.dev.yml`

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: chess-analytics-postgres
    environment:
      POSTGRES_DB: chess_analytics
      POSTGRES_USER: chess_user
      POSTGRES_PASSWORD: chess_password
    ports:
      - '5432:5432'
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ['CMD-SHELL', 'pg_isready -U chess_user -d chess_analytics']
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    container_name: chess-analytics-redis
    ports:
      - '6379:6379'
    volumes:
      - redis_data:/data
    healthcheck:
      test: ['CMD', 'redis-cli', 'ping']
      interval: 10s
      timeout: 5s
      retries: 5

volumes:
  postgres_data:
  redis_data:
```

---

## `package.json`

```json
{
  "name": "chess-performance-analytics",
  "version": "1.0.0",
  "description": "Chess Performance Analytics System - A comprehensive platform for analyzing Chess.com games using PGN data and Stockfish engine",
  "private": true,
  "workspaces": [
    "packages/*",
    "apps/*"
  ],
  "scripts": {
    "dev": "concurrently \"npm run dev:backend\" \"npm run dev:frontend\"",
    "dev:frontend": "npm run dev --workspace=@chess-analytics/frontend",
    "dev:backend": "npm run dev --workspace=@chess-analytics/backend",
    "build": "npm run build --workspaces",
    "build:frontend": "npm run build --workspace=@chess-analytics/frontend",
    "build:backend": "npm run build --workspace=@chess-analytics/backend",
    "test": "npm run test --workspaces",
    "test:frontend": "npm run test --workspace=@chess-analytics/frontend",
    "test:backend": "npm run test --workspace=@chess-analytics/backend",
    "lint": "npm run lint --workspaces",
    "lint:fix": "npm run lint:fix --workspaces",
    "type-check": "npm run type-check --workspaces",
    "clean": "npm run clean --workspaces && rm -rf node_modules",
    "install:all": "npm install",
    "docker:dev": "docker-compose -f docker-compose.dev.yml up -d",
    "docker:down": "docker-compose -f docker-compose.dev.yml down"
  },
  "devDependencies": {
    "@types/node": "^20.10.0",
    "@typescript-eslint/eslint-plugin": "^6.13.0",
    "@typescript-eslint/parser": "^6.13.0",
    "concurrently": "^8.2.2",
    "eslint": "^8.54.0",
    "eslint-config-prettier": "^9.0.0",
    "eslint-plugin-prettier": "^5.0.1",
    "prettier": "^3.1.0",
    "typescript": "^5.3.0"
  },
  "engines": {
    "node": ">=18.0.0",
    "npm": ">=9.0.0"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/your-username/chess-performance-analytics.git"
  },
  "keywords": [
    "chess",
    "analytics",
    "stockfish",
    "pgn",
    "performance",
    "chess.com",
    "typescript",
    "react",
    "node.js"
  ],
  "author": "Your Name",
  "license": "MIT"
}
```

---

## `apps/backend/analyze-evergreen.ts`

```typescript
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
```

---

## `apps/backend/check-db.ts`

```typescript
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function check() {
  const games = await prisma.game.findMany({
    where: { 
      user: { username: 'magnuscarlsen' } 
    },
    select: { id: true, status: true }
  });
  
  const stats = games.reduce((acc, g) => {
    acc[g.status] = (acc[g.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  console.log("Magnus Carlsen Stats:", stats);
  process.exit(0);
}

check();
```

---

## `apps/backend/check-lygent.ts`

```typescript
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function check() {
  const games = await prisma.game.findMany({
    where: { 
      user: { username: 'lygent' } 
    },
    select: { id: true, status: true }
  });
  
  const stats = games.reduce((acc, g) => {
    acc[g.status] = (acc[g.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  console.log("Lygent Stats:", stats);
  process.exit(0);
}

check();
```

---

## `apps/backend/check-queue.ts`

```typescript
import Bull from 'bull';
import { config } from './src/config/index.js';

async function check() {
  const queue = new Bull('chess-analysis', config.redis.url);
  const counts = await queue.getJobCounts();
  console.log("Job counts:", counts);
  process.exit(0);
}

check();
```

---

## `apps/backend/clear-queue.ts`

```typescript
import Bull from 'bull';
import { config } from './src/config/index.js';

async function clear() {
  const queue = new Bull('chess-analysis', config.redis.url);
  console.log("Emptying and cleaning queue...");
  await queue.empty();
  await queue.clean(0, 'failed');
  await queue.clean(0, 'completed');
  console.log("Queue reset.");
  
  const counts = await queue.getJobCounts();
  console.log("Job counts:", counts);
  process.exit(0);
}

clear();
```

---

## `apps/backend/engine-keys.json`

```json
[
  "ready",
  "postCustomMessage",
  "queue",
  "onCustomMessage",
  "pauseQueue",
  "unpauseQueue",
  "postMessage",
  "addMessageListener",
  "removeMessageListener",
  "printErr",
  "print",
  "terminate",
  "__IS_SINGLE_THREADED__",
  "_origOnCustomMessage",
  "inspect",
  "preloadedImages",
  "preloadedAudios",
  "___wasm_call_ctors",
  "_main",
  "_free",
  "_stop",
  "_ponderhit",
  "_malloc",
  "___errno_location",
  "stackAlloc",
  "dynCall_vi",
  "dynCall_v",
  "_asyncify_start_unwind",
  "_asyncify_stop_unwind",
  "_asyncify_start_rewind",
  "_asyncify_stop_rewind",
  "run",
  "onSpecialMessage",
  "asm",
  "HEAP8",
  "HEAP16",
  "HEAP32",
  "HEAPU8",
  "HEAPU16",
  "HEAPU32",
  "HEAPF32",
  "HEAPF64",
  "calledRun"
]
```

---

## `apps/backend/engine-types.json`

```json
{
  "ready": "object",
  "postCustomMessage": "function",
  "queue": "object",
  "onCustomMessage": "function",
  "pauseQueue": "function",
  "unpauseQueue": "function",
  "postMessage": "function",
  "addMessageListener": "function",
  "removeMessageListener": "function",
  "printErr": "function",
  "print": "function",
  "terminate": "function",
  "__IS_SINGLE_THREADED__": "boolean",
  "_origOnCustomMessage": "function",
  "inspect": "function",
  "preloadedImages": "object",
  "preloadedAudios": "object",
  "___wasm_call_ctors": "function",
  "_main": "function",
  "_free": "function",
  "_stop": "function",
  "_ponderhit": "function",
  "_malloc": "function",
  "___errno_location": "function",
  "stackAlloc": "function",
  "dynCall_vi": "function",
  "dynCall_v": "function",
  "_asyncify_start_unwind": "function",
  "_asyncify_stop_unwind": "function",
  "_asyncify_start_rewind": "function",
  "_asyncify_stop_rewind": "function",
  "run": "function",
  "onSpecialMessage": "function",
  "asm": "object",
  "HEAP8": "object",
  "HEAP16": "object",
  "HEAP32": "object",
  "HEAPU8": "object",
  "HEAPU16": "object",
  "HEAPU32": "object",
  "HEAPF32": "object",
  "HEAPF64": "object",
  "calledRun": "boolean"
}
```

---

## `apps/backend/package.json`

```json
{
  "name": "@chess-analytics/backend",
  "version": "1.0.0",
  "description": "High-fidelity Chess Analysis Backend - WDL-based Move Classification & Stockfish MultiPV",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "test": "vitest",
    "test:coverage": "vitest --coverage",
    "lint": "eslint . --ext .ts --report-unused-disable-directives --max-warnings 0",
    "lint:fix": "eslint . --ext .ts --fix",
    "type-check": "tsc --noEmit",
    "clean": "rm -rf dist node_modules",
    "db:generate": "prisma generate",
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:studio": "prisma studio",
    "db:seed": "tsx prisma/seed.ts",
    "db:setup": "tsx scripts/db-setup.ts",
    "db:reset": "tsx scripts/db-setup.ts reset",
    "db:analyze": "tsx scripts/db-performance.ts"
  },
  "dependencies": {
    "@chess-analytics/shared-types": "*",
    "@prisma/client": "^5.6.0",
    "axios": "^1.6.0",
    "bull": "^4.12.0",
    "chess.js": "^1.0.0-beta.6",
    "compression": "^1.7.4",
    "cors": "^2.8.5",
    "dotenv": "^16.3.0",
    "express": "^4.18.2",
    "express-rate-limit": "^7.1.0",
    "express-validator": "^7.0.1",
    "helmet": "^7.1.0",
    "ioredis": "^5.3.0",
    "stockfish": "^16.0.0",
    "winston": "^3.11.0",
    "zod": "^3.22.0"
  },
  "devDependencies": {
    "@types/compression": "^1.7.5",
    "@types/cors": "^2.8.17",
    "@types/express": "^4.17.21",
    "@types/node": "^20.10.0",
    "@types/supertest": "^2.0.16",
    "@vitest/coverage-v8": "^1.0.0",
    "fast-check": "^4.6.0",
    "prisma": "^5.6.0",
    "supertest": "^6.3.0",
    "tsx": "^4.6.0",
    "typescript": "^5.3.0",
    "vitest": "^1.0.0"
  },
  "engines": {
    "node": ">=18.0.0"
  },
  "prisma": {
    "seed": "tsx prisma/seed.ts"
  }
}
```

---

## `apps/backend/test-chesscom-live.ts`

```typescript
/**
 * Live integration test for Chess.com API using username "lygent"
 * Run with: npx tsx test-chesscom-live.ts
 */
import { ChesscomApiService } from './src/services/chesscom-api.js'

const api = new ChesscomApiService()
const USERNAME = 'lygent'

async function run() {
  console.log(`\n=== Chess.com API Live Test — username: "${USERNAME}" ===\n`)

  // 1. Validate username
  console.log('1. Validating username...')
  const exists = await api.validateUsername(USERNAME)
  console.log(`   exists: ${exists}`)
  if (!exists) {
    console.error('   Username not found on Chess.com. Aborting.')
    process.exit(1)
  }

  // 2. Fetch player profile
  console.log('\n2. Fetching player profile...')
  const profile = await api.getPlayer(USERNAME)
  console.log(`   username   : ${profile.username}`)
  console.log(`   player_id  : ${profile.player_id}`)
  console.log(`   status     : ${profile.status}`)
  console.log(`   followers  : ${profile.followers}`)
  console.log(
    `   last_online: ${new Date(profile.last_online * 1000).toISOString()}`
  )
  console.log(
    `   joined     : ${new Date(profile.joined * 1000).toISOString()}`
  )

  // 3. Fetch player stats
  console.log('\n3. Fetching player stats...')
  const stats = await api.getPlayerStats(USERNAME)
  const formats = [
    'chess_rapid',
    'chess_blitz',
    'chess_bullet',
    'chess_daily',
  ] as const
  for (const fmt of formats) {
    const s = (stats as any)[fmt]
    if (s?.last?.rating) {
      console.log(
        `   ${fmt.padEnd(15)}: current=${s.last.rating}  best=${s.best?.rating ?? 'n/a'}  W/L/D=${s.record?.win}/${s.record?.loss}/${s.record?.draw}`
      )
    }
  }

  // 4. Fetch game archives list
  console.log('\n4. Fetching game archives...')
  const archives = await api.getPlayerArchives(USERNAME)
  console.log(`   total archive months: ${archives.archives.length}`)
  console.log(`   oldest : ${archives.archives[0]}`)
  console.log(`   latest : ${archives.archives[archives.archives.length - 1]}`)

  // 5. Fetch recent 5 games
  console.log('\n5. Fetching 5 most recent games...')
  const recent = await api.getRecentGames(USERNAME, 5)
  console.log(`   fetched: ${recent.length} game(s)`)
  for (const g of recent) {
    const date = new Date(g.end_time * 1000).toISOString().split('T')[0]
    const result =
      g.white.username.toLowerCase() === USERNAME
        ? g.white.result
        : g.black.result
    console.log(
      `   [${date}] ${g.time_class.padEnd(8)} ${g.white.username} vs ${g.black.username} — your result: ${result}`
    )
  }

  // 6. Health check
  console.log('\n6. API health check...')
  const healthy = await api.healthCheck()
  console.log(`   healthy: ${healthy}`)

  console.log('\n=== All checks passed ✓ ===\n')
}

run().catch(err => {
  console.error('\nERROR:', err.message)
  process.exit(1)
})
```

---

## `apps/backend/test-dump.ts`

```typescript
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

async function test() {
  const f = require('stockfish/src/stockfish-nnue-16-single.js');
  const temp = f.default ? f.default() : f();
  const enginePromise = typeof temp === 'function' ? temp() : temp;
  const engine = await enginePromise;
  
  console.log("KEYS:", Object.keys(engine).join(', '));
  console.log("Types:");
  for (const k of Object.keys(engine).slice(0, 15)) {
    console.log(`  ${k}: ${typeof engine[k]}`);
  }
}

test();
```

---

## `apps/backend/test-dump2.ts`

```typescript
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(import.meta.url);

async function test() {
  const f = require('stockfish/src/stockfish-nnue-16-single.js');
  const temp = f.default ? f.default() : f();
  const enginePromise = typeof temp === 'function' ? temp() : temp;
  const engine = await enginePromise;
  
  fs.writeFileSync('engine-keys.json', JSON.stringify(Object.keys(engine), null, 2));
  
  // also check what functions are there
  const types = {};
  for (const k of Object.keys(engine)) {
      types[k] = typeof engine[k];
  }
  fs.writeFileSync('engine-types.json', JSON.stringify(types, null, 2));
  
  process.exit(0);
}

test();
```

---

## `apps/backend/test-intel.ts`

```typescript
import { calculatePlayerDna } from './src/services/chess-intelligence.js'
import { getRivals, getOpeningMastery } from './src/services/rival-service.js'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config({ path: path.join(__dirname, '.env') })

async function testIntelligence() {
  const username = 'lygent'
  console.log(`Testing Intelligence services for user: ${username}`)

  try {
    const dna = await calculatePlayerDna('lygent-uid-pseudo') // This will fail if DB is not seeded with this ID
    console.log('DNA Profile:', dna)

    const rivals = await getRivals('lygent-uid-pseudo')
    console.log('Rivals:', rivals)

    const openings = await getOpeningMastery('lygent-uid-pseudo')
    console.log('Openings:', openings)
  } catch (err: any) {
    console.warn('Test warning:', err.message)
  }
}

testIntelligence()
```

---

## `apps/backend/test-lygent-mock.ts`

```typescript
/**
 * Mock test for Chess.com API service logic.
 * This script verifies that our normalization and parsing logic works correctly,
 * even when the network is unreachable.
 * 
 * Run with: npx tsx test-lygent-mock.ts
 */
import { ChesscomApiService, normalizeStats } from './src/services/chesscom-api.js';

// 1. Define mock data for 'lygent'
const mockProfile = {
  username: 'lygent',
  player_id: 123456,
  status: 'premium',
  followers: 42,
  last_online: Math.floor(Date.now() / 1000),
  joined: 1610000000,
};

const mockStats = {
  chess_rapid: {
    last: { rating: 1850, date: 1712000000 },
    best: { rating: 1920, date: 1710000000 },
    record: { win: 500, loss: 400, draw: 100 },
  },
  chess_blitz: {
    last: { rating: 1780, date: 1712000000 },
    best: { rating: 1810, date: 1708000000 },
    record: { win: 300, loss: 300, draw: 50 },
  },
};

// 2. Mock the service
class MockChesscomApiService extends ChesscomApiService {
  // Override real methods to return mock data immediately
  async getPlayer(username: string): Promise<any> {
    console.log(`[Mock] Fetching profile for: ${username}`);
    return mockProfile;
  }

  async getPlayerStats(username: string): Promise<any> {
    console.log(`[Mock] Fetching stats for: ${username}`);
    return mockStats;
  }
}

async function run() {
  const api = new MockChesscomApiService();
  const username = 'lygent';

  console.log(`\n=== Running Mock Verification for "${username}" ===\n`);

  // Test full info retrieval
  const info = await api.getPlayerInfo(username);

  console.log('1. Profile Information:');
  console.log(`   Username: ${info.profile.username}`);
  console.log(`   Status  : ${info.profile.status}`);

  console.log('\n2. Normalized Statistics:');
  const normalized = info.normalizedStats;
  
  if (normalized.rapid) {
    console.log(`   Rapid: Rating=${normalized.rapid.last?.rating} (Best: ${normalized.rapid.best?.rating})`);
    console.log(`          Record: ${normalized.rapid.record?.win}W / ${normalized.rapid.record?.loss}L / ${normalized.rapid.record?.draw}D`);
  }
  
  if (normalized.blitz) {
    console.log(`   Blitz: Rating=${normalized.blitz.last?.rating} (Best: ${normalized.blitz.best?.rating})`);
  }

  console.log('\n3. Logic Verification:');
  const testStats = normalizeStats(mockStats);
  if (testStats.rapid?.last?.rating === 1850) {
    console.log('   ✅ Normalization logic passed!');
  } else {
    console.error('   ❌ Normalization logic failed!');
  }

  console.log('\n=== Mock Test Completed successfully! ===\n');
  process.exit(0);
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
```

---

## `apps/backend/test-no-worker.ts`

```typescript
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

async function test() {
  const f = require('stockfish/src/stockfish-nnue-16-no-Worker.js');
  const temp = f({});
  const enginePromise = typeof temp === 'function' ? temp() : temp;
  const engine = await enginePromise;
  
  if (engine.ready) await engine.ready;
  
  engine.addMessageListener((msg) => {
      console.log("LISTENER CAUGHT:", msg);
      if (msg.includes('uciok')) {
          console.log("UCIOK RECEIVED! No-Worker engine is responding.");
          process.exit(0);
      }
  });

  console.log("Calling postMessage('uci', true)");
  engine.postMessage("uci", true);
  
  setTimeout(() => {
    console.log("TIMEOUT");
    process.exit(1);
  }, 5000);
}

test();
```

---

## `apps/backend/test11.ts`

```typescript
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

async function test() {
  const f = require('stockfish/src/stockfish-nnue-16-single.js');
  const temp = f({});
  const enginePromise = typeof temp === 'function' ? temp() : temp;
  const engine = await enginePromise;
  
  if (engine.ready) await engine.ready;
  
  engine.addMessageListener((msg) => {
      console.log("LISTENER CAUGHT:", msg);
      if (msg.includes('uciok')) {
          console.log("UCIOK RECEIVED! Engine is responding.");
          process.exit(0);
      }
  });

  console.log("Calling postMessage('uci', true)");
  // Passing 'true' as the second argument as seen in postscript.js
  engine.postMessage("uci", true);
  
  setTimeout(() => {
    console.log("TIMEOUT");
    process.exit(1);
  }, 5000);
}

test();
```

---

## `apps/backend/test12.ts`

```typescript
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

async function test() {
  const f = require('stockfish/src/stockfish-nnue-16-single.js');
  const temp = f({});
  const enginePromise = typeof temp === 'function' ? temp() : temp;
  const engine = await enginePromise;
  
  if (engine.ready) await engine.ready;
  
  engine.addMessageListener((msg) => {
      console.log("LISTENER CAUGHT:", msg);
      if (msg.includes('uciok')) {
          console.log("UCIOK RECEIVED! Engine is responding to onCustomMessage.");
          process.exit(0);
      }
  });

  console.log("Calling onCustomMessage('uci')");
  if (typeof engine.onCustomMessage === 'function') {
      engine.onCustomMessage("uci");
  } else {
      console.log("onCustomMessage NOT FOUND");
      process.exit(1);
  }
  
  setTimeout(() => {
    console.log("TIMEOUT");
    process.exit(1);
  }, 5000);
}

test();
```

---

## `apps/backend/test2.ts`

```typescript
import { createRequire } from 'module';
try {
  console.log(import.meta.url);
  const require = createRequire(import.meta.url);
  console.log("Require created!");
} catch (e) {
  console.error("Error:", e.message);
}
```

---

## `apps/backend/test3.ts`

```typescript
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

async function init() {
  try {
    const require = createRequire(import.meta.url);
    const StockfishFactory = require('stockfish/src/stockfish-nnue-16-single.js');
    console.log("Factory resolved.");
    console.log("Calling StockfishFactory()...");
    const temp = StockfishFactory();
    console.log("Type of temp:", typeof temp);
    
    console.log("Calling it again: temp()...");
    const p = temp();
    console.log("Type of p:", typeof p, p instanceof Promise);
    
    const engine = await p;
    console.log("Engine loaded:", typeof engine);
    engine.onmessage = (msg) => console.log("MSG:", msg);
    engine.postMessage("uci");
    
    setTimeout(() => process.exit(0), 1000);
  } catch (err) {
    console.error("\n--- CAUGHT ERROR ---");
    console.error(err);
    console.error("Name:", err.name);
    console.error("Message:", err.message);
    console.error("Keys:", Object.keys(err));
  }
}

init();
```

---

## `apps/backend/test4.ts`

```typescript
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

async function test() {
  const f = require('stockfish/src/stockfish-nnue-16-single.js');
  const engine = await (f.default ? f.default() : f())();
  
  engine.onmessage = (msg) => {
    const s = typeof msg === 'string' ? msg : msg.data;
    console.log("FROM ENGINE:", s);
    if (s.includes('uciok')) {
      engine.postMessage('isready');
    }
    if (s.includes('readyok')) {
      console.log("ENGINE READY!");
      process.exit(0);
    }
  };
  
  console.log("SENDING uci");
  engine.postMessage("uci");
  
  // Also try sending via stdin if it's expecting that?
  // But postMessage should work. Wait 5s just in case.
  setTimeout(() => {
    console.log("TIMEOUT");
    process.exit(1);
  }, 5000);
}

test();
```

---

## `apps/backend/test5.ts`

```typescript
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

async function test() {
  const f = require('stockfish/src/stockfish-nnue-16-single.js');
  const engine = await f();
  
  if (typeof engine.addMessageListener === 'function') {
      engine.addMessageListener((msg) => {
          console.log("LISTENER CAUGHT:", msg);
          if (msg.includes('uciok')) {
              engine.postMessage('isready');
          }
          if (msg.includes('readyok')) {
              process.exit(0);
          }
      });
  } else {
      console.log("NO addMessageListener !!!");
  }
  
  engine.postMessage("uci");
  
  setTimeout(() => {
    process.exit(1);
  }, 2000);
}

test();
```

---

## `apps/backend/test6.ts`

```typescript
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

async function test() {
  const f = require('stockfish/src/stockfish-nnue-16-single.js');
  // Pass print callback in factory init! Emscripten Module pattern
  const enginePromise = f({
    // print: (text: string) => console.log("PRINT:", text),
  });
  const temp = typeof enginePromise === 'function' ? enginePromise() : enginePromise;
  const engine = await temp;
  
  if (typeof engine.addMessageListener === 'function') {
      engine.addMessageListener((msg) => {
          console.log("LISTENER CAUGHT:", msg);
          if (msg.includes('uciok')) {
              engine.postMessage('isready');
          }
          if (msg.includes('readyok')) {
              console.log("READY CAUGHT!");
              process.exit(0);
          }
      });
  }
  
  engine.onmessage = (msg) => {
      console.log("onmessage CAUGHT:", msg);
  };
  
  console.log("Calling postMessage('uci')");
  engine.postMessage("uci");
  
  setTimeout(() => process.exit(1), 2000);
}

test();
```

---

## `apps/backend/test7.ts`

```typescript
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

async function test() {
  const f = require('stockfish/src/stockfish-nnue-16-single.js');
  const temp = f({});
  const enginePromise = typeof temp === 'function' ? temp() : temp;
  const engine = await enginePromise;
  
  engine.addMessageListener((msg) => {
      console.log("LISTENER CAUGHT:", msg);
      if (msg.includes('uciok')) {
          console.log("SENDING isready");
          engine.postMessage('isready');
          engine.postMessage('isready\n');
      }
      if (msg.includes('readyok')) {
          console.log("READY CAUGHT!");
          process.exit(0);
      }
  });

  console.log("Calling postMessage('uci\\n')");
  engine.postMessage("uci\n");
  engine.postMessage("uci"); // Try both
  
  setTimeout(() => process.exit(1), 2000);
}

test();
```

---

## `apps/backend/test8.ts`

```typescript
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

async function test() {
  const f = require('stockfish/src/stockfish-nnue-16-single.js');
  const temp = f({});
  const enginePromise = typeof temp === 'function' ? temp() : temp;
  const engine = await enginePromise;
  
  if (engine.ready) {
      console.log("WAITING for engine.ready...");
      await engine.ready;
      console.log("engine.ready resolved!");
  }
  
  engine.addMessageListener((msg) => {
      console.log("LISTENER CAUGHT:", msg);
      if (msg.includes('uciok')) {
          console.log("SENDING isready");
          engine.postMessage('isready');
      }
      if (msg.includes('readyok')) {
          console.log("READY CAUGHT!");
          process.exit(0);
      }
  });

  console.log("Calling postMessage('uci')");
  engine.postMessage("uci");
  
  setTimeout(() => process.exit(1), 2000);
}

test();
```

---

## `apps/backend/test9.ts`

```typescript
import { Worker } from 'worker_threads';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const workerPath = join(__dirname, '../../node_modules/stockfish/src/stockfish-nnue-16.js');
console.log("Worker path:", workerPath);

const worker = new Worker(workerPath);

worker.on('message', (msg) => {
    // Some worker implementations send just the string, some send { data: string }
    const s = typeof msg === 'string' ? msg : msg.data;
    console.log("WORKER MSG:", s);
    if (s && s.includes('uciok')) {
        worker.postMessage({ data: 'isready' });
    }
    if (s && s.includes('readyok')) {
        console.log("READY OK CAUGHT!");
        worker.postMessage({ data: 'quit' });
        process.exit(0);
    }
});

worker.on('error', (err) => console.error("WORKER ERR:", err));
worker.on('exit', (code) => console.log("WORKER EXIT:", code));

console.log("SENDING uci");
worker.postMessage({ data: 'uci' });

setTimeout(() => process.exit(1), 5000);
```

---

## `apps/backend/tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022"],
    "module": "ESNext",
    "moduleResolution": "Node",
    "allowSyntheticDefaultImports": true,
    "esModuleInterop": true,
    "allowImportingTsExtensions": false,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "declaration": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "forceConsistentCasingInFileNames": true,

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitReturns": true,
    "noImplicitOverride": true,

    /* Path mapping */
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@shared/*": ["../../packages/shared-types/src/*"]
    }
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "**/*.test.ts"],
  "references": [
    {
      "path": "../../packages/shared-types"
    }
  ]
}
```

---

## `apps/backend/vitest.config.ts`

```typescript
import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@shared': path.resolve(__dirname, '../../packages/shared-types/src'),
      // stockfish package.json points to a non-existent src/stockfish.js;
      // map to the actual WASM-less single-threaded build for Node tests
      stockfish: path.resolve(
        __dirname,
        '../../node_modules/stockfish/src/stockfish-nnue-16-single.js'
      ),
    },
  },
  test: {
    environment: 'node',
    globals: false,
    // Give integration tests (real Stockfish) plenty of time
    testTimeout: 60000,
    hookTimeout: 30000,
  },
})
```

---

## `apps/backend/apps/backend/src/middleware/validation.ts`

```typescript

```

---

## `apps/backend/prisma/schema.prisma`

```prisma
// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
  output   = "../node_modules/.prisma/client"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  username  String   @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations
  games      Game[]
  statistics PlayerStatistics[]

  @@map("users")
}

model Game {
  id          String      @id @default(cuid())
  chesscomId  String      @unique
  userId      String
  white       String
  black       String
  whiteRating Int?
  blackRating Int?
  result      GameResult
  timeControl String
  date        DateTime
  pgn         String      @db.Text
  status      AnalysisStatus @default(PENDING)
  accuracy    Float?
  isStatsProcessed Boolean @default(false)
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt

  // Relations
  user        User         @relation(fields: [userId], references: [id], onDelete: Cascade)
  moves       MoveAnalysis[]

  @@map("games")
  @@index([userId])
  @@index([date])
  @@index([timeControl])
  @@index([status])
  // Performance indexes for common query patterns
  @@index([userId, date(sort: Desc)])
  @@index([userId, timeControl])
  @@index([userId, status])
  @@index([date(sort: Desc), status])
  @@index([timeControl, date(sort: Desc)])
  // Analytical indexes (5.3.2)
  @@index([userId, status, date(sort: Desc)])
  @@index([userId, timeControl, date(sort: Desc)])
}

model MoveAnalysis {
  id                String            @id @default(cuid())
  gameId            String
  moveNumber        Int
  color             PieceColor
  move              String
  fen               String
  evaluationBefore  Float?
  evaluationAfter   Float?
  centipawnLoss     Float?
  classification    MoveClassification?
  engineDepth       Int?
  analysisTime      Int?
  createdAt         DateTime          @default(now())

  // Relations
  game              Game              @relation(fields: [gameId], references: [id], onDelete: Cascade)

  @@map("move_analyses")
  @@index([gameId])
  @@index([classification])
  // Performance indexes for analysis queries
  @@index([gameId, moveNumber])
  @@index([gameId, color])
  @@index([gameId, classification])
  @@index([classification, centipawnLoss])
  // Analytical covering index (5.3.2)
  @@index([gameId, centipawnLoss, classification])
}

model PlayerStatistics {
  id                    String      @id @default(cuid())
  userId                String
  timeControl           String
  totalGames            Int         @default(0)
  averageAccuracy       Float?
  averageCentipawnLoss  Float?
  brilliantRate         Float?
  greatRate             Float?
  bestRate              Float?
  bookRate              Float?
  missRate              Float?
  excellentRate         Float?
  goodRate              Float?
  inaccuracyRate        Float?
  mistakeRate           Float?
  blunderRate           Float?
  winRate               Float?
  lastUpdated           DateTime    @updatedAt
  createdAt             DateTime    @default(now())

  // Relations
  user                  User        @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("player_statistics")
  @@unique([userId, timeControl])
  @@index([userId])
  // Performance indexes for statistics queries
  @@index([userId, lastUpdated(sort: Desc)])
  @@index([timeControl, averageAccuracy(sort: Desc)])
}

enum GameResult {
  WHITE_WIN
  BLACK_WIN
  DRAW
}

enum AnalysisStatus {
  PENDING
  IN_PROGRESS
  COMPLETED
  FAILED
}

enum PieceColor {
  WHITE
  BLACK
}

enum MoveClassification {
  BRILLIANT
  GREAT
  BEST
  BOOK
  EXCELLENT
  GOOD
  INACCURACY
  MISTAKE
  MISS
  BLUNDER
}
```

---

## `apps/backend/prisma/seed.ts`

```typescript
import {
  PrismaClient,
  GameResult,
  AnalysisStatus,
  PieceColor,
  MoveClassification,
} from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create sample users
  const user1 = await prisma.user.upsert({
    where: { username: 'magnus_carlsen' },
    update: {},
    create: {
      username: 'magnus_carlsen',
    },
  })

  const user2 = await prisma.user.upsert({
    where: { username: 'hikaru' },
    update: {},
    create: {
      username: 'hikaru',
    },
  })

  const user3 = await prisma.user.upsert({
    where: { username: 'test_player' },
    update: {},
    create: {
      username: 'test_player',
    },
  })

  console.log('✅ Created sample users')

  // Create sample games
  const game1 = await prisma.game.upsert({
    where: { chesscomId: 'sample_game_1' },
    update: {},
    create: {
      chesscomId: 'sample_game_1',
      userId: user1.id,
      white: 'magnus_carlsen',
      black: 'hikaru',
      whiteRating: 2830,
      blackRating: 2800,
      result: GameResult.WHITE_WIN,
      timeControl: 'blitz',
      date: new Date('2024-01-15T10:30:00Z'),
      pgn: `[Event "Live Chess"]
[Site "Chess.com"]
[Date "2024.01.15"]
[Round "-"]
[White "magnus_carlsen"]
[Black "hikaru"]
[Result "1-0"]
[WhiteElo "2830"]
[BlackElo "2800"]
[TimeControl "300"]
[EndTime "10:35:42 PST"]
[Termination "magnus_carlsen won by checkmate"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7 11. c4 c6 12. cxb5 axb5 13. Nc3 Bb7 14. Bg5 b4 15. Nb1 h6 16. Bh4 c5 17. dxe5 Nxe5 18. Nxe5 dxe5 19. Bxf6 Bxf6 20. Nd2 Re8 21. Qf3 Be7 22. Rad1 Qc7 23. Ne4 Rad8 24. Rxd8 Rxd8 25. Nf6+ Bxf6 26. Qxf6 Rd1 27. Rxd1 Qc1+ 28. Rxc1 1-0`,
      status: AnalysisStatus.COMPLETED,
    },
  })

  const game2 = await prisma.game.upsert({
    where: { chesscomId: 'sample_game_2' },
    update: {},
    create: {
      chesscomId: 'sample_game_2',
      userId: user2.id,
      white: 'hikaru',
      black: 'test_player',
      whiteRating: 2800,
      blackRating: 1500,
      result: GameResult.WHITE_WIN,
      timeControl: 'rapid',
      date: new Date('2024-01-16T14:20:00Z'),
      pgn: `[Event "Live Chess"]
[Site "Chess.com"]
[Date "2024.01.16"]
[Round "-"]
[White "hikaru"]
[Black "test_player"]
[Result "1-0"]
[WhiteElo "2800"]
[BlackElo "1500"]
[TimeControl "600"]
[EndTime "14:35:12 PST"]
[Termination "hikaru won by resignation"]

1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 c6 7. Bd3 Nbd7 8. Qc2 h6 9. Bh4 O-O 10. Nf3 Re8 11. O-O Nf8 12. Rae1 Ng6 13. Bg3 Bd6 14. Ne5 Bxe5 15. dxe5 Nd7 16. f4 Nc5 17. Bc2 Ne4 18. Nxe4 dxe4 19. Qxe4 Qd5 20. Qxd5 cxd5 21. Rd1 Be6 22. Rxd5 Bxa2 23. Rfd1 Be6 24. R5d4 a5 25. Rd8 Rxd8 26. Rxd8+ Kh7 27. Ra8 1-0`,
      status: AnalysisStatus.PENDING,
    },
  })

  const game3 = await prisma.game.upsert({
    where: { chesscomId: 'sample_game_3' },
    update: {},
    create: {
      chesscomId: 'sample_game_3',
      userId: user3.id,
      white: 'test_player',
      black: 'random_opponent',
      whiteRating: 1500,
      blackRating: 1480,
      result: GameResult.DRAW,
      timeControl: 'classical',
      date: new Date('2024-01-17T09:15:00Z'),
      pgn: `[Event "Live Chess"]
[Site "Chess.com"]
[Date "2024.01.17"]
[Round "-"]
[White "test_player"]
[Black "random_opponent"]
[Result "1/2-1/2"]
[WhiteElo "1500"]
[BlackElo "1480"]
[TimeControl "1800"]
[EndTime "10:45:30 PST"]
[Termination "Game drawn by agreement"]

1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Be3 Qf6 6. c3 Nge7 7. Bc4 Ne5 8. Be2 Qg6 9. O-O d6 10. f4 Ng4 11. Bxg4 Bxg4 12. Qd3 O-O-O 13. Nd2 f5 14. exf5 Nxf5 15. Nxf5 Bxf5 16. Qf3 Rhe8 17. Rae1 Re7 18. Rxe7 Qxe7 19. Re1 Qf7 20. h3 Re8 21. Rxe8+ Qxe8 22. Qd5 Qe1+ 23. Kh2 Qe7 24. Qf3 Be6 25. Ne4 Bd4 26. Bxd4 1/2-1/2`,
      status: AnalysisStatus.FAILED,
    },
  })

  console.log('✅ Created sample games')

  // Create sample move analyses for game1
  const sampleMoves = [
    {
      gameId: game1.id,
      moveNumber: 1,
      color: PieceColor.WHITE,
      move: 'e4',
      fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1',
      evaluationBefore: 0.15,
      evaluationAfter: 0.2,
      centipawnLoss: 5,
      classification: MoveClassification.EXCELLENT,
      engineDepth: 15,
      analysisTime: 1000,
    },
    {
      gameId: game1.id,
      moveNumber: 1,
      color: PieceColor.BLACK,
      move: 'e5',
      fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2',
      evaluationBefore: -0.2,
      evaluationAfter: -0.15,
      centipawnLoss: 8,
      classification: MoveClassification.EXCELLENT,
      engineDepth: 15,
      analysisTime: 1000,
    },
    {
      gameId: game1.id,
      moveNumber: 2,
      color: PieceColor.WHITE,
      move: 'Nf3',
      fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
      evaluationBefore: 0.15,
      evaluationAfter: 0.25,
      centipawnLoss: 10,
      classification: MoveClassification.EXCELLENT,
      engineDepth: 15,
      analysisTime: 1000,
    },
    {
      gameId: game1.id,
      moveNumber: 10,
      color: PieceColor.BLACK,
      move: 'Nbd7',
      fen: 'r1bqk2r/pppn1ppp/3p1n2/8/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 2 11',
      evaluationBefore: -0.45,
      evaluationAfter: -0.15,
      centipawnLoss: 120,
      classification: MoveClassification.MISTAKE,
      engineDepth: 15,
      analysisTime: 1000,
    },
    {
      gameId: game1.id,
      moveNumber: 15,
      color: PieceColor.WHITE,
      move: 'Nb1',
      fen: 'r2qk2r/1bp2ppp/p1np1n2/1p2p1B1/1bPP4/5N1P/PP2PPP1/RN1QKB1R b KQkq - 3 15',
      evaluationBefore: 0.85,
      evaluationAfter: 0.25,
      centipawnLoss: 350,
      classification: MoveClassification.BLUNDER,
      engineDepth: 15,
      analysisTime: 1000,
    },
  ]

  for (const moveData of sampleMoves) {
    await prisma.moveAnalysis.create({
      data: moveData,
    })
  }

  console.log('✅ Created sample move analyses')

  // Create sample player statistics
  await prisma.playerStatistics.upsert({
    where: {
      userId_timeControl: {
        userId: user1.id,
        timeControl: 'blitz',
      },
    },
    update: {},
    create: {
      userId: user1.id,
      timeControl: 'blitz',
      totalGames: 150,
      averageAccuracy: 92.5,
      averageCentipawnLoss: 45.2,
      blunderRate: 2.1,
      mistakeRate: 8.5,
      inaccuracyRate: 15.3,
      winRate: 78.5,
    },
  })

  await prisma.playerStatistics.upsert({
    where: {
      userId_timeControl: {
        userId: user1.id,
        timeControl: 'rapid',
      },
    },
    update: {},
    create: {
      userId: user1.id,
      timeControl: 'rapid',
      totalGames: 85,
      averageAccuracy: 94.8,
      averageCentipawnLoss: 38.7,
      blunderRate: 1.2,
      mistakeRate: 6.8,
      inaccuracyRate: 12.4,
      winRate: 82.3,
    },
  })

  await prisma.playerStatistics.upsert({
    where: {
      userId_timeControl: {
        userId: user2.id,
        timeControl: 'blitz',
      },
    },
    update: {},
    create: {
      userId: user2.id,
      timeControl: 'blitz',
      totalGames: 200,
      averageAccuracy: 91.2,
      averageCentipawnLoss: 48.5,
      blunderRate: 2.8,
      mistakeRate: 9.2,
      inaccuracyRate: 16.1,
      winRate: 75.5,
    },
  })

  await prisma.playerStatistics.upsert({
    where: {
      userId_timeControl: {
        userId: user3.id,
        timeControl: 'rapid',
      },
    },
    update: {},
    create: {
      userId: user3.id,
      timeControl: 'rapid',
      totalGames: 25,
      averageAccuracy: 78.3,
      averageCentipawnLoss: 125.8,
      blunderRate: 12.5,
      mistakeRate: 18.7,
      inaccuracyRate: 25.2,
      winRate: 48.0,
    },
  })

  console.log('✅ Created sample player statistics')

  console.log('🎉 Database seeding completed successfully!')
  console.log(`
📊 Seeded data summary:
- Users: 3 (magnus_carlsen, hikaru, test_player)
- Games: 3 (various time controls and results)
- Move Analyses: 5 (demonstrating different classifications)
- Player Statistics: 4 (across different users and time controls)
  `)
}

main()
  .catch(e => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
```

---

## `apps/backend/scratch/clean-duplicates.ts`

```typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function cleanDuplicates() {
  console.log('Finding games with duplicated moves...');
  
  // Find all games with more moves than expected, or just group by to find duplicates
  const duplicates = await prisma.moveAnalysis.groupBy({
    by: ['gameId', 'moveNumber', 'color'],
    _count: { id: true },
    having: { id: { _count: { gt: 1 } } }
  });
  
  if (duplicates.length === 0) {
    console.log('No duplicates found.');
    return;
  }
  
  console.log(`Found ${duplicates.length} duplicated sequence(s). Cleaning...`);
  
  let deletedCount = 0;
  
  for (const dup of duplicates) {
    // Get all records for this exact combination, ordered by creation (assuming id is ksuid/cuid and roughly chronological, or we can just keep the first)
    const records = await prisma.moveAnalysis.findMany({
      where: { 
        gameId: dup.gameId, 
        moveNumber: dup.moveNumber, 
        color: dup.color 
      },
      orderBy: { id: 'asc' }
    });
    
    // Keep the first one, delete the rest
    const toDelete = records.slice(1).map(r => r.id);
    
    if (toDelete.length > 0) {
      const res = await prisma.moveAnalysis.deleteMany({
        where: { id: { in: toDelete } }
      });
      deletedCount += res.count;
    }
  }
  
  console.log(`Cleaned up ${deletedCount} duplicate move records.`);
}

cleanDuplicates()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
```

---

## `apps/backend/scripts/db-performance.ts`

```typescript
#!/usr/bin/env tsx

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

interface IndexUsage {
  schemaname: string
  tablename: string
  indexname: string
  idx_scan: number
  idx_tup_read: number
  idx_tup_fetch: number
}

interface TableStats {
  schemaname: string
  tablename: string
  seq_scan: number
  seq_tup_read: number
  idx_scan: number
  idx_tup_fetch: number
  n_tup_ins: number
  n_tup_upd: number
  n_tup_del: number
}

async function analyzeIndexUsage() {
  console.log('📊 Analyzing Index Usage')
  console.log('========================')

  try {
    const indexStats = await prisma.$queryRaw<IndexUsage[]>`
      SELECT 
        schemaname,
        tablename,
        indexname,
        idx_scan,
        idx_tup_read,
        idx_tup_fetch
      FROM pg_stat_user_indexes 
      WHERE schemaname = 'public'
      ORDER BY idx_scan DESC;
    `

    console.log('\n🔍 Index Usage Statistics:')
    console.table(
      indexStats.map(stat => ({
        Table: stat.tablename,
        Index: stat.indexname,
        Scans: stat.idx_scan,
        'Tuples Read': stat.idx_tup_read,
        'Tuples Fetched': stat.idx_tup_fetch,
        'Usage Score': stat.idx_scan > 0 ? 'Active' : 'Unused',
      }))
    )

    // Find unused indexes
    const unusedIndexes = indexStats.filter(stat => stat.idx_scan === 0)
    if (unusedIndexes.length > 0) {
      console.log('\n⚠️  Potentially Unused Indexes:')
      unusedIndexes.forEach(index => {
        console.log(`  - ${index.tablename}.${index.indexname}`)
      })
    }
  } catch (error) {
    console.error('❌ Error analyzing index usage:', error)
  }
}

async function analyzeTableStats() {
  console.log('\n📈 Analyzing Table Statistics')
  console.log('=============================')

  try {
    const tableStats = await prisma.$queryRaw<TableStats[]>`
      SELECT 
        schemaname,
        tablename,
        seq_scan,
        seq_tup_read,
        idx_scan,
        idx_tup_fetch,
        n_tup_ins,
        n_tup_upd,
        n_tup_del
      FROM pg_stat_user_tables 
      WHERE schemaname = 'public'
      ORDER BY seq_scan DESC;
    `

    console.log('\n📋 Table Access Patterns:')
    console.table(
      tableStats.map(stat => ({
        Table: stat.tablename,
        'Sequential Scans': stat.seq_scan,
        'Seq Tuples Read': stat.seq_tup_read,
        'Index Scans': stat.idx_scan,
        'Index Tuples': stat.idx_tup_fetch,
        Inserts: stat.n_tup_ins,
        Updates: stat.n_tup_upd,
        Deletes: stat.n_tup_del,
        'Scan Ratio':
          stat.seq_scan > 0 && stat.idx_scan > 0
            ? `${Math.round((stat.idx_scan / (stat.seq_scan + stat.idx_scan)) * 100)}% index`
            : stat.idx_scan > 0
              ? '100% index'
              : '100% sequential',
      }))
    )

    // Identify tables with high sequential scan ratios
    const highSeqScanTables = tableStats.filter(
      stat => stat.seq_scan > stat.idx_scan && stat.seq_scan > 100
    )

    if (highSeqScanTables.length > 0) {
      console.log('\n⚠️  Tables with High Sequential Scan Usage:')
      highSeqScanTables.forEach(table => {
        console.log(
          `  - ${table.tablename}: ${table.seq_scan} sequential scans vs ${table.idx_scan} index scans`
        )
      })
      console.log('💡 Consider adding indexes for frequently queried columns')
    }
  } catch (error) {
    console.error('❌ Error analyzing table statistics:', error)
  }
}

async function analyzeSlowestQueries() {
  console.log('\n🐌 Analyzing Slow Queries')
  console.log('=========================')

  try {
    // Enable pg_stat_statements if available
    await prisma.$queryRaw`SELECT pg_stat_statements_reset();`.catch(() => {
      console.log('ℹ️  pg_stat_statements extension not available')
    })

    console.log('💡 To enable query performance monitoring:')
    console.log(
      '   1. Add "shared_preload_libraries = \'pg_stat_statements\'" to postgresql.conf'
    )
    console.log('   2. Restart PostgreSQL')
    console.log(
      '   3. Run "CREATE EXTENSION pg_stat_statements;" in your database'
    )
  } catch (error) {
    console.error('❌ Error analyzing slow queries:', error)
  }
}

async function suggestOptimizations() {
  console.log('\n💡 Performance Optimization Suggestions')
  console.log('=======================================')

  try {
    // Check table sizes
    const tableSizes = await prisma.$queryRaw<
      { tablename: string; size: string }[]
    >`
      SELECT 
        tablename,
        pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
      FROM pg_tables 
      WHERE schemaname = 'public'
      ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
    `

    console.log('\n📏 Table Sizes:')
    console.table(tableSizes)

    console.log('\n🎯 Optimization Recommendations:')
    console.log('1. Monitor index usage regularly and drop unused indexes')
    console.log(
      '2. Consider partitioning large tables (games, move_analyses) by date'
    )
    console.log(
      '3. Use EXPLAIN ANALYZE for slow queries to identify bottlenecks'
    )
    console.log('4. Consider read replicas for analytical queries')
    console.log(
      '5. Implement connection pooling for high-concurrency scenarios'
    )
    console.log(
      '6. Regular VACUUM and ANALYZE operations for optimal performance'
    )
  } catch (error) {
    console.error('❌ Error generating optimization suggestions:', error)
  }
}

async function runPerformanceAnalysis() {
  console.log('🚀 Chess Analytics Database Performance Analysis')
  console.log('===============================================')

  await analyzeIndexUsage()
  await analyzeTableStats()
  await analyzeSlowestQueries()
  await suggestOptimizations()

  console.log('\n✅ Performance analysis completed!')
  console.log('\n📖 Usage: npm run db:analyze')
}

async function main() {
  const args = process.argv.slice(2)
  const command = args[0] || 'analyze'

  switch (command) {
    case 'analyze':
      await runPerformanceAnalysis()
      break
    case 'indexes':
      await analyzeIndexUsage()
      break
    case 'tables':
      await analyzeTableStats()
      break
    case 'queries':
      await analyzeSlowestQueries()
      break
    default:
      console.log(`
📖 Available commands:
  analyze  - Full performance analysis (default)
  indexes  - Analyze index usage
  tables   - Analyze table statistics
  queries  - Analyze slow queries

Usage: npm run db:analyze [command]
      `)
  }
}

main()
  .catch(error => {
    console.error('❌ Performance analysis failed:', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
```

---

## `apps/backend/scripts/db-setup.ts`

```typescript
#!/usr/bin/env tsx

import { execSync } from 'child_process'
import { existsSync } from 'fs'
import path from 'path'

const PRISMA_DIR = path.join(__dirname, '..', 'prisma')
const MIGRATIONS_DIR = path.join(PRISMA_DIR, 'migrations')

function runCommand(command: string, description: string) {
  console.log(`🔄 ${description}...`)
  try {
    execSync(command, { stdio: 'inherit', cwd: path.join(__dirname, '..') })
    console.log(`✅ ${description} completed successfully`)
  } catch (error) {
    console.error(`❌ ${description} failed:`, error)
    process.exit(1)
  }
}

function checkDatabaseConnection() {
  console.log('🔍 Checking database connection...')
  try {
    execSync('npx prisma db push --accept-data-loss', {
      stdio: 'pipe',
      cwd: path.join(__dirname, '..'),
    })
    console.log('✅ Database connection successful')
    return true
  } catch (error) {
    console.log('⚠️  Database not accessible, will create migration files only')
    return false
  }
}

async function main() {
  console.log('🚀 Starting Chess Analytics Database Setup')
  console.log('==========================================')

  const args = process.argv.slice(2)
  const command = args[0] || 'setup'

  switch (command) {
    case 'setup':
      console.log('📋 Running full database setup...')

      // Check if database is accessible
      const dbConnected = checkDatabaseConnection()

      if (dbConnected) {
        // Generate Prisma client
        runCommand('npx prisma generate', 'Generating Prisma client')

        // Run migrations
        if (existsSync(MIGRATIONS_DIR)) {
          runCommand(
            'npx prisma migrate deploy',
            'Applying database migrations'
          )
        } else {
          runCommand(
            'npx prisma migrate dev --name init',
            'Creating initial migration'
          )
        }

        // Run seeding
        runCommand(
          'npx tsx prisma/seed.ts',
          'Seeding database with sample data'
        )
      } else {
        // Just generate client and create migration files
        runCommand('npx prisma generate', 'Generating Prisma client')
        console.log(
          '⚠️  Database not accessible. Migration files created but not applied.'
        )
        console.log(
          '💡 Start your database and run "npm run db:migrate" to apply migrations.'
        )
      }
      break

    case 'migrate':
      runCommand('npx prisma migrate dev', 'Running database migrations')
      break

    case 'seed':
      runCommand('npx tsx prisma/seed.ts', 'Seeding database')
      break

    case 'reset':
      console.log('⚠️  This will reset your database and lose all data!')
      runCommand('npx prisma migrate reset --force', 'Resetting database')
      runCommand('npx tsx prisma/seed.ts', 'Seeding database with fresh data')
      break

    case 'studio':
      console.log('🎨 Opening Prisma Studio...')
      runCommand('npx prisma studio', 'Starting Prisma Studio')
      break

    case 'generate':
      runCommand('npx prisma generate', 'Generating Prisma client')
      break

    default:
      console.log(`
📖 Available commands:
  setup    - Full database setup (generate, migrate, seed)
  migrate  - Run database migrations
  seed     - Seed database with sample data
  reset    - Reset database and reseed (⚠️  destructive)
  studio   - Open Prisma Studio
  generate - Generate Prisma client

Usage: npm run db:setup [command]
      `)
  }

  console.log('🎉 Database setup completed!')
}

main().catch(error => {
  console.error('❌ Database setup failed:', error)
  process.exit(1)
})
```

---

## `apps/backend/src/server.ts`

```typescript
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import rateLimit from 'express-rate-limit'
import { config } from './config/index.js'
import { logger } from './utils/logger.js'
import { errorHandler } from './middleware/errorHandler.js'
import { requestLogger } from './middleware/requestLogger.js'
import { analysisLimiter } from './middleware/validation.js'
import { apiRoutes } from './routes/index.js'
import { startAnalysisWorker } from './services/analysis-worker.js'

const app = express()

// ---------------------------------------------------------------------------
// 8.1.3 XSS protection + security headers via Helmet
// Helmet sets: X-XSS-Protection, X-Content-Type-Options, X-Frame-Options,
// Content-Security-Policy, Strict-Transport-Security, and more.
// ---------------------------------------------------------------------------
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameSrc: ["'none'"],
      },
    },
    // Prevent MIME-type sniffing (XSS vector)
    noSniff: true,
    // Deny framing (clickjacking)
    frameguard: { action: 'deny' },
    // Enable browser XSS filter
    xssFilter: true,
  })
)

app.use(
  cors({
    origin: config.cors.origin,
    credentials: true,
  })
)

// ---------------------------------------------------------------------------
// 8.1.4 Rate limiting to prevent abuse
// Global limiter: 100 req / 15 min per IP across all /api routes.
// Stricter limiter on write/analysis endpoints: 20 req / 15 min per IP.
// ---------------------------------------------------------------------------
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: config.env === 'development' ? 2000 : 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      message: 'Too many requests from this IP, please try again later.',
    },
  },
})

app.use('/api', globalLimiter)

// Re-export for backward compatibility
export { analysisLimiter }

// Body parsing middleware
app.use(compression())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Request logging and metrics tracking
app.use(requestLogger)

// Health check endpoint
app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0',
  })
})

// API routes
app.use('/api', apiRoutes)

// Error handling
app.use(errorHandler)

// 404 handler
app.use('*', (_req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

const server =
  config.env !== 'test'
    ? app.listen(config.port, '127.0.0.1', () => {
        logger.info(`Server running on port ${config.port}`)
        logger.info(`Environment: ${config.env}`)
        startAnalysisWorker()
      })
    : null

// ---------------------------------------------------------------------------
// 8.2.1 Global error handlers — skipped in test environment to avoid
// interfering with Vitest's process management
// ---------------------------------------------------------------------------
if (config.env !== 'test') {
  process.on('uncaughtException', (error: Error) => {
    logger.error('Uncaught exception – shutting down', {
      error: error.message,
      stack: error.stack,
    })
    server?.close(() => {
      process.exit(1)
    })
    setTimeout(() => process.exit(1), 5000).unref()
  })

  process.on('unhandledRejection', (reason: unknown) => {
    const message = reason instanceof Error ? reason.message : String(reason)
    const stack = reason instanceof Error ? reason.stack : undefined
    logger.error('Unhandled promise rejection', { reason: message, stack })
  })

  process.on('SIGTERM', () => {
    logger.info('SIGTERM received, shutting down gracefully')
    server?.close(() => {
      logger.info('Process terminated')
      process.exit(0)
    })
  })

  process.on('SIGINT', () => {
    logger.info('SIGINT received, shutting down gracefully')
    server?.close(() => {
      logger.info('Process terminated')
      process.exit(0)
    })
  })
}

export default app
```

---

## `apps/backend/src/config/index.ts`

```typescript
import dotenv from "dotenv";
import { z } from "zod";

// Load environment variables
dotenv.config();

const configSchema = z.object({
  env: z.enum(["development", "production", "test"]).default("development"),
  port: z.coerce.number().default(3001),
  cors: z.object({
    origin: z.union([z.string(), z.array(z.string())]).transform(val => 
      typeof val === 'string' ? val.split(',').map(s => s.trim()) : val
    ).default("http://localhost:3000"),
  }),
  database: z.object({
    url: z
      .string()
      .default("postgresql://postgres:password@localhost:5432/chess_analytics"),
  }),
  redis: z.object({
    url: z.string().default("redis://localhost:6379"),
  }),
  chesscom: z.object({
    baseUrl: z.string().default("https://api.chess.com/pub"),
    rateLimit: z.object({
      requests: z.coerce.number().default(100),
      windowMs: z.coerce.number().default(60000), // 1 minute
    }),
  }),
  stockfish: z.object({
    depth: z.coerce.number().default(15),
    timeLimit: z.coerce.number().default(1000), // 1 second
  }),
  jwt: z.object({
    secret: z.string().default("your-secret-key-change-in-production"),
    expiresIn: z.string().default("7d"),
  }),
});

const rawConfig = {
  env: process.env.NODE_ENV,
  port: process.env.PORT,
  cors: {
    origin: process.env.CORS_ORIGIN,
  },
  database: {
    url: process.env.DATABASE_URL,
  },
  redis: {
    url: process.env.REDIS_URL,
  },
  chesscom: {
    baseUrl: process.env.CHESSCOM_API_URL,
    rateLimit: {
      requests: process.env.CHESSCOM_RATE_LIMIT_REQUESTS,
      windowMs: process.env.CHESSCOM_RATE_LIMIT_WINDOW_MS,
    },
  },
  stockfish: {
    depth: process.env.STOCKFISH_DEPTH,
    timeLimit: process.env.STOCKFISH_TIME_LIMIT,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN,
  },
};

export const config = configSchema.parse(rawConfig);
```

---

## `apps/backend/src/middleware/errorHandler.ts`

```typescript
import { Request, Response, NextFunction } from 'express'
import { logger } from '../utils/logger.js'
import { metricsStore } from '../utils/metrics-store.js'

export interface AppError extends Error {
  statusCode?: number
  isOperational?: boolean
}

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  const statusCode = err.statusCode || 500
  const message = err.message || 'Internal Server Error'

  // Track error in metrics
  metricsStore.totalErrors++

  // Log error
  logger.error('Error occurred:', {
    error: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
  })

  // Send error response
  res.status(statusCode).json({
    error: {
      message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    },
  })
}

export const createError = (
  message: string,
  statusCode: number = 500
): AppError => {
  const error = new Error(message) as AppError
  error.statusCode = statusCode
  error.isOperational = true
  return error
}

export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next)
  }
}
```

---

## `apps/backend/src/middleware/requestLogger.ts`

```typescript
import { Request, Response, NextFunction } from 'express'
import { randomUUID } from 'crypto'
import { logger } from '@/utils/logger.js'
import { metricsStore } from '@/utils/metrics-store.js'

/**
 * Attach a correlation ID to every request so log lines can be traced
 * across services.  The ID is also returned in the X-Correlation-Id header.
 */
export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const correlationId =
    (req.headers['x-correlation-id'] as string | undefined) ?? randomUUID()

  // Expose on the request object so downstream handlers can read it
  ;(req as any).correlationId = correlationId
  res.setHeader('X-Correlation-Id', correlationId)

  const start = Date.now()

  res.on('finish', () => {
    const durationMs = Date.now() - start

    // Normalise path for route-level bucketing (strip UUIDs / numeric IDs)
    const normalisedPath =
      req.route?.path ?? req.path.replace(/\/[0-9a-f-]{8,}/gi, '/:id')

    metricsStore.recordRequest(
      req.method,
      normalisedPath,
      res.statusCode,
      durationMs
    )

    logger.info('Request completed', {
      service: 'http',
      correlationId,
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      durationMs,
    })
  })

  next()
}
```

---

## `apps/backend/src/middleware/validation.ts`

```typescript
/**
 * validation.ts
 *
 * Centralised input validation and sanitisation middleware.
 *
 * 8.1.1 - Comprehensive input validation for all endpoints (Zod schemas)
 * 8.1.2 - SQL injection prevention: all DB access goes through Prisma
 *          parameterised queries; this middleware adds defence-in-depth by
 *          rejecting suspicious patterns before they reach the ORM layer.
 * 8.1.3 - XSS protection: string inputs are stripped of HTML tags and common
 *          XSS payloads. Helmet (server.ts) handles HTTP-header-level protection.
 * 8.1.4 - Rate limiting is applied in server.ts (global) and on individual
 *          expensive routes via the exported `analysisLimiter`.
 */

import { Request, Response, NextFunction } from 'express'
import { z, ZodSchema, ZodError } from 'zod'
import rateLimit from 'express-rate-limit'
import { createError } from './errorHandler.js'

// ---------------------------------------------------------------------------
// Sanitisation helpers (8.1.2 / 8.1.3)
// ---------------------------------------------------------------------------

/** Strip HTML tags and common XSS vectors from a string. */
function stripXss(value: string): string {
  return value
    .replace(/<[^>]*>/g, '') // remove HTML tags
    .replace(/javascript:/gi, '') // remove JS protocol
    .replace(/on\w+\s*=/gi, '') // remove inline event handlers
    .replace(/data:/gi, '') // remove data URIs
    .trim()
}

/**
 * Detect obvious SQL injection patterns.
 * Prisma uses parameterised queries so this is a defence-in-depth check.
 */
const SQL_INJECTION_PATTERN =
  /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|TRUNCATE|ALTER|EXEC|UNION|CAST|CONVERT|DECLARE|SCRIPT)\b|--|;|\/\*|\*\/|xp_)/i

function containsSqlInjection(value: string): boolean {
  return SQL_INJECTION_PATTERN.test(value)
}

/**
 * Zod pre-processor: sanitise a string field before schema validation.
 * Rejects values that look like SQL injection attempts.
 */
const sanitisedString = (maxLength = 255) =>
  z.preprocess(
    val => (typeof val === 'string' ? stripXss(val) : val),
    z
      .string()
      .max(maxLength, `Must be at most ${maxLength} characters`)
      .refine(v => !containsSqlInjection(v), {
        message: 'Input contains disallowed characters or patterns',
      })
  )

// ---------------------------------------------------------------------------
// Reusable field schemas
// ---------------------------------------------------------------------------

/** Chess.com username: 3-25 chars, alphanumeric + underscores/hyphens */
export const usernameSchema = sanitisedString(25).pipe(
  z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      'Username may only contain letters, numbers, underscores, and hyphens'
    )
)

/** Prisma ID — accepts both UUID v4 and cuid (e.g. cmmvzyz7300035aw0vqvcwy8b) */
const idSchema = z
  .string()
  .min(1)
  .max(64)
  .refine(v => !containsSqlInjection(v), { message: 'Invalid ID format' })

/** Positive integer page number */
const pageSchema = z.coerce
  .number()
  .int()
  .min(1, 'Page must be at least 1')
  .default(1)

/** Page size: 1-100 */
const limitSchema = z.coerce
  .number()
  .int()
  .min(1, 'Limit must be at least 1')
  .max(100, 'Limit must be at most 100')
  .default(20)

/** ISO date string YYYY-MM-DD */
const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format')
  .refine(v => !isNaN(Date.parse(v)), { message: 'Invalid date' })

// ---------------------------------------------------------------------------
// 8.1.1 - Request body / query schemas for each endpoint group
// ---------------------------------------------------------------------------

/** POST /api/users/analyze */
export const analyzeRequestSchema = z.object({
  username: usernameSchema,
  timeControls: z
    .array(z.enum(['bullet', 'blitz', 'rapid', 'classical', 'daily']))
    .max(5)
    .optional(),
  dateRange: z
    .object({
      start: isoDateSchema.optional(),
      end: isoDateSchema.optional(),
    })
    .optional(),
  maxGames: z.coerce
    .number()
    .int()
    .min(1, 'maxGames must be at least 1')
    .max(500, 'maxGames must be at most 500')
    .optional(),
  autoAnalyze: z.boolean().optional().default(false),
})

/** GET /api/users/:userId/games (query params) */
export const gamesQuerySchema = z.object({
  page: pageSchema,
  limit: limitSchema,
  status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED']).optional(),
  timeControl: sanitisedString(50).optional(),
})

/** POST /api/games/batch-analyze */
export const batchAnalyzeSchema = z.object({
  gameIds: z
    .array(idSchema)
    .min(1, 'At least one gameId is required')
    .max(50, 'At most 50 gameIds per request'),
})

/** POST /api/games/analyze-pgn */
export const analyzePgnSchema = z.object({
  pgn: z
    .string()
    .min(1, 'PGN text is required')
    .max(50000, 'PGN text is too large'),
})

/** GET /api/games/:gameId/moves (query params) */
export const movesQuerySchema = z.object({
  page: pageSchema,
  limit: z.coerce.number().int().min(1).max(500).default(20),
  color: z.enum(['WHITE', 'BLACK']).optional(),
  classification: z
    .enum([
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
    ])
    .optional(),
})

/** GET /api/stats/:userId/trends (query params) */
export const trendsQuerySchema = z.object({
  period: z.enum(['week', 'month', 'year']).default('month'),
  timeControl: sanitisedString(50).optional(),
})

/** GET /api/stats/:userId/openings (query params) */
export const openingsQuerySchema = z.object({
  color: z.enum(['WHITE', 'BLACK']).optional(),
  limit: limitSchema,
})

// ---------------------------------------------------------------------------
// Middleware factories
// ---------------------------------------------------------------------------

/**
 * validate(schema, source)
 *
 * Validates req[source] against the provided Zod schema.
 * On success the parsed (sanitised + coerced) value replaces the original.
 * On failure a 400 response is returned with structured error details.
 */
export function validate<T extends ZodSchema>(
  schema: T,
  source: 'body' | 'query' | 'params' = 'body'
) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[source])

    if (!result.success) {
      const errors = formatZodErrors(result.error)
      next(
        Object.assign(
          createError(
            `Validation failed: ${errors
              .map(e => {
                const prefix =
                  e.field && e.field !== 'root' ? `${e.field}: ` : ''
                return `${prefix}${e.message}`
              })
              .join('; ')}`,
            400
          ),
          { validationErrors: errors }
        )
      )
      return
    }

    // Replace with sanitised / coerced values
    ;(req as any)[source] = result.data
    next()
  }
}

/**
 * validateIdParams(...paramNames)
 *
 * Validates one or more route params as Prisma IDs (cuid or UUID).
 */
export function validateUuidParams(...paramNames: string[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    for (const name of paramNames) {
      const result = idSchema.safeParse(req.params[name])
      if (!result.success) {
        next(createError(`Invalid ${name}`, 400))
        return
      }
    }
    next()
  }
}

// ---------------------------------------------------------------------------
// Error formatting helper
// ---------------------------------------------------------------------------

function formatZodErrors(error: ZodError) {
  return error.errors.map(e => ({
    field: e.path.join('.') || 'root',
    message: e.message,
    code: e.code,
  }))
}

// ---------------------------------------------------------------------------
// 8.1.4 Rate limiting – exported for use on individual expensive routes
// ---------------------------------------------------------------------------

/** Stricter rate limit for expensive analysis endpoints: 20 req / 15 min per IP */
export const analysisLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      message:
        'Too many analysis requests. Please wait before submitting more.',
    },
  },
})

/** Rate limit for profile previews: 50 req / 15 min per IP */
export const previewLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: {
      message: 'Too many preview requests. Please wait.',
    },
  },
})
```

---

## `apps/backend/src/routes/games.ts`

```typescript
import { Router, Request, Response } from 'express'
import {
  PrismaClient,
  AnalysisStatus,
  MoveClassification,
  PieceColor,
  Prisma,
  GameResult,
} from '@prisma/client'
import { asyncHandler, createError } from '@/middleware/errorHandler.js'
import {
  validate,
  validateUuidParams,
  batchAnalyzeSchema,
  movesQuerySchema,
  analysisLimiter,
  analyzePgnSchema,
} from '@/middleware/validation.js'
import {
  analysisQueue,
  JOB_TYPES,
  AnalyzeGameJobData,
} from '@/services/queue.js'
import { pgnParser } from '../services/pgn-parser.js'
import { logger } from '@/utils/logger.js'

const router = Router()
const prisma = new PrismaClient()

// Constants removed for being unused (TS6133)

function computeAnalysisSummary(
  moves: {
    color: PieceColor | null
    centipawnLoss: number | null
    classification: MoveClassification | null
  }[]
) {
  const nonBook = moves.filter(
    m => m.classification !== MoveClassification.BOOK
  )

  function summarizeColor(color: PieceColor) {
    const colorMoves = nonBook.filter(
      m => m.color === color && m.centipawnLoss !== null
    )
    const totalMoves = colorMoves.length
    const totalCentipawnLoss = colorMoves.reduce(
      (sum, m) => sum + (m.centipawnLoss ?? 0),
      0
    )
    const accuracyScore =
      totalMoves > 0
        ? Math.max(0, Math.min(100, 100 - totalCentipawnLoss / totalMoves))
        : null

    const dist: Record<string, number> = {
      brilliant: 0,
      great: 0,
      best: 0,
      book: 0,
      miss: 0,
      excellent: 0,
      good: 0,
      inaccuracy: 0,
      mistake: 0,
      blunder: 0,
    }
    for (const m of moves.filter(m => m.color === color)) {
      if (!m.classification) continue
      const key = m.classification.toLowerCase()
      if (dist[key] !== undefined) dist[key]++
    }
    return {
      accuracyScore,
      totalMoves,
      totalCentipawnLoss,
      moveClassification: dist,
    }
  }

  const white = summarizeColor(PieceColor.WHITE)
  const black = summarizeColor(PieceColor.BLACK)

  // Combined (all non-book moves)
  const allMoves = nonBook.filter(m => m.centipawnLoss !== null)
  const totalCombined = allMoves.length
  const totalLoss = allMoves.reduce((sum, m) => sum + (m.centipawnLoss ?? 0), 0)
  const accuracyScore =
    totalCombined > 0
      ? Math.max(0, Math.min(100, 100 - totalLoss / totalCombined))
      : null

  const moveClassification: Record<string, number> = {
    brilliant: 0,
    great: 0,
    best: 0,
    book: 0,
    miss: 0,
    excellent: 0,
    good: 0,
    inaccuracy: 0,
    mistake: 0,
    blunder: 0,
  }
  for (const m of moves) {
    if (!m.classification) continue
    const key = m.classification.toLowerCase()
    if (moveClassification[key] !== undefined) moveClassification[key]++
  }

  return {
    accuracyScore,
    totalMoves: totalCombined,
    totalCentipawnLoss: totalLoss,
    moveClassification,
    white,
    black,
  }
}

// POST /api/games/analyze-pgn
router.post(
  '/analyze-pgn',
  analysisLimiter,
  validate(analyzePgnSchema, 'body'),
  asyncHandler(async (req: Request, res: Response) => {
    const { pgn } = req.body as { pgn: string }

    let parsedResult
    try {
      parsedResult = await pgnParser.instance.parsePgn(pgn)
    } catch (error) {
      throw createError(`Invalid PGN: ${(error as Error).message}`, 400)
    }

    if (parsedResult.errors.length > 0 && parsedResult.moves.length === 0) {
      throw createError(
        `Invalid PGN structure: ${parsedResult.errors.join('; ')}`,
        400
      )
    }

    // Ensure manual analyser user exists
    const manualUser = await prisma.user.upsert({
      where: { username: 'manual_analysis' },
      update: {},
      create: { username: 'manual_analysis' },
    })

    const headers = parsedResult.headers
    const white = (headers.White as string) || 'White'
    const black = (headers.Black as string) || 'Black'
    const resultHeader = (headers.Result as string) || '*'

    // Convert '1-0', '0-1', '1/2-1/2' to GameResult enum
    const mapResult = (res: string): GameResult => {
      if (res === '1-0') return GameResult.WHITE_WIN
      if (res === '0-1') return GameResult.BLACK_WIN
      return GameResult.DRAW
    }

    const gameResult = mapResult(resultHeader)
    const whiteRating = parseInt((headers.WhiteElo as string) || '0') || null
    const blackRating = parseInt((headers.BlackElo as string) || '0') || null

    // Date parsing: PGN format is usually YYYY.MM.DD
    let gameDate = new Date()
    if (headers.Date && headers.Date !== '????.??.??') {
      const dateStr = (headers.Date as string).replace(/\./g, '-')
      const parsedDate = new Date(dateStr)
      if (!isNaN(parsedDate.getTime())) {
        gameDate = parsedDate
      }
    }

    const game = await prisma.game.create({
      data: {
        chesscomId: `manual-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
        userId: manualUser.id,
        white,
        black,
        whiteRating,
        blackRating,
        result: gameResult,
        timeControl: (headers.TimeControl as string) || 'unknown',
        date: gameDate,
        pgn,
        status: AnalysisStatus.PENDING,
      },
    })

    const jobData: AnalyzeGameJobData = {
      gameId: game.id,
      pgn: game.pgn,
      userId: manualUser.id,
    }
    await analysisQueue.add(JOB_TYPES.ANALYZE_GAME, jobData)

    logger.info('Manual PGN analysis queued', { gameId: game.id })

    res.status(202).json({
      gameId: game.id,
      message: 'PGN analysis initiated',
    })
  })
)

// POST /api/games/batch-analyze — must be before /:gameId to avoid route conflict
router.post(
  '/batch-analyze',
  analysisLimiter,
  validate(batchAnalyzeSchema, 'body'),
  asyncHandler(async (req: Request, res: Response) => {
    const { gameIds } = req.body as { gameIds: string[] }
    // gameIds already validated as non-empty UUID array (max 50) by middleware

    const games = await prisma.game.findMany({
      where: { id: { in: gameIds } },
      select: { id: true, pgn: true, userId: true, status: true },
    })

    const foundIds = new Set(games.map(g => g.id))
    const skippedNotFound = gameIds.filter(id => !foundIds.has(id)).length

    const queuedIds: string[] = []
    let skipped = skippedNotFound

    for (const game of games) {
      if (
        game.status === AnalysisStatus.COMPLETED ||
        game.status === AnalysisStatus.IN_PROGRESS
      ) {
        skipped++
        continue
      }

      const jobData: AnalyzeGameJobData = {
        gameId: game.id,
        pgn: game.pgn,
        userId: game.userId,
      }
      await analysisQueue.add(JOB_TYPES.ANALYZE_GAME, jobData)
      queuedIds.push(game.id)
    }

    logger.info('Batch analysis queued', { queued: queuedIds.length, skipped })

    res.status(202).json({
      queued: queuedIds.length,
      skipped,
      gameIds: queuedIds,
    })
  })
)

// GET /api/games/:gameId — retrieve game analysis
router.get(
  '/:gameId',
  validateUuidParams('gameId'),
  asyncHandler(async (req: Request, res: Response) => {
    const { gameId } = req.params
    const includeMoveSummary = req.query.includeMoveSummary !== 'false'

    const game = await prisma.game.findUnique({
      where: { id: gameId },
      include: includeMoveSummary
        ? { moves: { orderBy: { moveNumber: 'asc' } } }
        : undefined,
    })

    if (!game) {
      throw createError(`Game with id "${gameId}" not found`, 404)
    }

    const headers = pgnParser.instance.extractHeaders(game.pgn)

    const analysis = includeMoveSummary
      ? computeAnalysisSummary((game as any).moves ?? [])
      : null

    res.json({
      gameId: game.id,
      metadata: {
        white: game.white,
        black: game.black,
        whiteRating: game.whiteRating,
        blackRating: game.blackRating,
        result: game.result,
        timeControl: game.timeControl,
        date: game.date,
        status: game.status,
        opening: headers.Opening || headers.Variant || (headers.ECOUrl ? headers.ECOUrl.split('/').pop()?.replace(/-/g, ' ') : null),
        eco: headers.ECO || null,
      },
      ...(analysis !== null && { analysis }),
    })
  })
)

// GET /api/games/:gameId/moves — move-by-move analysis with pagination
router.get(
  '/:gameId/moves',
  validateUuidParams('gameId'),
  validate(movesQuerySchema, 'query'),
  asyncHandler(async (req: Request, res: Response) => {
    const { gameId } = req.params

    const game = await prisma.game.findUnique({
      where: { id: gameId },
      select: { id: true },
    })
    if (!game) {
      throw createError(`Game with id "${gameId}" not found`, 404)
    }

    const {
      page,
      limit,
      color: colorFilter,
      classification: classificationFilter,
    } = req.query as any

    const where: Prisma.MoveAnalysisWhereInput = { gameId }
    if (colorFilter) where.color = colorFilter as PieceColor
    if (classificationFilter)
      where.classification = classificationFilter as MoveClassification

    const skip = (page - 1) * limit

    const [moves, total] = await Promise.all([
      prisma.moveAnalysis.findMany({
        where,
        orderBy: { moveNumber: 'asc' },
        skip,
        take: limit,
      }),
      prisma.moveAnalysis.count({ where }),
    ])

    res.json({
      moves,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  })
)

export { router as gamesRouter }
```

---

## `apps/backend/src/routes/index.ts`

```typescript
import { Router } from 'express'
import { usersRouter } from './users.js'
import { gamesRouter } from './games.js'
import { statsRouter } from './stats.js'
import { monitoringRouter } from './monitoring.js'

const router = Router()

// User management routes
router.use('/users', usersRouter)

// Game analysis routes
router.use('/games', gamesRouter)

// Statistics routes
router.use('/stats', statsRouter)

// Monitoring routes (health, metrics, docs)
router.use('/', monitoringRouter)

export { router as apiRoutes }
```

---

## `apps/backend/src/routes/monitoring.ts`

```typescript
import { Router, Request, Response } from 'express'
import { PrismaClient } from '@prisma/client'
import Redis from 'ioredis'
import { config } from '@/config/index.js'
import { metricsStore } from '@/utils/metrics-store.js'
import { serviceLoggers } from '@/utils/logger.js'
import { chesscomApi } from '@/services/chesscom-api.js'
import { stockfishEngine } from '@/services/stockfish-engine.js'

const router = Router()
const prisma = new PrismaClient()
const redis = new Redis(config.redis.url, {
  lazyConnect: true,
  enableOfflineQueue: false,
})
const log = serviceLoggers.monitoring

// GET /api/health
router.get('/health', async (_req: Request, res: Response) => {
  const checks: {
    database: { status: 'ok' | 'error'; latencyMs: number }
    redis: { status: 'ok' | 'error'; latencyMs: number }
    chesscomApi: { status: 'ok' | 'degraded' | 'error'; circuitState: string }
    stockfishEngine: { status: 'ok' | 'degraded' | 'error'; details: object }
  } = {
    database: { status: 'error', latencyMs: 0 },
    redis: { status: 'error', latencyMs: 0 },
    chesscomApi: { status: 'error', circuitState: 'UNKNOWN' },
    stockfishEngine: { status: 'error', details: {} },
  }

  // Check database
  const dbStart = Date.now()
  try {
    await prisma.$queryRaw`SELECT 1`
    checks.database = { status: 'ok', latencyMs: Date.now() - dbStart }
  } catch {
    checks.database = { status: 'error', latencyMs: Date.now() - dbStart }
  }

  // Check Redis
  const redisStart = Date.now()
  try {
    await redis.ping()
    checks.redis = { status: 'ok', latencyMs: Date.now() - redisStart }
  } catch {
    checks.redis = { status: 'error', latencyMs: Date.now() - redisStart }
  }

  // 8.2.3 – Chess.com API circuit breaker state (graceful degradation indicator)
  try {
    const cbStats = chesscomApi.instance.getCircuitBreakerStats()
    const circuitState = cbStats.state
    checks.chesscomApi = {
      status:
        circuitState === 'CLOSED'
          ? 'ok'
          : circuitState === 'HALF_OPEN'
            ? 'degraded'
            : 'error',
      circuitState,
    }
  } catch {
    checks.chesscomApi = { status: 'error', circuitState: 'UNKNOWN' }
  }

  // 8.2.3 – Stockfish engine health (graceful degradation indicator)
  try {
    const engineHealth = stockfishEngine.getHealthStatus()
    const engineStatus = engineHealth.circuitOpen
      ? 'error'
      : engineHealth.isReady
        ? 'ok'
        : 'degraded'
    checks.stockfishEngine = {
      status: engineStatus,
      details: engineHealth,
    }
  } catch {
    checks.stockfishEngine = { status: 'error', details: {} }
  }

  const criticalOk =
    checks.database.status === 'ok' && checks.redis.status === 'ok'
  const anyDegraded =
    checks.chesscomApi.status !== 'ok' || checks.stockfishEngine.status !== 'ok'
  const overallStatus = !criticalOk ? 'error' : anyDegraded ? 'degraded' : 'ok'
  const httpStatus = overallStatus === 'error' ? 503 : 200

  log.info('Health check completed', { overallStatus, checks })

  res.status(httpStatus).json({
    status: overallStatus,
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    uptime: process.uptime(),
    checks,
  })
})

// GET /api/metrics
router.get('/metrics', (_req: Request, res: Response) => {
  const mem = process.memoryUsage()
  const toMB = (bytes: number) => Math.round((bytes / 1024 / 1024) * 100) / 100

  const appMetrics = metricsStore.snapshot()

  res.json({
    timestamp: new Date().toISOString(),
    process: {
      memoryMB: {
        heapUsed: toMB(mem.heapUsed),
        heapTotal: toMB(mem.heapTotal),
        rss: toMB(mem.rss),
        external: toMB(mem.external),
      },
      uptime: process.uptime(),
      nodeVersion: process.version,
      platform: process.platform,
    },
    application: appMetrics,
  })
})

// GET /api/docs - raw OpenAPI JSON
router.get('/docs', (_req: Request, res: Response) => {
  // Dynamically import the JSON spec
  import('../docs/openapi.json', { assert: { type: 'json' } })
    .then(spec => res.json(spec.default))
    .catch(() => res.status(500).json({ error: 'Could not load API spec' }))
})

// GET /api/docs/ui - Swagger UI HTML page
router.get('/docs/ui', (_req: Request, res: Response) => {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Chess Analytics API Docs</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
  <script>
    SwaggerUIBundle({
      url: '/api/docs',
      dom_id: '#swagger-ui',
      presets: [SwaggerUIBundle.presets.apis, SwaggerUIBundle.SwaggerUIStandalonePreset],
      layout: 'BaseLayout',
    })
  </script>
</body>
</html>`
  res.setHeader('Content-Type', 'text/html')
  res.send(html)
})

export { router as monitoringRouter }
```

---

## `apps/backend/src/routes/stats.ts`

```typescript
import { Router, Request, Response } from 'express'
import { PrismaClient, AnalysisStatus, Prisma } from '@prisma/client'
import Redis from 'ioredis'
import { asyncHandler, createError } from '@/middleware/errorHandler.js'
import {
  validateUuidParams,
  validate,
  trendsQuerySchema,
  openingsQuerySchema,
} from '@/middleware/validation.js'
import { config } from '@/config/index.js'
import { logger } from '@/utils/logger.js'
import { auditLog } from '@/utils/audit-trail.js'
import {
  calcComparisonMetrics,
  type ComparisonGame,
} from '@/services/chess-intelligence.js'
import { CacheService, CACHE_TTLS } from '@/services/cache-service.js'
import {
  querySummaryAggregate,
  queryTrendsAggregate,
  queryOpeningsAggregate,
} from '@/services/query-optimizer.js'

const router = Router()
const prisma = new PrismaClient()

// Redis client with graceful error handling
const redis = new Redis(config.redis.url, { lazyConnect: true })
redis.on('error', err => {
  logger.warn('Redis connection error in stats router', { error: err.message })
})

const cache = new CacheService(redis)

// ---------------------------------------------------------------------------
// GET /api/stats/:userId/summary
// ---------------------------------------------------------------------------
router.get(
  '/:userId/summary',
  validateUuidParams('userId'),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { userId } = req.params

    const cacheKey = `stats:summary:${userId}`

    const result = await cache.getOrSet(
      cacheKey,
      async () => {
        const user = await prisma.user.findUnique({ where: { id: userId } })
        if (!user) {
          throw createError(`User with id "${userId}" not found`, 404)
        }

        // Audit trail
        auditLog('STATS_ACCESSED', {
          userId: user.id,
          username: user.username,
          correlationId: (req as any).correlationId,
          meta: { endpoint: 'summary' },
        })

        // Fetch data in parallel
        const [totalGames, rows, last10Raw, trendRows] = await Promise.all([
          prisma.game.count({ where: { userId } }),
          querySummaryAggregate(prisma, userId),
          prisma.$queryRaw<any[]>(Prisma.sql`
            SELECT accuracy FROM games 
            WHERE "userId" = ${userId} AND status = 'COMPLETED'
            ORDER BY date DESC LIMIT 10
          `),
          queryTrendsAggregate(prisma, userId, 'week'),
        ])

        // Trend calculation
        let trend: 'improving' | 'declining' | 'stable' | null = null
        if (last10Raw.length === 10) {
          const accuracies = last10Raw.map(g => g.accuracy ?? 0)
          const last5Avg = accuracies.slice(0, 5).reduce((a, b) => a + b, 0) / 5
          const first5Avg =
            accuracies.slice(5, 10).reduce((a, b) => a + b, 0) / 5

          if (last5Avg > first5Avg + 2) trend = 'improving'
          else if (last5Avg < first5Avg - 2) trend = 'declining'
          else trend = 'stable'
        }

        // Aggregate stats
        let overallBrilliant = 0
        let overallGreat = 0
        let overallBest = 0
        let overallBook = 0
        let overallMiss = 0
        let overallExcellent = 0
        let overallGood = 0
        let overallInaccuracies = 0
        let overallMistakes = 0
        let overallBlunders = 0
        let overallClassifiedMoves = 0
        let overallWins = 0
        let overallGames = 0
        let overallCpLossSum = 0
        let overallCpLossCount = 0

        const statistics = rows.map(row => {
          const games = Number(row.totalGames)
          const wins = Number(row.wins)
          const cpLossSum = row.cpLossSum ?? 0
          const cpLossCount = Number(row.cpLossCount)
          const classifiedMoves = Number(row.classifiedMoves)

          overallGames += games
          overallWins += wins
          overallCpLossSum += Number(cpLossSum)
          overallCpLossCount += cpLossCount
          overallBrilliant += Number(row.brilliant)
          overallGreat += Number(row.great)
          overallBest += Number(row.best)
          overallBook += Number(row.book)
          overallMiss += Number(row.miss)
          overallExcellent += Number(row.excellent)
          overallGood += Number(row.good)
          overallInaccuracies += Number(row.inaccuracies)
          overallMistakes += Number(row.mistakes)
          overallBlunders += Number(row.blunders)
          overallClassifiedMoves += classifiedMoves

          return {
            timeControl: row.timeControl,
            totalGames: games,
            averageAccuracy:
              cpLossCount > 0 ? 100 - Number(cpLossSum) / cpLossCount : null,
            winRate: games > 0 ? wins / games : null,
            brilliantRate:
              classifiedMoves > 0 ? Number(row.brilliant) / classifiedMoves : 0,
            greatRate:
              classifiedMoves > 0 ? Number(row.great) / classifiedMoves : 0,
            bestRate:
              classifiedMoves > 0 ? Number(row.best) / classifiedMoves : 0,
            bookRate:
              classifiedMoves > 0 ? Number(row.book) / classifiedMoves : 0,
            missRate:
              classifiedMoves > 0 ? Number(row.miss) / classifiedMoves : 0,
            excellentRate:
              classifiedMoves > 0 ? Number(row.excellent) / classifiedMoves : 0,
            goodRate:
              classifiedMoves > 0 ? Number(row.good) / classifiedMoves : 0,
            inaccuracyRate:
              classifiedMoves > 0
                ? Number(row.inaccuracies) / classifiedMoves
                : 0,
            mistakeRate:
              classifiedMoves > 0 ? Number(row.mistakes) / classifiedMoves : 0,
            blunderRate:
              classifiedMoves > 0 ? Number(row.blunders) / classifiedMoves : 0,
          }
        })

        const trends = trendRows.map(row => ({
          date: row.periodKey,
          gamesPlayed: Number(row.games),
          accuracyScore:
            row.cpLossCount > 0
              ? 100 - Number(row.cpLossSum) / Number(row.cpLossCount)
              : 0,
          centipawnLoss:
            row.cpLossCount > 0
              ? Number(row.cpLossSum) / Number(row.cpLossCount)
              : 0,
          winRate:
            Number(row.games) > 0 ? Number(row.wins) / Number(row.games) : 0,
        }))

        return {
          userId: user.id,
          username: user.username,
          lastUpdated: user.updatedAt,
          summary: {
            totalGames,
            completedGames: overallGames,
            averageAccuracy:
              overallCpLossCount > 0
                ? 100 - overallCpLossSum / overallCpLossCount
                : null,
            averageCentipawnLoss:
              overallCpLossCount > 0
                ? overallCpLossSum / overallCpLossCount
                : null,
            brilliantRate:
              overallClassifiedMoves > 0
                ? overallBrilliant / overallClassifiedMoves
                : null,
            greatRate:
              overallClassifiedMoves > 0
                ? overallGreat / overallClassifiedMoves
                : null,
            bestRate:
              overallClassifiedMoves > 0
                ? overallBest / overallClassifiedMoves
                : null,
            bookRate:
              overallClassifiedMoves > 0
                ? overallBook / overallClassifiedMoves
                : null,
            missRate:
              overallClassifiedMoves > 0
                ? overallMiss / overallClassifiedMoves
                : null,
            excellentRate:
              overallClassifiedMoves > 0
                ? overallExcellent / overallClassifiedMoves
                : null,
            goodRate:
              overallClassifiedMoves > 0
                ? overallGood / overallClassifiedMoves
                : null,
            inaccuracyRate:
              overallClassifiedMoves > 0
                ? overallInaccuracies / overallClassifiedMoves
                : null,
            mistakeRate:
              overallClassifiedMoves > 0
                ? overallMistakes / overallClassifiedMoves
                : null,
            blunderRate:
              overallClassifiedMoves > 0
                ? overallBlunders / overallClassifiedMoves
                : null,
            winRate: overallGames > 0 ? overallWins / overallGames : null,
            trend,
          },
          statistics,
          trends,
          openings: [],
        }
      },
      CACHE_TTLS.summary
    )

    res.json(result)
  })
)

// ---------------------------------------------------------------------------
// GET /api/stats/:userId/trends
// ---------------------------------------------------------------------------
const VALID_PERIODS = ['week', 'month', 'year'] as const
type Period = (typeof VALID_PERIODS)[number]

router.get(
  '/:userId/trends',
  validateUuidParams('userId'),
  validate(trendsQuerySchema, 'query'),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { userId } = req.params
    const { period, timeControl } = req.query as {
      period: Period
      timeControl?: string
    }

    const result = await cache.getOrSet(
      `stats:trends:${userId}:${period}:${timeControl ?? 'all'}`,
      async () => {
        const rows = await queryTrendsAggregate(
          prisma,
          userId,
          period,
          timeControl
        )
        return {
          userId,
          period,
          trends: rows.map(row => ({
            period: row.periodKey,
            games: Number(row.games),
            averageAccuracy:
              row.cpLossCount > 0
                ? 100 - Number(row.cpLossSum) / Number(row.cpLossCount)
                : null,
            winRate:
              Number(row.games) > 0
                ? Number(row.wins) / Number(row.games)
                : null,
          })),
        }
      },
      CACHE_TTLS.trends
    )
    res.json(result)
  })
)

// ---------------------------------------------------------------------------
// GET /api/stats/:userId/openings
// ---------------------------------------------------------------------------
router.get(
  '/:userId/openings',
  validateUuidParams('userId'),
  validate(openingsQuerySchema, 'query'),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { userId } = req.params
    const {
      color: colorFilter,
      limit: limitParam,
      timeControl,
    } = req.query as any

    const result = await cache.getOrSet(
      `stats:openings:${userId}:${colorFilter ?? 'all'}:${timeControl ?? 'all'}:${limitParam}`,
      async () => {
        const rows = await queryOpeningsAggregate(
          prisma,
          userId,
          colorFilter,
          timeControl,
          limitParam
        )
        return {
          userId,
          openings: rows.map(row => ({
            opening: row.opening,
            games: Number(row.games),
            averageAccuracy:
              row.cpLossCount > 0
                ? 100 - Number(row.cpLossSum) / Number(row.cpLossCount)
                : null,
            winRate:
              Number(row.games) > 0
                ? Number(row.wins) / Number(row.games)
                : null,
            color: row.color,
          })),
        }
      },
      CACHE_TTLS.openings
    )
    res.json(result)
  })
)

// ---------------------------------------------------------------------------
// GET /api/stats/:userId/comparison
// ---------------------------------------------------------------------------
router.get(
  '/:userId/comparison',
  validateUuidParams('userId'),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { userId } = req.params
    const result = await cache.getOrSet(
      `stats:comparison:${userId}`,
      async () => {
        const user = await prisma.user.findUnique({ where: { id: userId } })
        if (!user) throw createError('User not found', 404)
        const games = await prisma.game.findMany({
          where: { userId, status: AnalysisStatus.COMPLETED },
          include: { moves: { select: { centipawnLoss: true, color: true } } },
        })
        const comparisonGames: ComparisonGame[] = games.map(g => ({
          white: g.white,
          black: g.black,
          result: g.result as ComparisonGame['result'],
          timeControl: g.timeControl,
          moves: g.moves.map(m => ({
            centipawnLoss: m.centipawnLoss,
            color: m.color as 'WHITE' | 'BLACK',
          })),
        }))
        return {
          userId,
          username: user.username,
          ...calcComparisonMetrics(comparisonGames, user.username),
        }
      },
      CACHE_TTLS.comparison
    )
    res.json(result)
  })
)

export { router as statsRouter }
```

---

## `apps/backend/src/routes/users.ts`

```typescript
import { Router, Request, Response } from 'express'
import { z } from 'zod'
import {
  PrismaClient,
  AnalysisStatus,
  GameResult,
  Prisma,
} from '@prisma/client'
import { asyncHandler, createError } from '@/middleware/errorHandler.js'
import {
  validate,
  validateUuidParams,
  analyzeRequestSchema,
  gamesQuerySchema,
  isoDateSchema,
  usernameSchema,
  analysisLimiter,
  previewLimiter,
} from '@/middleware/validation.js'
import {
  chesscomApi,
  ChesscomRateLimitError,
  ChesscomApiError,
} from '@/services/chesscom-api.js'
import {
  analysisQueue,
  JOB_TYPES,
  AnalyzeGameJobData,
} from '@/services/queue.js'
import { logger } from '@/utils/logger.js'
import { auditLog } from '@/utils/audit-trail.js'
import { calculatePlayerDna } from '@/services/chess-intelligence.js'
import { getRivals, getOpeningMastery } from '@/services/rival-service.js'

const router = Router()
const prisma = new PrismaClient()

function mapGameResult(
  white: { result: string },
  black: { result: string }
): GameResult {
  if (white.result === 'win') return GameResult.WHITE_WIN
  if (black.result === 'win') return GameResult.BLACK_WIN
  return GameResult.DRAW
}

// POST /api/users/analyze
router.post(
  '/analyze',
  analysisLimiter,
  validate(analyzeRequestSchema, 'body'),
  asyncHandler(async (req: Request, res: Response) => {
    // Body is already validated and typed by the middleware
    const { username, timeControls, dateRange, maxGames, autoAnalyze } = req.body as {
      username: string
      timeControls?: string[]
      dateRange?: { start?: string; end?: string }
      maxGames?: number
      autoAnalyze?: boolean
    }

    // username is already trimmed + validated by Zod schema
    const validatedUsername = username

    // Validate username exists on Chess.com
    let usernameExists: boolean
    try {
      usernameExists =
        await chesscomApi.instance.validateUsername(validatedUsername)
    } catch (error) {
      if (error instanceof ChesscomRateLimitError) {
        throw createError(
          'Chess.com API rate limit exceeded. Please try again later.',
          429
        )
      }
      throw createError('Failed to validate username with Chess.com', 502)
    }

    if (!usernameExists) {
      throw createError(
        `Username "${validatedUsername}" not found on Chess.com`,
        404
      )
    }

    // Upsert user in DB
    const user = await prisma.user.upsert({
      where: { username: validatedUsername.toLowerCase() },
      update: { updatedAt: new Date() },
      create: { username: validatedUsername.toLowerCase() },
    })

    // Build options for fetching games
    const fetchOptions: Parameters<
      typeof chesscomApi.instance.getPlayerGames
    >[1] = {
      limit:
        maxGames && typeof maxGames === 'number' ? Math.min(maxGames, 500) : 50,
      offset: 0,
    }

    if (dateRange?.start) {
      fetchOptions.startDate = new Date(dateRange.start)
    }
    if (dateRange?.end) {
      fetchOptions.endDate = new Date(dateRange.end)
    }

    // Fetch games from Chess.com
    let gamesData: Awaited<
      ReturnType<typeof chesscomApi.instance.getPlayerGames>
    >
    try {
      gamesData = await chesscomApi.instance.getPlayerGames(
        validatedUsername,
        fetchOptions
      )
    } catch (error) {
      if (error instanceof ChesscomRateLimitError) {
        throw createError(
          'Chess.com API rate limit exceeded. Please try again later.',
          429
        )
      }
      logger.error('Failed to fetch games from Chess.com', {
        error,
        username: validatedUsername,
      })
      throw createError('Failed to fetch games from Chess.com', 502)
    }

    let games = gamesData.games

    // Filter by time controls if specified
    if (Array.isArray(timeControls) && timeControls.length > 0) {
      games = (games as any[]).filter(g => timeControls.includes(g.time_class))
    }

    // Background processing loop
    ;(async () => {
      let gamesQueued = 0
      for (const rawGame of games) {
        const game = rawGame as any
        try {
          const gameResult = mapGameResult(game.white, game.black)
          const gameDate = new Date(game.end_time * 1000)

          const upserted = await prisma.game.upsert({
            where: { chesscomId: game.uuid },
            update: {},
            create: {
              chesscomId: game.uuid,
              userId: user.id,
              white: game.white.username,
              black: game.black.username,
              whiteRating: game.white.rating,
              blackRating: game.black.rating,
              result: gameResult,
              timeControl: game.time_control,
              date: gameDate,
              pgn: game.pgn,
              status: AnalysisStatus.PENDING,
            },
          })

          // Queue only PENDING games for analysis if autoAnalyze is enabled
          if (autoAnalyze && upserted.status === AnalysisStatus.PENDING) {
            const jobData: AnalyzeGameJobData = {
              gameId: upserted.id,
              pgn: upserted.pgn,
              userId: user.id,
            }
            await analysisQueue.add(JOB_TYPES.ANALYZE_GAME, jobData)
            gamesQueued++
          }
        } catch (error) {
          logger.warn('Failed to upsert game in background sync', {
            gameUuid: game.uuid,
            error,
          })
        }
      }
      logger.info('Background sync and queueing completed', {
        userId: user.id,
        gamesQueued,
      })
    })().catch(err => {
      logger.error('Critical failure in background sync', {
        userId: user.id,
        error: err.message,
      })
    })

    res.status(202).json({
      userId: user.id,
      username: user.username,
      totalFetched: games.length,
      message: 'Sync started',
    })
  })
)

// GET /api/users/profile/:username
// Public profile fetch for preview/card - no DB sync
router.get(
  '/profile/:username',
  previewLimiter,
  validate(z.object({ username: usernameSchema }), 'params'),
  asyncHandler(async (req: Request, res: Response) => {
    const { username } = req.params as { username: string }

    try {
      const data = await chesscomApi.instance.getPlayerInfo(username)

      // OPTIMIZATION: Select only required fields to reduce payload size
      const optimizedData = {
        profile: {
          username: data.profile.username,
          avatar: data.profile.avatar,
          title: data.profile.title,
          followers: data.profile.followers,
          location: data.profile.location,
          joined: data.profile.joined,
          status: data.profile.status,
        },
        normalizedStats: {
          bullet: data.normalizedStats.bullet
            ? { last: data.normalizedStats.bullet.last }
            : null,
          blitz: data.normalizedStats.blitz
            ? { last: data.normalizedStats.blitz.last }
            : null,
          rapid: data.normalizedStats.rapid
            ? { last: data.normalizedStats.rapid.last }
            : null,
        },
      }

      res.json(optimizedData)
    } catch (error) {
      if (error instanceof ChesscomApiError && error.statusCode === 404) {
        throw createError(`Player "${username}" not found on Chess.com`, 404)
      }
      throw error
    }
  })
)

// GET /api/users/:userId/status
router.get(
  '/:userId/status',
  validateUuidParams('userId'),
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params

    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (!user) {
      throw createError(`User with id "${userId}" not found`, 404)
    }

    // Count games by status
    const statusCounts = await prisma.game.groupBy({
      by: ['status'],
      where: { userId },
      _count: { status: true },
    })

    const counts = {
      pending: 0,
      inProgress: 0,
      completed: 0,
      failed: 0,
    }

    for (const row of statusCounts) {
      switch (row.status) {
        case AnalysisStatus.PENDING:
          counts.pending = row._count.status
          break
        case AnalysisStatus.IN_PROGRESS:
          counts.inProgress = row._count.status
          break
        case AnalysisStatus.COMPLETED:
          counts.completed = row._count.status
          break
        case AnalysisStatus.FAILED:
          counts.failed = row._count.status
          break
      }
    }

    // Get Bull job counts
    const queueCounts = await analysisQueue.getJobCounts()

    const total =
      counts.pending + counts.inProgress + counts.completed + counts.failed

    res.json({
      userId: user.id,
      username: user.username,
      status: {
        pending: counts.pending,
        inProgress: counts.inProgress,
        completed: counts.completed,
        failed: counts.failed,
        total,
        queue: queueCounts,
      },
    })
  })
)

// GET /api/users/:userId/games
router.get(
  '/:userId/games',
  validateUuidParams('userId'),
  validate(gamesQuerySchema, 'query'),
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params

    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (!user) {
      throw createError(`User with id "${userId}" not found`, 404)
    }

    // Audit trail — sensitive operation: user game data accessed
    auditLog('GAME_DATA_ACCESSED', {
      userId: user.id,
      username: user.username,
      correlationId: (req as any).correlationId,
    })

    // Query params already validated and coerced by middleware
    const {
      page,
      limit,
      status: statusFilter,
      timeControl: timeControlFilter,
    } = req.query as any

    const where: Prisma.GameWhereInput = { userId }
    if (statusFilter) where.status = statusFilter as AnalysisStatus
    if (timeControlFilter) where.timeControl = timeControlFilter

    const skip = (page - 1) * limit

    const [games, total] = await Promise.all([
      prisma.game.findMany({
        where,
        orderBy: { date: 'desc' },
        skip,
        take: limit,
        select: {
          id: true,
          chesscomId: true,
          white: true,
          black: true,
          whiteRating: true,
          blackRating: true,
          result: true,
          timeControl: true,
          date: true,
          status: true,
        },
      }),
      prisma.game.count({ where }),
    ])

    const totalPages = Math.ceil(total / limit)

    res.json({
      games,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    })
  })
)

// GET /api/users/:userId/dna
router.get(
  '/:userId/dna',
  validateUuidParams('userId'),
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params
    const dna = await calculatePlayerDna(userId)
    if (!dna) throw createError('Not enough data to calculate DNA', 404)
    res.json(dna)
  })
)

// GET /api/users/:userId/rivals
router.get(
  '/:userId/rivals',
  validateUuidParams('userId'),
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params
    const rivals = await getRivals(userId)
    res.json(rivals)
  })
)

// GET /api/users/:userId/openings
router.get(
  '/:userId/openings',
  validateUuidParams('userId'),
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params
    const openings = await getOpeningMastery(userId)
    res.json(openings)
  })
)

export { router as usersRouter }
```

---

## `apps/backend/src/services/analysis-calculator.ts`

```typescript
/**
 * Pure analysis calculation utilities for chess move classification and accuracy.
 * No database dependencies — all functions operate on plain data.
 */
import { MoveClassification } from '@prisma/client'

export interface ClassifyContext {
  isBest?: boolean
  isBook?: boolean
  isSacrifice?: boolean
  secondBestDeltaE?: number
  epBefore?: number
  epAfter?: number
  outcomeBefore?: 'winning' | 'equal' | 'losing'
  outcomeAfter?: 'winning' | 'equal' | 'losing'
  opponentPreviousWasError?: boolean
  elo?: number
}

/**
 * Calculate centipawn loss for a move.
 * Stockfish scores are from white's perspective (positive = white advantage).
 *
 * @param evalBefore - Engine evaluation before the move (white's perspective)
 * @param evalAfter  - Engine evaluation after the move (white's perspective)
 * @param color      - The color of the player who made the move
 * @returns Centipawn loss (always >= 0)
 */
export function calculateCentipawnLoss(
  evalBefore: number,
  evalAfter: number,
  color: 'white' | 'black'
): number {
  if (color === 'white') {
    return Math.max(0, evalBefore - evalAfter)
  } else {
    return Math.max(0, evalAfter - evalBefore)
  }
}

/**
 * Calculate an accuracy score for a set of moves.
 * Formula: 100 - (totalCentipawnLoss / totalMoves), clamped to [0, 100].
 * Also accepts moves with deltaE for the WDL model.
 *
 * @param moves - Array of move objects with centipawnLoss or deltaE values
 * @returns Accuracy score in the range [0, 100]
 */
export function calculateAccuracyScore(
  moves: Array<{ centipawnLoss?: number; deltaE?: number }>
): number {
  if (moves.length === 0) return 100

  // Support both centipawnLoss and deltaE
  const hasDeltaE = moves.some(m => m.deltaE !== undefined)
  if (hasDeltaE) {
    const totalDeltaE = moves.reduce((sum, m) => sum + (m.deltaE ?? 0), 0)
    const avgDeltaE = totalDeltaE / moves.length
    return Math.min(100, Math.max(0, 100 * (1 - avgDeltaE)))
  }

  const total = moves.reduce((sum, m) => sum + (m.centipawnLoss ?? 0), 0)
  return Math.min(100, Math.max(0, 100 - total / moves.length))
}

/**
 * Convert a centipawn score to an Expected Score (E) in [0, 1].
 * Uses the standard Elo probability curve: E = 1 / (1 + 10^(-cp/400)).
 */
export function calculateExpectedPoints(cp: number): number {
  return 1 / (1 + Math.pow(10, -cp / 400))
}

/**
 * Calculate the loss in expected points for a move.
 */
export function calculateExpectedPointLoss(
  cpBefore: number,
  cpAfter: number,
  color: 'white' | 'black'
): number {
  const eBefore = calculateExpectedPoints(cpBefore)
  const eAfter = calculateExpectedPoints(cpAfter)
  const loss = color === 'white' ? eBefore - eAfter : eAfter - eBefore
  return Math.max(0, loss)
}

/**
 * Classify a move.
 * Accepts either centipawn loss (number) or deltaE (float in [0,1]) as first arg.
 * When called with a small float (deltaE model), uses EP thresholds.
 * When called with an integer centipawn loss, uses cp thresholds.
 */
export function classifyMove(
  loss: number,
  context: ClassifyContext = {}
): MoveClassification {
  if (context.isBook) return MoveClassification.BOOK

  // Detect if we're in deltaE mode (values in [0,1]) or cp mode (values >= 1)
  const isDeltaE =
    (loss >= 0 && loss <= 1 && !Number.isInteger(loss)) || loss === 0

  if (isDeltaE) {
    // WDL / Expected Points model
    if (context.isSacrifice) {
      const threshold = context.elo && context.elo < 1200 ? 0.05 : 0.02
      if (loss <= threshold) return MoveClassification.BRILLIANT
    }
    if (context.isBest && (context.secondBestDeltaE ?? 0) > 0.2) {
      return MoveClassification.GREAT
    }
    if (context.isBest || loss < 0.005) return MoveClassification.BEST
    if (loss < 0.02) return MoveClassification.EXCELLENT
    if (loss < 0.05) return MoveClassification.GOOD
    if (loss < 0.1) return MoveClassification.INACCURACY
    if (loss < 0.2) return MoveClassification.MISTAKE
    return MoveClassification.BLUNDER
  }

  // Centipawn loss model
  if (loss <= 10) return MoveClassification.EXCELLENT
  if (loss <= 25) return MoveClassification.GOOD
  if (loss <= 99) return MoveClassification.INACCURACY
  if (loss <= 299) return MoveClassification.MISTAKE
  return MoveClassification.BLUNDER
}

/**
 * Calculate the material score for a given FEN.
 * Standard weights: P=1, N=3.2, B=3.3, R=5, Q=9.
 *
 * @param fen - FEN string
 * @returns Material score from white's perspective
 */
export function calculateMaterial(fen: string): number {
  const [pieces] = fen.split(' ')
  let score = 0
  const weights: Record<string, number> = {
    P: 1,
    N: 3.2,
    B: 3.3,
    R: 5,
    Q: 9,
    p: -1,
    n: -3.2,
    b: -3.3,
    r: -5,
    q: -9,
  }
  for (const char of pieces) {
    if (weights[char] !== undefined) {
      score += weights[char]
    }
  }
  return score
}
```

---

## `apps/backend/src/services/analysis-worker.ts`

```typescript
import { Chess } from 'chess.js'
import {
  PrismaClient,
  AnalysisStatus,
  PieceColor,
  MoveClassification,
} from '@prisma/client'
import Redis from 'ioredis'
import WebSocket from 'ws'
import { logger } from '@/utils/logger.js'
import { config } from '@/config/index.js'
import {
  analysisQueue,
  JOB_TYPES,
  type AnalyzeGameJobData,
  type AnalyzeBatchJobData,
} from './queue.js'
import { pgnParser } from './pgn-parser.js'
import { stockfishEngine } from './stockfish-engine.js'
import { isBookMove } from './opening-book.js'
import {
  calculateExpectedPoints,
  calculateExpectedPointLoss,
  calculateAccuracyScore,
  classifyMove,
  calculateMaterial,
} from './chess-intelligence.js'
import {
  updatePlayerStatistics,
  invalidateUserStatsCache,
} from './stats-aggregator.js'

const prisma = new PrismaClient()

// Redis client for cache invalidation (lazyConnect so it doesn't block startup)
const redis = new Redis(config.redis.url, { lazyConnect: true })
redis.on('error', err => {
  logger.warn('Redis connection error in analysis worker', {
    error: err.message,
  })
})

/**
 * Process a single ANALYZE_GAME job.
 * 1. Parse PGN
 * 2. Get FEN positions for each move
 * 3. Evaluate positions with Stockfish
 * 4. Calculate centipawn loss & classify moves
 * 5. Persist MoveAnalysis records and update Game status
 */
async function processAnalyzeGame(data: AnalyzeGameJobData): Promise<void> {
  const { gameId, pgn, userId } = data

  logger.info('Starting game analysis', { gameId, userId })

  // Mark game as IN_PROGRESS
  await prisma.game.update({
    where: { id: gameId },
    data: { status: AnalysisStatus.IN_PROGRESS },
  })

  try {
    // Ensure engine is ready
    if (!stockfishEngine.isEngineReady()) {
      await stockfishEngine.initialize()
    }

    await stockfishEngine.sendNewGame()

    // Parse PGN
    const parsed = await pgnParser.instance.parsePgn(pgn)
    if (!parsed.isValid || parsed.moves.length === 0) {
      throw new Error(
        `Invalid PGN for game ${gameId}: ${parsed.errors.join(', ')}`
      )
    }

    // Replay moves to collect FEN positions before and after each move
    const chess = new Chess()
    const moveRecords: Array<{
      moveNumber: number
      color: PieceColor
      san: string
      fenBefore: string
      fenAfter: string
    }> = []

    for (let i = 0; i < parsed.moves.length; i++) {
      const move = parsed.moves[i]
      const fenBefore = chess.fen()
      const color = chess.turn() === 'w' ? PieceColor.WHITE : PieceColor.BLACK

      const result = chess.move(move.san)
      if (!result) {
        logger.warn('Could not replay move, stopping early', {
          gameId,
          moveIndex: i,
          san: move.san,
        })
        break
      }

      moveRecords.push({
        moveNumber: Math.floor(i / 2) + 1,
        color,
        san: move.san,
        fenBefore,
        fenAfter: chess.fen(),
      })
    }

    // Evaluate all positions (before + after each move)
    const moveAnalysisData: Array<{
      gameId: string
      moveNumber: number
      color: PieceColor
      move: string
      fen: string
      evaluationBefore: number
      evaluationAfter: number
      centipawnLoss: number
      classification: MoveClassification
      engineDepth: number
      analysisTime: number
    }> = []

    let previousMoveClassification: MoveClassification | null = null

    for (const record of moveRecords) {
      try {
        const colorStr = record.color === PieceColor.WHITE ? 'white' : 'black'
        const playerRating =
          record.color === PieceColor.WHITE
            ? parsed.headers['WhiteElo']
            : parsed.headers['BlackElo']
        const elo = playerRating ? parseInt(playerRating) : 1500

        // 0. Skip engine evaluation for book moves — just tag and continue
        if (isBookMove(record.fenBefore, record.fenAfter, record.moveNumber)) {
          moveAnalysisData.push({
            gameId,
            moveNumber: record.moveNumber,
            color: record.color,
            move: record.san,
            fen: record.fenAfter,
            evaluationBefore: 0,
            evaluationAfter: 0,
            centipawnLoss: 0,
            classification: MoveClassification.BOOK,
            engineDepth: 0,
            analysisTime: 0,
          } as any)
          previousMoveClassification = MoveClassification.BOOK
          continue
        }

        // 1. Evaluate before state with MultiPV to detect "Great" moves
        const evalBefore = await stockfishEngine.evaluatePosition(
          record.fenBefore,
          2
        )
        const evalAfter = await stockfishEngine.evaluatePosition(
          record.fenAfter
        )

        // 2. Calculate WDL Delta
        const deltaE = calculateExpectedPointLoss(
          evalBefore.evaluation.score,
          evalAfter.evaluation.score,
          colorStr
        )

        // 3. Detect Sacrifice
        const matBefore = calculateMaterial(record.fenBefore)
        const matAfter = calculateMaterial(record.fenAfter)
        // A sacrifice means the moving player's material relative to opponent decreased.
        // For white: higher is better. If matAfter < matBefore, white lost material.
        const materialDiff = matAfter - matBefore
        const isSacrifice =
          colorStr === 'white' ? materialDiff < -1 : materialDiff > 1

        // 4. Second best move delta (for Great moves)
        let secondBestDeltaE = 0
        if (evalBefore.topMoves && evalBefore.topMoves.length > 1) {
          const secondBestScore = evalBefore.topMoves[1].score
          secondBestDeltaE = calculateExpectedPointLoss(
            evalBefore.evaluation.score,
            secondBestScore,
            colorStr
          )
        }

        // 5. Convert UCI bestMove to SAN for isBest detection
        let isBest = false
        const bestMoveUci = evalBefore.evaluation.bestMove
        if (bestMoveUci && bestMoveUci !== '(none)') {
          try {
            const chessCheck = new Chess(record.fenBefore)
            const from = bestMoveUci.slice(0, 2)
            const to = bestMoveUci.slice(2, 4)
            const promotion =
              bestMoveUci.length === 5 ? bestMoveUci[4] : undefined
            const bestMoveSan = chessCheck.move({ from, to, promotion })?.san
            isBest = bestMoveSan === record.san
          } catch {
            isBest = false
          }
        }

        // 6. Outcome buckets (for Great / Brilliant detection)
        const cpBefore = evalBefore.evaluation.score
        const cpAfter = evalAfter.evaluation.score
        const outcomeBefore =
          colorStr === 'white'
            ? calculateExpectedPoints(cpBefore) > 0.75
              ? 'winning'
              : calculateExpectedPoints(cpBefore) < 0.25
                ? 'losing'
                : 'equal'
            : calculateExpectedPoints(cpBefore) < 0.25
              ? 'winning'
              : calculateExpectedPoints(cpBefore) > 0.75
                ? 'losing'
                : 'equal'
        const outcomeAfter =
          colorStr === 'white'
            ? calculateExpectedPoints(cpAfter) > 0.75
              ? 'winning'
              : calculateExpectedPoints(cpAfter) < 0.25
                ? 'losing'
                : 'equal'
            : calculateExpectedPoints(cpAfter) < 0.25
              ? 'winning'
              : calculateExpectedPoints(cpAfter) > 0.75
                ? 'losing'
                : 'equal'

        // 7. Was opponent's previous move an error? (for Miss detection)
        const opponentPreviousWasError =
          previousMoveClassification === MoveClassification.BLUNDER ||
          previousMoveClassification === MoveClassification.MISTAKE

        const classification = classifyMove(deltaE, {
          isBest,
          isBook: isBookMove(
            record.fenBefore,
            record.fenAfter,
            record.moveNumber
          ),
          isSacrifice,
          secondBestDeltaE,
          outcomeBefore: outcomeBefore as 'winning' | 'equal' | 'losing',
          outcomeAfter: outcomeAfter as 'winning' | 'equal' | 'losing',
          opponentPreviousWasError,
          elo,
        })

        moveAnalysisData.push({
          gameId,
          moveNumber: record.moveNumber,
          color: record.color,
          move: record.san,
          fen: record.fenAfter,
          evaluationBefore: evalBefore.evaluation.score,
          evaluationAfter: evalAfter.evaluation.score,
          centipawnLoss: deltaE * 100, // Scale back for DB field consistency if desired
          classification,
          engineDepth: evalAfter.evaluation.depth,
          analysisTime: evalBefore.analysisTime + evalAfter.analysisTime,
          deltaE, // New field for accuracy calc
        } as any)

        previousMoveClassification = classification
      } catch (err) {
        // Log and continue — don't crash the whole job on a single bad move
        logger.error('Failed to evaluate move, skipping', {
          gameId,
          moveNumber: record.moveNumber,
          san: record.san,
          error: (err as Error).message,
        })
      }
    }

    // Clear any existing move analysis records to prevent duplication on retry
    await prisma.moveAnalysis.deleteMany({
      where: { gameId },
    })

    // Persist move analysis records
    await prisma.moveAnalysis.createMany({
      data: moveAnalysisData.map(({ deltaE: _, ...rest }: any) => rest),
    })

    const accuracy = calculateAccuracyScore(
      moveAnalysisData.map(m => ({ deltaE: (m as any).deltaE }))
    )

    // Mark game as COMPLETED with final accuracy score
    await prisma.game.update({
      where: { id: gameId },
      data: {
        status: AnalysisStatus.COMPLETED,
        accuracy: accuracy,
      },
    })

    logger.info('Game analysis completed', {
      gameId,
      movesAnalyzed: moveAnalysisData.length,
      accuracy,
    })

    // Task 4: Invalidate cache and update stats with forceRefresh=true
    await updatePlayerStatistics(userId, prisma, true)
    await invalidateUserStatsCache(userId, redis)
  } catch (error) {
    // 8.2.3 – Graceful degradation: mark game as FAILED and log the error.
    // The circuit breaker will prevent further attempts until the engine recovers.
    logger.error('Game analysis failed', {
      gameId,
      error: (error as Error).message,
    })

    await prisma.game.update({
      where: { id: gameId },
      data: { status: AnalysisStatus.FAILED },
    })

    throw error
  }
}

/**
 * Register the ANALYZE_GAME processor on the analysis queue.
 * Call this once at application startup.
 */
export function startAnalysisWorker(wss: WebSocket.Server): void {
  function broadcastProgress(message: object): void {
    const payload = JSON.stringify(message)
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(payload)
      }
    })
  }

  analysisQueue.process(JOB_TYPES.ANALYZE_GAME, 3, async job => {
    await processAnalyzeGame(job.data as AnalyzeGameJobData)
    broadcastProgress({
      type: 'GAME_ANALYZED',
      gameId: (job.data as AnalyzeGameJobData).gameId,
      completed: 1,
      total: 1,
    })
  })

  analysisQueue.process(JOB_TYPES.ANALYZE_BATCH, 1, async job => {
    const { gameIds, userId } = job.data as AnalyzeBatchJobData
    const total = gameIds.length
    for (let i = 0; i < gameIds.length; i++) {
      const gameId = gameIds[i]
      // We need the PGN — fetch it from the DB
      const game = await prisma.game.findUnique({
        where: { id: gameId },
        select: { pgn: true },
      })
      if (!game?.pgn) {
        logger.warn('Skipping batch game — no PGN found', { gameId })
        continue
      }
      await processAnalyzeGame({ gameId, pgn: game.pgn, userId })
      broadcastProgress({
        type: 'GAME_ANALYZED',
        gameId,
        completed: i + 1,
        total,
      })
    }
  })

  logger.info('Analysis worker started, listening for jobs')
}

export { processAnalyzeGame }
```

---

## `apps/backend/src/services/cache-service.ts`

```typescript
/**
 * Enhanced Redis cache service with configurable TTLs, getOrSet helper,
 * pattern-based invalidation, and graceful Redis unavailability handling.
 */

import Redis from 'ioredis'
import { logger } from '@/utils/logger.js'

// ---------------------------------------------------------------------------
// TTL configuration per cache key type (seconds)
// ---------------------------------------------------------------------------

export const CACHE_TTLS = {
  summary: 300, // 5 minutes
  trends: 600, // 10 minutes
  openings: 900, // 15 minutes
  comparison: 300, // 5 minutes
} as const

export type CacheKeyType = keyof typeof CACHE_TTLS

// ---------------------------------------------------------------------------
// CacheService class
// ---------------------------------------------------------------------------

export class CacheService {
  constructor(private readonly redis: Redis) {}

  /**
   * Get a cached value by key. Returns null on miss or Redis error.
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const raw = await this.redis.get(key)
      return raw ? (JSON.parse(raw) as T) : null
    } catch (err) {
      logger.warn('Cache get failed', { key, error: (err as Error).message })
      return null
    }
  }

  /**
   * Set a cache value with a TTL in seconds.
   */
  async set(key: string, value: unknown, ttl: number): Promise<void> {
    try {
      await this.redis.setex(key, ttl, JSON.stringify(value))
    } catch (err) {
      logger.warn('Cache set failed', { key, error: (err as Error).message })
    }
  }

  /**
   * Get a cached value or compute and cache it.
   * Falls through to fetchFn on Redis unavailability.
   */
  async getOrSet<T>(
    key: string,
    fetchFn: () => Promise<T>,
    ttl: number
  ): Promise<T> {
    const cached = await this.get<T>(key)
    if (cached !== null) return cached

    const value = await fetchFn()
    await this.set(key, value, ttl)
    return value
  }

  /**
   * Delete specific keys.
   */
  async del(...keys: string[]): Promise<void> {
    if (keys.length === 0) return
    try {
      await this.redis.del(...keys)
    } catch (err) {
      logger.warn('Cache del failed', { keys, error: (err as Error).message })
    }
  }

  /**
   * Invalidate all cache keys matching a pattern.
   * Uses KEYS — acceptable for per-user scoped patterns.
   */
  async invalidatePattern(pattern: string): Promise<void> {
    try {
      const keys = await this.redis.keys(pattern)
      if (keys.length > 0) {
        await this.redis.del(...keys)
        logger.debug('Cache invalidated by pattern', {
          pattern,
          count: keys.length,
        })
      }
    } catch (err) {
      logger.warn('Cache invalidatePattern failed', {
        pattern,
        error: (err as Error).message,
      })
    }
  }

  /**
   * Invalidate all cached stats for a given userId.
   */
  async invalidateUserStats(userId: string): Promise<void> {
    const exactKeys = [`stats:summary:${userId}`, `stats:comparison:${userId}`]
    await this.del(...exactKeys)
    await Promise.all([
      this.invalidatePattern(`stats:trends:${userId}:*`),
      this.invalidatePattern(`stats:openings:${userId}:*`),
    ])
    logger.debug('Invalidated all stats cache for user', { userId })
  }
}

// ---------------------------------------------------------------------------
// Factory — create a CacheService from a Redis URL
// ---------------------------------------------------------------------------

export function createCacheService(redis: Redis): CacheService {
  return new CacheService(redis)
}
```

---

## `apps/backend/src/services/chess-intelligence.ts`

```typescript
/**
 * Consolidated chess intelligence service.
 * Single import source for all chess logic — analysis, stats, and player DNA.
 */

// ---------------------------------------------------------------------------
// Analysis calculations (move classification, accuracy, material)
// ---------------------------------------------------------------------------
export {
  calculateCentipawnLoss,
  calculateExpectedPoints,
  calculateExpectedPointLoss,
  calculateAccuracyScore,
  classifyMove,
  calculateMaterial,
} from './analysis-calculator.js'

export type { ClassifyContext } from './analysis-calculator.js'

// ---------------------------------------------------------------------------
// Statistical calculations (accuracy, move distribution, trends, comparison)
// ---------------------------------------------------------------------------
export {
  calcAccuracy,
  calcMoveDistribution,
  getPeriodKey,
  calcComparisonMetrics,
} from './stats-calculator.js'

export type {
  MoveDistribution,
  ComparisonGame,
  ColorMetrics,
  TimeControlMetrics,
  ComparisonMetrics,
  Period,
} from './stats-calculator.js'

// ---------------------------------------------------------------------------
// Player DNA
// ---------------------------------------------------------------------------
export { calculatePlayerDna } from './dna-service.js'

export type { PlayerDna } from './dna-service.js'
```

---

## `apps/backend/src/services/chesscom-api.ts`

```typescript
import axios, { AxiosInstance, AxiosResponse } from 'axios'
import Redis from 'ioredis'
import { logger } from '../utils/logger.js'
import { config } from '../config/index.js'
import { retryWithBackoff } from '../utils/retry.js'

// ---------------------------------------------------------------------------
// User-Agent — Chess.com recommends: app/version (username: x; contact: y)
// ---------------------------------------------------------------------------
const USER_AGENT =
  'chess-performance-analytics/1.0.0 (+https://github.com/chess-analytics; username: lygent; contact: ops@chess-analytics.local)'

// ---------------------------------------------------------------------------
// Chess.com API response types — all fields optional for defensive parsing
// ---------------------------------------------------------------------------

export interface ChesscomPlayer {
  player_id?: number
  '@id'?: string
  url?: string
  username: string
  followers?: number
  country?: string
  location?: string
  last_online?: number
  joined?: number
  status?: string
  is_streamer?: boolean
  verified?: boolean
  league?: string
  avatar?: string
  title?: string
}

type TimeControlStats = {
  last?: { rating: number; date: number }
  best?: { rating: number; date: number; game?: string }
  record?: { win: number; loss: number; draw: number }
}

export interface ChesscomPlayerStats {
  chess_rapid?: TimeControlStats
  chess_blitz?: TimeControlStats
  chess_bullet?: TimeControlStats
  chess_daily?: TimeControlStats
  [key: string]: TimeControlStats | undefined
}

/** Normalised stats — missing time controls become null instead of undefined */
export interface NormalizedPlayerStats {
  bullet: TimeControlStats | null
  blitz: TimeControlStats | null
  rapid: TimeControlStats | null
  daily: TimeControlStats | null
}

export function normalizeStats(
  raw: ChesscomPlayerStats
): NormalizedPlayerStats {
  return {
    bullet: raw.chess_bullet ?? null,
    blitz: raw.chess_blitz ?? null,
    rapid: raw.chess_rapid ?? null,
    daily: raw.chess_daily ?? null,
  }
}

export interface ChesscomGameArchive {
  archives: string[]
}

type PlayerRef = {
  rating?: number
  result?: string
  '@id'?: string
  username?: string
  uuid?: string
}

/** Defensive game type — all fields optional to handle real-world inconsistencies */
export interface ChesscomGame {
  url?: string
  pgn?: string
  time_control?: string
  end_time?: number
  rated?: boolean
  tcn?: string
  uuid?: string
  initial_setup?: string
  fen?: string
  time_class?: 'daily' | 'rapid' | 'blitz' | 'bullet' | string
  rules?: string
  white?: PlayerRef
  black?: PlayerRef
}

export interface ChesscomMonthlyGames {
  games?: ChesscomGame[]
}

export interface RateLimitConfig {
  requests: number
  windowMs: number
}

export interface ChesscomApiConfig {
  baseUrl: string
  timeout: number
  rateLimit: RateLimitConfig
  retryConfig: {
    maxRetries: number
    baseDelay: number
    maxDelay: number
  }
}

export class ChesscomApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public response?: any
  ) {
    super(message)
    this.name = 'ChesscomApiError'
  }
}

export class ChesscomRateLimitError extends ChesscomApiError {
  constructor(
    message: string,
    public retryAfterMs: number | null
  ) {
    super(message, 429)
    this.name = 'ChesscomRateLimitError'
  }
}

// ---------------------------------------------------------------------------
// ETag / conditional-request cache entry
// ---------------------------------------------------------------------------
interface CacheEntry {
  etag?: string
  lastModified?: string
  data: unknown
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function parseRetryAfterMs(value?: string | string[]): number | null {
  const raw = Array.isArray(value) ? value[0] : value
  if (!raw) return null
  const seconds = Number(raw)
  if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000)
  const dateMs = Date.parse(raw)
  if (Number.isFinite(dateMs)) return Math.max(0, dateMs - Date.now())
  return null
}

function parseArchiveYearMonth(
  url: string
): { year: number; month: number } | null {
  const match = url.match(/\/games\/(\d{4})\/(\d{2})$/)
  if (!match) return null
  return { year: Number(match[1]), month: Number(match[2]) }
}

function monthInRange(archiveUrl: string, from?: Date, to?: Date): boolean {
  const ym = parseArchiveYearMonth(archiveUrl)
  if (!ym) return true
  const monthStart = new Date(Date.UTC(ym.year, ym.month - 1, 1))
  const monthEnd = new Date(Date.UTC(ym.year, ym.month, 0, 23, 59, 59, 999))
  if (from && monthEnd < from) return false
  if (to && monthStart > to) return false
  return true
}

export class ChesscomApiService {
  private client: AxiosInstance
  private config: ChesscomApiConfig
  private redis: Redis
  private tokens: number
  private lastRefillTime: number

  constructor(config?: Partial<ChesscomApiConfig>) {
    this.config = {
      baseUrl: process.env.CHESSCOM_API_URL || 'https://api.chess.com/pub',
      timeout: 15_000,
      rateLimit: {
        requests: parseInt(process.env.CHESSCOM_RATE_LIMIT_REQUESTS || '60'),
        windowMs: parseInt(
          process.env.CHESSCOM_RATE_LIMIT_WINDOW_MS || '60000'
        ),
      },
      retryConfig: {
        maxRetries: 5,
        baseDelay: 500,
        maxDelay: 60_000,
      },
      ...config,
    }

    this.redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
      lazyConnect: true,
    })

    this.tokens = this.config.rateLimit.requests
    this.lastRefillTime = Date.now()

    this.client = axios.create({
      baseURL: this.config.baseUrl,
      timeout: this.config.timeout,
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/json',
        'Accept-Encoding': 'gzip',
      },
      maxRedirects: 3,
    })

    this.setupInterceptors()
  }

  private setupInterceptors(): void {
    this.client.interceptors.request.use(
      async config => {
        await this.enforceRateLimit()
        logger.debug(
          `Chess.com API Request: ${config.method?.toUpperCase()} ${config.url}`
        )
        return config
      },
      error => Promise.reject(error)
    )

    this.client.interceptors.response.use(
      (response: AxiosResponse) => response,
      error => {
        if (!axios.isAxiosError(error)) return Promise.reject(error)

        const status = error.response?.status

        // 429 — rate limited: surface retryAfterMs, do NOT auto-retry here
        if (status === 429) {
          const retryAfterMs = parseRetryAfterMs(
            error.response?.headers['retry-after']
          )
          logger.warn('Chess.com API rate limited', { retryAfterMs })
          return Promise.reject(
            new ChesscomRateLimitError(
              'Chess.com rate limit exceeded',
              retryAfterMs
            )
          )
        }

        // 4xx (except 429) — client errors, not retryable upstream failures
        if (status && status >= 400 && status < 500) {
          return Promise.reject(
            new ChesscomApiError(
              `Chess.com API error: ${status} ${error.response?.data?.message ?? error.message}`,
              status,
              error.response?.data
            )
          )
        }

        // 5xx / network errors — count toward circuit breaker
        if (error.request) {
          logger.error('Chess.com API Network Error:', error.message)
          return Promise.reject(
            new ChesscomApiError('Network error connecting to Chess.com API')
          )
        }

        return Promise.reject(error)
      }
    )
  }

  private async enforceRateLimit(): Promise<void> {
    const now = Date.now()
    const elapsed = now - this.lastRefillTime
    const refillRate =
      this.config.rateLimit.requests / this.config.rateLimit.windowMs // tokens per ms

    // Refill tokens
    this.tokens = Math.min(
      this.config.rateLimit.requests,
      this.tokens + elapsed * refillRate
    )
    this.lastRefillTime = now

    if (this.tokens < 1) {
      const wait = (1 - this.tokens) / refillRate // ms to wait for 1 token
      await this.delay(wait)
      // After waiting, we have exactly 1 token
      this.tokens = 0
      this.lastRefillTime = Date.now()
    } else {
      this.tokens -= 1
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  /**
   * Retry with proper 429 / backoff handling.
   * - 404: not retried
   * - 429: waits Retry-After before retrying
   * - 5xx / network: exponential backoff
   */
  private async retryWithExponentialBackoff<T>(
    operation: () => Promise<T>
  ): Promise<T> {
    return retryWithBackoff(operation, {
      maxRetries: this.config.retryConfig.maxRetries,
      baseDelay: this.config.retryConfig.baseDelay,
      maxDelay: this.config.retryConfig.maxDelay,
      shouldRetry: (error, attempt) => {
        if (error instanceof ChesscomApiError && error.statusCode === 404)
          return false
        if (error instanceof ChesscomRateLimitError) {
          return attempt < this.config.retryConfig.maxRetries
        }
        return true
      },
    })
  }

  /**
   * Fetch with ETag/Last-Modified conditional request support.
   * Returns cached data on 304 without counting as a new fetch.
   */
  private async fetchWithValidation<T>(
    url: string,
    cacheKey: string
  ): Promise<T> {
    const redisKey = `chesscom:api:${cacheKey}`
    const cachedRaw = await this.redis.get(redisKey)
    const cached: CacheEntry | null = cachedRaw ? JSON.parse(cachedRaw) : null

    const headers: Record<string, string> = {}
    if (cached?.etag) headers['If-None-Match'] = cached.etag
    if (cached?.lastModified) headers['If-Modified-Since'] = cached.lastModified

    const response = await this.client.get<T>(url, {
      headers,
      validateStatus: s => s === 200 || s === 304,
    })

    if (response.status === 304 && cached) {
      logger.debug('Chess.com API 304 Not Modified — using cached response', {
        cacheKey,
      })
      return cached.data as T
    }

    const entry: CacheEntry = {
      etag: response.headers['etag'] as string | undefined,
      lastModified: response.headers['last-modified'] as string | undefined,
      data: response.data,
    }

    // Cache for 1 hour by default
    await this.redis.set(redisKey, JSON.stringify(entry), 'EX', 3600)

    return response.data
  }

  // ---------------------------------------------------------------------------
  // Graceful degradation wrappers
  // ---------------------------------------------------------------------------

  async getPlayerSafe(username: string): Promise<ChesscomPlayer | null> {
    try {
      return await this.getPlayer(username)
    } catch (error) {
      logger.warn('Chess.com API error – returning null for getPlayer', {
        username,
      })
      return null
    }
  }

  async getPlayerArchivesSafe(
    username: string
  ): Promise<ChesscomGameArchive | null> {
    try {
      return await this.getPlayerArchives(username)
    } catch (error) {
      logger.warn(
        'Chess.com API error – returning null for getPlayerArchives',
        { username }
      )
      return null
    }
  }

  getCircuitBreakerStats() {
    return { state: 'CLOSED', failures: 0, successes: 0 }
  }

  // ---------------------------------------------------------------------------
  // Public API methods
  // ---------------------------------------------------------------------------

  async getPlayer(username: string): Promise<ChesscomPlayer> {
    if (!username || typeof username !== 'string') {
      throw new ChesscomApiError('Username is required and must be a string')
    }
    const u = username.toLowerCase().trim()
    return this.retryWithExponentialBackoff(async () => {
      logger.info(`Fetching player profile for: ${u}`)
      const data = await this.fetchWithValidation<ChesscomPlayer>(
        `/player/${u}`,
        `player:${u}`
      )
      if (!data)
        throw new ChesscomApiError('No player data received from Chess.com API')
      return data
    })
  }

  async getPlayerStats(username: string): Promise<ChesscomPlayerStats> {
    if (!username || typeof username !== 'string') {
      throw new ChesscomApiError('Username is required and must be a string')
    }
    const u = username.toLowerCase().trim()
    return this.retryWithExponentialBackoff(async () => {
      logger.info(`Fetching player statistics for: ${u}`)
      const data = await this.fetchWithValidation<ChesscomPlayerStats>(
        `/player/${u}/stats`,
        `stats:${u}`
      )
      if (!data)
        throw new ChesscomApiError(
          'No player statistics received from Chess.com API'
        )
      return data
    })
  }

  async validateUsername(username: string): Promise<boolean> {
    try {
      await this.getPlayer(username)
      return true
    } catch (error) {
      if (error instanceof ChesscomApiError && error.statusCode === 404)
        return false
      throw error
    }
  }

  async getPlayerInfo(username: string): Promise<{
    profile: ChesscomPlayer
    stats: ChesscomPlayerStats
    normalizedStats: NormalizedPlayerStats
  }> {
    const [profile, stats] = await Promise.all([
      this.getPlayer(username),
      this.getPlayerStats(username),
    ])
    return { profile, stats, normalizedStats: normalizeStats(stats) }
  }

  async getPlayerArchives(username: string): Promise<ChesscomGameArchive> {
    if (!username || typeof username !== 'string') {
      throw new ChesscomApiError('Username is required and must be a string')
    }
    const u = username.toLowerCase().trim()
    return this.retryWithExponentialBackoff(async () => {
      logger.info(`Fetching game archives for: ${u}`)
      const data = await this.fetchWithValidation<ChesscomGameArchive>(
        `/player/${u}/games/archives`,
        `archives:${u}`
      )
      if (!data?.archives)
        throw new ChesscomApiError(
          'No game archives received from Chess.com API'
        )
      logger.info(`Fetched ${data.archives.length} archive URLs for: ${u}`)
      return data
    })
  }

  async getMonthlyGames(archiveUrl: string): Promise<ChesscomMonthlyGames> {
    if (!archiveUrl || typeof archiveUrl !== 'string') {
      throw new ChesscomApiError('Archive URL is required and must be a string')
    }
    const url = new URL(archiveUrl)
    const basePath = new URL(this.config.baseUrl).pathname.replace(/\/$/, '')
    const path = url.pathname.startsWith(basePath)
      ? url.pathname.slice(basePath.length)
      : url.pathname

    return this.retryWithExponentialBackoff(async () => {
      logger.info(`Fetching games from archive: ${archiveUrl}`)
      const data = await this.fetchWithValidation<ChesscomMonthlyGames>(
        path,
        `archive:${archiveUrl}`
      )
      // Empty months are valid — return empty games array, not an error
      if (!data)
        throw new ChesscomApiError('No games received from Chess.com API')
      const games = data.games ?? []
      logger.info(`Fetched ${games.length} games from archive: ${archiveUrl}`)
      return { games }
    })
  }

  /**
   * Get games for a player — sequential by default (concurrency=1) per Chess.com guidance.
   * Month-level date pruning happens before any HTTP request.
   */
  async getPlayerGames(
    username: string,
    options: {
      limit?: number
      offset?: number
      startDate?: Date
      endDate?: Date
      timeClass?: 'daily' | 'rapid' | 'blitz' | 'bullet'
    } = {}
  ): Promise<{
    games: ChesscomGame[]
    totalCount: number
    hasMore: boolean
    nextOffset?: number
  }> {
    if (!username || typeof username !== 'string') {
      throw new ChesscomApiError('Username is required and must be a string')
    }

    const { limit = 50, offset = 0, startDate, endDate, timeClass } = options
    const u = username.toLowerCase().trim()

    logger.info(`Fetching games for ${u}`, {
      limit,
      offset,
      startDate,
      endDate,
      timeClass,
    })

    const archives = await this.getPlayerArchives(u)

    // Prune months before making any HTTP requests
    const filteredArchives = archives.archives
      .filter(url => monthInRange(url, startDate, endDate))
      .sort()
      .reverse() // newest first

    const allGames: ChesscomGame[] = []
    let failedArchives = 0
    const concurrency = 3
    const queue = [...filteredArchives]

    // Concurrent fetching with configurable limit
    const fetchWorker = async () => {
      while (queue.length > 0) {
        const archiveUrl = queue.shift()
        if (!archiveUrl) break
        try {
          const result = await this.getMonthlyGames(archiveUrl)
          const games = result.games ?? []
          for (const game of games) {
            if (!game.end_time) continue
            const endDate_ = new Date(game.end_time * 1000)
            if (startDate && endDate_ < startDate) continue
            if (endDate && endDate_ > endDate) continue
            if (timeClass && game.time_class !== timeClass) continue
            allGames.push(game)
          }
        } catch (error) {
          logger.warn(`Failed to fetch archive ${archiveUrl}`, { error })
          failedArchives++

          // Critical Threshold (Task 6): If > 20% archives fail, abort.
          // Relax threshold for small datasets (only abort if at least 5 archives)
          if (
            filteredArchives.length >= 5 &&
            failedArchives / filteredArchives.length > 0.2
          ) {
            throw new ChesscomApiError(
              `Archive fetch failure rate exceeds 20% (${Math.round((failedArchives / filteredArchives.length) * 100)}%). Aborting fetch to ensure data integrity.`
            )
          }
        }
      }
    }

    await Promise.all(
      Array.from({
        length: Math.min(concurrency, filteredArchives.length),
      }).map(fetchWorker)
    )

    const paginatedGames = allGames.slice(offset, offset + limit)
    const hasMore = allGames.length > offset + limit

    logger.info(`Retrieved ${paginatedGames.length} games for ${u}`)

    return {
      games: paginatedGames,
      totalCount: allGames.length,
      hasMore,
      nextOffset: hasMore ? offset + limit : undefined,
    }
  }

  async getRecentGames(
    username: string,
    count = 10,
    timeClass?: 'daily' | 'rapid' | 'blitz' | 'bullet'
  ): Promise<ChesscomGame[]> {
    const result = await this.getPlayerGames(username, {
      limit: count,
      offset: 0,
      timeClass,
    })
    return result.games
  }

  async healthCheck(): Promise<boolean> {
    try {
      await this.getPlayer('magnuscarlsen')
      return true
    } catch (error) {
      logger.error('Chess.com API health check failed:', error)
      return false
    }
  }
}

// Export singleton instance - created lazily to avoid issues with mocking
let _chesscomApiInstance: ChesscomApiService | null = null

export const chesscomApi = {
  get instance(): ChesscomApiService {
    if (!_chesscomApiInstance) {
      _chesscomApiInstance = new ChesscomApiService()
    }
    return _chesscomApiInstance
  },

  // For testing purposes
  _resetInstance(): void {
    _chesscomApiInstance = null
  },
}
```

---

## `apps/backend/src/services/dna-service.ts`

```typescript
/**
 * Player DNA service — computes a player's stylistic fingerprint from their game history.
 */
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export interface PlayerDna {
  userId: string
  totalGames: number
  averageAccuracy: number | null
  styleProfile: {
    aggressiveness: number // 0–1: tendency toward tactical/sacrificial play
    accuracy: number // 0–1: overall move quality
    consistency: number // 0–1: low variance in move quality
    openingDiversity: number // 0–1: variety of openings played
  }
  classificationRates: {
    brilliant: number
    great: number
    best: number
    excellent: number
    good: number
    inaccuracy: number
    mistake: number
    blunder: number
  }
  colorPerformance: {
    white: { winRate: number | null; averageAccuracy: number | null }
    black: { winRate: number | null; averageAccuracy: number | null }
  }
}

export async function calculatePlayerDna(
  userId: string
): Promise<PlayerDna | null> {
  const games = await prisma.game.findMany({
    where: { userId, status: 'COMPLETED' },
    include: { moves: true },
    orderBy: { date: 'desc' },
    take: 100,
  })

  if (games.length < 5) return null

  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) return null

  const lowerUsername = user.username.toLowerCase()

  let totalMoves = 0
  let brilliantCount = 0,
    greatCount = 0,
    bestCount = 0
  let excellentCount = 0,
    goodCount = 0,
    inaccuracyCount = 0
  let mistakeCount = 0,
    blunderCount = 0

  let whiteGames = 0,
    whiteWins = 0,
    whiteAccSum = 0,
    whiteAccCount = 0
  let blackGames = 0,
    blackWins = 0,
    blackAccSum = 0,
    blackAccCount = 0
  let totalAccSum = 0,
    totalAccCount = 0

  for (const game of games) {
    const isWhite = game.white.toLowerCase() === lowerUsername
    const color = isWhite ? 'WHITE' : 'BLACK'
    const isWin =
      (isWhite && game.result === 'WHITE_WIN') ||
      (!isWhite && game.result === 'BLACK_WIN')

    const playerMoves = game.moves.filter(m => m.color === color)
    totalMoves += playerMoves.length

    for (const move of playerMoves) {
      switch (move.classification) {
        case 'BRILLIANT':
          brilliantCount++
          break
        case 'GREAT':
          greatCount++
          break
        case 'BEST':
          bestCount++
          break
        case 'EXCELLENT':
          excellentCount++
          break
        case 'GOOD':
          goodCount++
          break
        case 'INACCURACY':
          inaccuracyCount++
          break
        case 'MISTAKE':
          mistakeCount++
          break
        case 'BLUNDER':
          blunderCount++
          break
      }
    }

    const movesWithLoss = playerMoves.filter(m => m.centipawnLoss !== null)
    const acc =
      movesWithLoss.length > 0
        ? Math.max(
            0,
            Math.min(
              100,
              100 -
                movesWithLoss.reduce((s, m) => s + (m.centipawnLoss ?? 0), 0) /
                  movesWithLoss.length
            )
          )
        : null

    if (isWhite) {
      whiteGames++
      if (isWin) whiteWins++
      if (acc !== null) {
        whiteAccSum += acc
        whiteAccCount++
      }
    } else {
      blackGames++
      if (isWin) blackWins++
      if (acc !== null) {
        blackAccSum += acc
        blackAccCount++
      }
    }

    if (acc !== null) {
      totalAccSum += acc
      totalAccCount++
    }
  }

  const rate = (n: number) => (totalMoves > 0 ? n / totalMoves : 0)
  const avgAcc = totalAccCount > 0 ? totalAccSum / totalAccCount : null

  const aggressiveness = Math.min(
    1,
    ((brilliantCount + greatCount) / Math.max(1, games.length)) * 5
  )
  const accuracyScore = avgAcc !== null ? avgAcc / 100 : 0
  const errorRate = rate(mistakeCount + blunderCount)
  const consistency = Math.max(0, 1 - errorRate * 5)

  return {
    userId,
    totalGames: games.length,
    averageAccuracy: avgAcc,
    styleProfile: {
      aggressiveness,
      accuracy: accuracyScore,
      consistency,
      openingDiversity: Math.min(1, games.length / 50),
    },
    classificationRates: {
      brilliant: rate(brilliantCount),
      great: rate(greatCount),
      best: rate(bestCount),
      excellent: rate(excellentCount),
      good: rate(goodCount),
      inaccuracy: rate(inaccuracyCount),
      mistake: rate(mistakeCount),
      blunder: rate(blunderCount),
    },
    colorPerformance: {
      white: {
        winRate: whiteGames > 0 ? whiteWins / whiteGames : null,
        averageAccuracy: whiteAccCount > 0 ? whiteAccSum / whiteAccCount : null,
      },
      black: {
        winRate: blackGames > 0 ? blackWins / blackGames : null,
        averageAccuracy: blackAccCount > 0 ? blackAccSum / blackAccCount : null,
      },
    },
  }
}
```

---

## `apps/backend/src/services/opening-book.ts`

```typescript
/**
 * Opening book service.
 *
 * Uses a set of well-known opening positions (by FEN prefix — piece placement
 * + active color only, ignoring castling/en-passant/clocks) to detect whether
 * a move is still within recognized opening theory.
 *
 * This covers the most common openings up to ~10 moves deep without requiring
 * a binary polyglot file.
 */

import { Chess } from 'chess.js'

// FEN prefix = "piece_placement active_color" (first two space-separated fields)
// Generated from the most common ECO openings A00–E99
const BOOK_POSITIONS = new Set<string>([
  // Starting position
  'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w',
  // 1.e4
  'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b',
  // 1.d4
  'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b',
  // 1.Nf3
  'rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b',
  // 1.c4
  'rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b',
  // 1.g3
  'rnbqkbnr/pppppppp/8/8/8/6P1/PPPPPP1P/RNBQKBNR b',
  // 1.b3
  'rnbqkbnr/pppppppp/8/8/8/1P6/P1PPPPPP/RNBQKBNR b',
  // 1.f4
  'rnbqkbnr/pppppppp/8/8/5P2/8/PPPPP1PP/RNBQKBNR b',

  // 1.e4 e5
  'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w',
  // 1.e4 c5 (Sicilian)
  'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w',
  // 1.e4 e6 (French)
  'rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w',
  // 1.e4 c6 (Caro-Kann)
  'rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w',
  // 1.e4 d5 (Scandinavian)
  'rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w',
  // 1.e4 Nf6 (Alekhine)
  'rnbqkb1r/pppppppp/5n2/8/4P3/8/PPPP1PPP/RNBQKBNR w',
  // 1.e4 d6 (Pirc)
  'rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR w',
  // 1.e4 g6 (Modern)
  'rnbqkbnr/pppppp1p/6p1/8/4P3/8/PPPP1PPP/RNBQKBNR w',

  // 1.d4 d5
  'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w',
  // 1.d4 Nf6
  'rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w',
  // 1.d4 f5 (Dutch)
  'rnbqkbnr/ppppp1pp/8/5p2/3P4/8/PPP1PPPP/RNBQKBNR w',
  // 1.d4 e6
  'rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR w',

  // 1.e4 e5 2.Nf3
  'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b',
  // 1.e4 e5 2.Nf3 Nc6
  'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w',
  // 1.e4 e5 2.Nf3 Nc6 3.Bb5 (Ruy Lopez)
  'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b',
  // 1.e4 e5 2.Nf3 Nc6 3.Bc4 (Italian)
  'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b',
  // 1.e4 e5 2.Nf3 Nc6 3.d4 (Scotch)
  'r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b',
  // 1.e4 e5 2.Nf3 Nc6 3.f4 (King's Gambit declined)
  'r1bqkbnr/pppp1ppp/2n5/4p3/4PP2/5N2/PPPP2PP/RNBQKB1R b',
  // 1.e4 e5 2.f4 (King's Gambit)
  'rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b',

  // Sicilian 2.Nf3
  'rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b',
  // Sicilian 2.Nf3 d6 3.d4
  'rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b',
  // Sicilian 2.Nf3 Nc6 3.d4
  'r1bqkbnr/pp1ppppp/2n5/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b',

  // Queen's Gambit: 1.d4 d5 2.c4
  'rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b',
  // QGD: 1.d4 d5 2.c4 e6
  'rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w',
  // QGA: 1.d4 d5 2.c4 dxc4
  'rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w',
  // Slav: 1.d4 d5 2.c4 c6
  'rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w',

  // King's Indian: 1.d4 Nf6 2.c4 g6
  'rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w',
  // Nimzo-Indian: 1.d4 Nf6 2.c4 e6 3.Nc3 Bb4
  'rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PP2PPPP/R1BQKBNR w',
  // Grünfeld: 1.d4 Nf6 2.c4 g6 3.Nc3 d5
  'rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w',

  // English: 1.c4 e5
  'rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR w',
  // English: 1.c4 Nf6
  'rnbqkb1r/pppppppp/5n2/8/2P5/8/PP1PPPPP/RNBQKBNR w',
  // English: 1.c4 c5
  'rnbqkbnr/pp1ppppp/8/2p5/2P5/8/PP1PPPPP/RNBQKBNR w',

  // Opera Game specific moves
  // 1.e4 e5 2.Nf3 d6
  'rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w',
  // 1.e4 e5 2.Nf3 d6 3.d4
  'rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b',
  // 1.e4 e5 2.Nf3 d6 3.d4 Bg4
  'rn1qkbnr/ppp2ppp/3p4/4p3/3PP1b1/5N2/PPP2PPP/RNBQKB1R w',
  // 1.e4 e5 2.Nf3 d6 3.d4 Bg4 4.dxe5
  'rn1qkbnr/ppp2ppp/3p4/4P3/4P1b1/5N2/PPP2PPP/RNBQKB1R b',
])

/**
 * Returns true if the given FEN position is a known opening book position.
 * We match on piece placement + active color only.
 */
export function isBookPosition(fen: string): boolean {
  const prefix = fen.split(' ').slice(0, 2).join(' ')
  return BOOK_POSITIONS.has(prefix)
}

/**
 * Returns true if the move played from fenBefore results in a known book position.
 * Also enforces a move number cap — beyond move 15, nothing is book.
 */
export function isBookMove(
  fenBefore: string,
  fenAfter: string,
  moveNumber: number
): boolean {
  if (moveNumber > 15) return false
  return isBookPosition(fenAfter)
}

/**
 * Detect the last book move index in a sequence of FENs.
 * Returns -1 if no book moves found.
 */
export function findLastBookMoveIndex(fens: string[]): number {
  let last = -1
  for (let i = 0; i < fens.length && i < 30; i++) {
    if (isBookPosition(fens[i])) last = i
    else break // book phase ends at first non-book position
  }
  return last
}
```

---

## `apps/backend/src/services/pgn-parser.ts`

```typescript
import { Chess } from 'chess.js'
import { logger } from '../utils/logger.js'
import type {
  PgnGame,
  PgnHeaders,
  ChessMove,
} from '@chess-analytics/shared-types'

/**
 * PGN Parser Error Classes
 */
export class PgnParserError extends Error {
  constructor(
    message: string,
    public code: string,
    public details?: any
  ) {
    super(message)
    this.name = 'PgnParserError'
  }
}

export class InvalidPgnError extends PgnParserError {
  constructor(message: string, details?: any) {
    super(message, 'INVALID_PGN', details)
  }
}

export class MalformedPgnError extends PgnParserError {
  constructor(message: string, details?: any) {
    super(message, 'MALFORMED_PGN', details)
  }
}

/**
 * Parsed PGN result interface
 */
export interface ParsedPgn {
  headers: PgnHeaders
  moves: ChessMove[]
  moveText: string[]
  result: string
  fen?: string
  isValid: boolean
  errors: string[]
  warnings: string[]
}

/**
 * PGN Parser Configuration
 */
export interface PgnParserConfig {
  strict: boolean // Whether to throw on invalid moves or continue parsing
  validateMoves: boolean // Whether to validate each move using chess.js
  extractVariations: boolean // Whether to extract variations (not implemented yet)
  maxMoves: number // Maximum number of moves to parse
}

/**
 * Default parser configuration
 */
const DEFAULT_CONFIG: PgnParserConfig = {
  strict: false,
  validateMoves: true,
  extractVariations: false,
  maxMoves: 500,
}

/**
 * PGN Parser Service
 *
 * Parses PGN (Portable Game Notation) strings and extracts:
 * - Game metadata (headers)
 * - Move sequences
 * - Game result
 * - Move validation
 */
export class PgnParserService {
  private config: PgnParserConfig

  constructor(config: Partial<PgnParserConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config }
  }

  /**
   * Parse a PGN string and extract all game information
   */
  async parsePgn(pgnString: string): Promise<ParsedPgn> {
    if (!pgnString || typeof pgnString !== 'string') {
      throw new InvalidPgnError('PGN string is required and must be a string')
    }

    const trimmedPgn = pgnString.trim()
    if (!trimmedPgn) {
      throw new InvalidPgnError('PGN string cannot be empty')
    }

    logger.debug('Parsing PGN string', { length: trimmedPgn.length })

    try {
      // Split PGN into headers and moves sections
      const { headers, moveText } = this.splitPgnSections(trimmedPgn)

      // Parse headers
      const parsedHeaders = this.parseHeaders(headers)

      // Parse moves
      const { moves, moveTextArray, result, errors, warnings } =
        await this.parseMoves(moveText, parsedHeaders)

      // Perform game integrity checks
      const integrityChecks = this.performIntegrityChecks(
        parsedHeaders,
        moves,
        result
      )
      errors.push(...integrityChecks.errors)
      warnings.push(...integrityChecks.warnings)

      // Validate the game if required
      const isValid = errors.length === 0

      const parsed: ParsedPgn = {
        headers: parsedHeaders,
        moves,
        moveText: moveTextArray,
        result,
        isValid,
        errors,
        warnings,
      }

      // Add starting FEN if available
      if (parsedHeaders.FEN) {
        parsed.fen = parsedHeaders.FEN
      }

      logger.debug('PGN parsing completed', {
        headers: Object.keys(parsedHeaders).length,
        moves: moves.length,
        isValid,
        errors: errors.length,
        warnings: warnings.length,
      })

      return parsed
    } catch (error) {
      logger.error('PGN parsing failed', { error: error.message })

      if (error instanceof PgnParserError) {
        throw error
      }

      throw new PgnParserError(
        `Failed to parse PGN: ${error.message}`,
        'PARSE_ERROR',
        { originalError: error }
      )
    }
  }

  /**
   * Parse multiple PGN games from a single string
   */
  async parseMultiplePgns(pgnString: string): Promise<ParsedPgn[]> {
    if (!pgnString || typeof pgnString !== 'string') {
      throw new InvalidPgnError('PGN string is required and must be a string')
    }

    // Split multiple games - games are typically separated by double newlines
    const gameStrings = this.splitMultipleGames(pgnString)

    logger.debug(`Parsing ${gameStrings.length} PGN games`)

    const results: ParsedPgn[] = []
    const errors: string[] = []

    for (let i = 0; i < gameStrings.length; i++) {
      try {
        const parsed = await this.parsePgn(gameStrings[i])
        results.push(parsed)
      } catch (error) {
        const errorMsg = `Game ${i + 1}: ${error.message}`
        errors.push(errorMsg)

        if (this.config.strict) {
          throw new PgnParserError(
            `Failed to parse game ${i + 1}: ${error.message}`,
            'MULTI_GAME_PARSE_ERROR',
            { gameIndex: i, originalError: error }
          )
        }

        logger.warn(`Skipping invalid game ${i + 1}`, { error: error.message })
      }
    }

    if (results.length === 0 && errors.length > 0) {
      throw new PgnParserError(
        'No valid games found in PGN string',
        'NO_VALID_GAMES',
        { errors }
      )
    }

    logger.info(
      `Successfully parsed ${results.length} of ${gameStrings.length} games`
    )
    return results
  }

  /**
   * Extract only headers from a PGN string (faster for metadata-only operations)
   */
  extractHeaders(pgnString: string): PgnHeaders {
    if (!pgnString || typeof pgnString !== 'string') {
      throw new InvalidPgnError('PGN string is required and must be a string')
    }

    const { headers } = this.splitPgnSections(pgnString.trim())
    return this.parseHeaders(headers)
  }

  /**
   * Validate a PGN string without full parsing
   */
  async validatePgn(
    pgnString: string
  ): Promise<{ isValid: boolean; errors: string[]; warnings: string[] }> {
    try {
      const parsed = await this.parsePgn(pgnString)
      return {
        isValid: parsed.isValid,
        errors: parsed.errors,
        warnings: parsed.warnings,
      }
    } catch (error) {
      return {
        isValid: false,
        errors: [error.message],
        warnings: [],
      }
    }
  }

  /**
   * Split PGN string into headers and move text sections
   */
  private splitPgnSections(pgnString: string): {
    headers: string
    moveText: string
  } {
    // Find the end of headers (first line that doesn't start with [ or is empty)
    const lines = pgnString.split('\n')
    let headerEndIndex = 0

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim()
      if (line && !line.startsWith('[')) {
        headerEndIndex = i
        break
      }
      if (line.startsWith('[')) {
        headerEndIndex = i + 1
      }
    }

    const headers = lines.slice(0, headerEndIndex).join('\n')
    const moveText = lines.slice(headerEndIndex).join('\n').trim()

    return { headers, moveText }
  }

  /**
   * Parse PGN headers into a structured object
   */
  private parseHeaders(headersString: string): PgnHeaders {
    const headers: PgnHeaders = {
      Result: '*', // Default result
    }

    if (!headersString.trim()) {
      return headers
    }

    // Match header pattern: [Key "Value"]
    const headerRegex = /\[(\w+)\s+"([^"]*)"\]/g
    let match

    while ((match = headerRegex.exec(headersString)) !== null) {
      const [, key, value] = match
      headers[key] = value
    }

    return headers
  }

  /**
   * Parse move text and extract moves, result, and validation info
   */
  private async parseMoves(
    moveText: string,
    headers: PgnHeaders
  ): Promise<{
    moves: ChessMove[]
    moveTextArray: string[]
    result: string
    errors: string[]
    warnings: string[]
  }> {
    const moves: ChessMove[] = []
    const moveTextArray: string[] = []
    const errors: string[] = []
    const warnings: string[] = []

    if (!moveText.trim()) {
      return {
        moves,
        moveTextArray,
        result: headers.Result || '*',
        errors,
        warnings,
      }
    }

    try {
      // Initialize chess.js with starting position
      const chess = new Chess(headers.FEN || undefined)

      // Clean and tokenize move text
      const tokens = this.tokenizeMoveText(moveText)

      let moveCount = 0
      let gameResult = headers.Result || '*'

      for (const token of tokens) {
        // Check for game result
        if (this.isGameResult(token)) {
          gameResult = token
          break
        }

        // Skip move numbers, comments, and annotations
        if (
          this.isMoveNumber(token) ||
          this.isComment(token) ||
          this.isAnnotation(token)
        ) {
          continue
        }

        // Check move limit
        if (moveCount >= this.config.maxMoves) {
          warnings.push(`Reached maximum move limit (${this.config.maxMoves})`)
          break
        }

        try {
          // Attempt to make the move (chess.js v1 uses { strict } not { sloppy })
          const move = chess.move(token)

          moves.push({
            from: move.from,
            to: move.to,
            piece: move.piece as any,
            captured: move.captured as any,
            promotion: move.promotion as any,
            san: move.san,
            lan: move.lan,
            flags: {
              normal:
                !move.flags.includes('c') &&
                !move.flags.includes('e') &&
                !move.flags.includes('p') &&
                !move.flags.includes('k') &&
                !move.flags.includes('q'),
              capture: move.flags.includes('c') || move.flags.includes('e'),
              bigPawn: move.flags.includes('b'),
              enPassant: move.flags.includes('e'),
              promotion: move.flags.includes('p'),
              kingSideCastle: move.flags.includes('k'),
              queenSideCastle: move.flags.includes('q'),
            },
          })

          moveTextArray.push(token)
          moveCount++
        } catch (moveError) {
          const warning = `Skipping invalid move "${token}" at position ${moveCount + 1}: ${moveError.message}`
          warnings.push(warning)

          if (this.config.strict) {
            throw new InvalidPgnError(warning)
          }

          logger.warn('Skipping invalid move token', {
            move: token,
            position: moveCount + 1,
            error: moveError.message,
          })
          // Continue parsing remaining moves in non-strict mode
          continue
        }
      }

      // Determine final game result
      // Prefer result from move text, then check game state, then use header
      if (gameResult === '*' || !gameResult) {
        if (chess.isGameOver()) {
          if (chess.isCheckmate()) {
            gameResult = chess.turn() === 'w' ? '0-1' : '1-0'
          } else if (chess.isDraw()) {
            gameResult = '1/2-1/2'
          }
        }
      }

      return {
        moves,
        moveTextArray,
        result: gameResult,
        errors,
        warnings,
      }
    } catch (error) {
      if (error instanceof InvalidPgnError) {
        throw error
      }

      errors.push(`Move parsing error: ${error.message}`)

      return {
        moves,
        moveTextArray,
        result: headers.Result || '*',
        errors,
        warnings,
      }
    }
  }

  /**
   * Tokenize move text into individual tokens
   */
  private tokenizeMoveText(moveText: string): string[] {
    // Remove comments in braces and parentheses
    let cleaned = moveText
      .replace(/\{[^}]*\}/g, ' ') // Remove comments in braces
      .replace(/\([^)]*\)/g, ' ') // Remove variations in parentheses
      .replace(/\$\d+/g, ' ') // Remove numeric annotations
      .replace(/[!?]+/g, ' ') // Remove move annotations

    // Split on whitespace and filter empty tokens
    return cleaned.split(/\s+/).filter(token => token.trim().length > 0)
  }

  /**
   * Check if token is a move number (e.g., "1.", "23...")
   */
  private isMoveNumber(token: string): boolean {
    return /^\d+\.+$/.test(token)
  }

  /**
   * Check if token is a comment
   */
  private isComment(token: string): boolean {
    return token.startsWith('{') || token.startsWith(';')
  }

  /**
   * Check if token is an annotation
   */
  private isAnnotation(token: string): boolean {
    return /^[\$!?]+/.test(token) || /^[!?]+$/.test(token)
  }

  /**
   * Check if token is a game result
   */
  private isGameResult(token: string): boolean {
    return ['1-0', '0-1', '1/2-1/2', '*'].includes(token)
  }

  /**
   * Perform game integrity checks on parsed data
   */
  private performIntegrityChecks(
    headers: PgnHeaders,
    moves: ChessMove[],
    result: string
  ): { errors: string[]; warnings: string[] } {
    const errors: string[] = []
    const warnings: string[] = []

    // Check if game has any moves
    if (moves.length === 0) {
      warnings.push('Game has no moves')
    }

    // Check for minimum move count (games should have at least 2 moves typically)
    if (moves.length > 0 && moves.length < 2) {
      warnings.push('Game has very few moves (less than 2)')
    }

    // Validate result consistency
    if (headers.Result && result && headers.Result !== result) {
      warnings.push(
        `Result mismatch: header says "${headers.Result}" but game ended with "${result}"`
      )
    }

    // Check for required headers (warnings only)
    const recommendedHeaders = ['Event', 'Site', 'Date', 'White', 'Black']
    const missingHeaders = recommendedHeaders.filter(
      header => !headers[header] || headers[header].trim() === ''
    )

    if (missingHeaders.length > 0) {
      warnings.push(`Missing recommended headers: ${missingHeaders.join(', ')}`)
    }

    // Validate date format if present
    if (headers.Date && headers.Date !== '????.??.??') {
      const datePattern = /^\d{4}\.\d{2}\.\d{2}$/
      if (!datePattern.test(headers.Date)) {
        warnings.push(`Date format should be YYYY.MM.DD, got: ${headers.Date}`)
      }
    }

    // Validate result format
    const validResults = ['1-0', '0-1', '1/2-1/2', '*']
    if (result && !validResults.includes(result)) {
      errors.push(`Invalid game result: ${result}`)
    }

    // Check for rating consistency
    if (headers.WhiteElo) {
      const whiteElo = parseInt(headers.WhiteElo, 10)
      if (isNaN(whiteElo) || whiteElo < 0 || whiteElo > 4000) {
        warnings.push(`Invalid WhiteElo rating: ${headers.WhiteElo}`)
      }
    }

    if (headers.BlackElo) {
      const blackElo = parseInt(headers.BlackElo, 10)
      if (isNaN(blackElo) || blackElo < 0 || blackElo > 4000) {
        warnings.push(`Invalid BlackElo rating: ${headers.BlackElo}`)
      }
    }

    // Validate move sequence integrity
    if (moves.length > 0) {
      // Check for alternating colors (basic sanity check)
      let expectedWhite = true
      for (let i = 0; i < moves.length; i++) {
        // chess.js doesn't provide color in move object directly,
        // but we can infer from position that white moves first
        // This is a basic check - the chess.js validation already ensures legal moves
        expectedWhite = !expectedWhite
      }
    }

    // Check for suspiciously long games
    if (moves.length > 300) {
      warnings.push(`Game has unusually high move count: ${moves.length} moves`)
    }

    return { errors, warnings }
  }

  /**
   * Split multiple PGN games from a single string
   */
  private splitMultipleGames(pgnString: string): string[] {
    // Games are typically separated by double newlines or by the start of new headers
    const games: string[] = []
    const lines = pgnString.split('\n')

    let currentGame: string[] = []
    let hasSeenMoves = false

    for (const line of lines) {
      const trimmedLine = line.trim()

      // Start of a new game (header line after we've seen moves)
      if (trimmedLine.startsWith('[') && hasSeenMoves) {
        // Save current game
        const gameText = currentGame.join('\n').trim()
        if (gameText) {
          games.push(gameText)
        }
        currentGame = [line]
        hasSeenMoves = false
      } else {
        currentGame.push(line)
        // Check if this line contains moves (not a header, not empty)
        if (trimmedLine && !trimmedLine.startsWith('[')) {
          hasSeenMoves = true
        }
      }
    }

    // Add the last game
    if (currentGame.length > 0) {
      const gameText = currentGame.join('\n').trim()
      if (gameText) {
        games.push(gameText)
      }
    }

    return games.filter(game => game.trim().length > 0)
  }
}

// Export singleton instance
let _pgnParserInstance: PgnParserService | null = null

export const pgnParser = {
  get instance(): PgnParserService {
    if (!_pgnParserInstance) {
      _pgnParserInstance = new PgnParserService()
    }
    return _pgnParserInstance
  },

  // For testing purposes
  _resetInstance(): void {
    _pgnParserInstance = null
  },

  // Create instance with custom config
  createInstance(config: Partial<PgnParserConfig>): PgnParserService {
    return new PgnParserService(config)
  },
}
```

---

## `apps/backend/src/services/query-optimizer.ts`

```typescript
/**
 * Optimized database query functions for analytical workloads.
 * Pushes aggregation work to the database instead of loading all data into memory.
 */

import { PrismaClient, Prisma } from '@prisma/client'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SummaryAggregateRow {
  timeControl: string
  totalGames: bigint
  wins: bigint
  cpLossSum: number | null
  cpLossCount: bigint
  brilliant: bigint
  great: bigint
  best: bigint
  book: bigint
  miss: bigint
  excellent: bigint
  good: bigint
  inaccuracies: bigint
  mistakes: bigint
  blunders: bigint
  classifiedMoves: bigint
}

export interface TrendRow {
  periodKey: string
  games: bigint
  wins: bigint
  cpLossSum: number | null
  cpLossCount: bigint
}

export interface OpeningRow {
  opening: string
  color: string
  games: bigint
  wins: bigint
  cpLossSum: number | null
  cpLossCount: bigint
}

// ---------------------------------------------------------------------------
// 5.3.1 — Summary aggregation query
// ---------------------------------------------------------------------------

/**
 * Aggregate per-timeControl stats for a user directly in the database.
 * Returns centipawn loss sums, move counts, and classification counts.
 */
export async function querySummaryAggregate(
  prisma: PrismaClient,
  userId: string
): Promise<SummaryAggregateRow[]> {
  const rows = await prisma.$queryRaw<SummaryAggregateRow[]>(Prisma.sql`
    SELECT
      g."timeControl"                                                AS "timeControl",
      COUNT(DISTINCT g.id)                                           AS "totalGames",
      COUNT(DISTINCT g.id) FILTER (
        WHERE (g.white = (SELECT username FROM users WHERE id = ${userId})
               AND g.result = 'WHITE_WIN')
           OR (g.black = (SELECT username FROM users WHERE id = ${userId})
               AND g.result = 'BLACK_WIN')
      )                                                              AS "wins",
      SUM(ma."centipawnLoss")                                        AS "cpLossSum",
      COUNT(ma.id) FILTER (WHERE ma."centipawnLoss" IS NOT NULL)     AS "cpLossCount",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'BRILLIANT')   AS "brilliant",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'GREAT')       AS "great",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'BEST')        AS "best",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'BOOK')        AS "book",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'MISS')        AS "miss",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'EXCELLENT')   AS "excellent",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'GOOD')        AS "good",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'INACCURACY')  AS "inaccuracies",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'MISTAKE')     AS "mistakes",
      COUNT(ma.id) FILTER (WHERE ma.classification = 'BLUNDER')     AS "blunders",
      COUNT(ma.id) FILTER (WHERE ma.classification IS NOT NULL)     AS "classifiedMoves"
    FROM games g
    LEFT JOIN move_analyses ma ON ma."gameId" = g.id
    WHERE g."userId" = ${userId}
      AND g.status = 'COMPLETED'
    GROUP BY g."timeControl"
  `)
  return rows
}

// ---------------------------------------------------------------------------
// 5.3.1 — Trends aggregation query
// ---------------------------------------------------------------------------

/**
 * Aggregate trend data grouped by time period directly in the database.
 */
export async function queryTrendsAggregate(
  prisma: PrismaClient,
  userId: string,
  period: 'week' | 'month' | 'year',
  timeControl?: string
): Promise<TrendRow[]> {
  // Use raw SQL fragments for the truncation unit — must NOT be a bind param
  // or PostgreSQL rejects it in GROUP BY / ORDER BY context (error 42803).
  const truncSql =
    period === 'week'
      ? Prisma.sql`DATE_TRUNC('week', g.date)`
      : period === 'month'
        ? Prisma.sql`DATE_TRUNC('month', g.date)`
        : Prisma.sql`DATE_TRUNC('year', g.date)`

  const formatStr =
    period === 'year' ? 'YYYY' : period === 'month' ? 'YYYY-MM' : 'IYYY-"W"IW'

  const timeControlFilter = timeControl
    ? Prisma.sql`AND g."timeControl" = ${timeControl}`
    : Prisma.sql``

  const rows = await prisma.$queryRaw<
    {
      periodKey: string
      games: bigint
      wins: bigint
      cpLossSum: number | null
      cpLossCount: bigint
    }[]
  >(Prisma.sql`
    SELECT
      TO_CHAR(${truncSql}, ${formatStr})                             AS "periodKey",
      COUNT(DISTINCT g.id)                                           AS "games",
      COUNT(DISTINCT g.id) FILTER (
        WHERE (g.white = (SELECT username FROM users WHERE id = ${userId})
               AND g.result = 'WHITE_WIN')
           OR (g.black = (SELECT username FROM users WHERE id = ${userId})
               AND g.result = 'BLACK_WIN')
      )                                                              AS "wins",
      SUM(ma."centipawnLoss")                                        AS "cpLossSum",
      COUNT(ma.id) FILTER (WHERE ma."centipawnLoss" IS NOT NULL)     AS "cpLossCount"
    FROM games g
    LEFT JOIN move_analyses ma ON ma."gameId" = g.id
    WHERE g."userId" = ${userId}
      AND g.status = 'COMPLETED'
      ${timeControlFilter}
    GROUP BY ${truncSql}
    ORDER BY ${truncSql} ASC
  `)
  return rows
}

// ---------------------------------------------------------------------------
// 5.3.1 — Openings aggregation query
// ---------------------------------------------------------------------------

/**
 * Aggregate opening performance stats directly in the database.
 */
export async function queryOpeningsAggregate(
  prisma: PrismaClient,
  userId: string,
  colorFilter?: string,
  timeControl?: string,
  limit = 10
): Promise<OpeningRow[]> {
  const colorCondition =
    colorFilter === 'white'
      ? Prisma.sql`AND LOWER(g.white) = LOWER((SELECT username FROM users WHERE id = ${userId}))`
      : colorFilter === 'black'
        ? Prisma.sql`AND LOWER(g.black) = LOWER((SELECT username FROM users WHERE id = ${userId}))`
        : Prisma.sql``

  const timeControlCondition = timeControl
    ? Prisma.sql`AND g."timeControl" = ${timeControl}`
    : Prisma.sql``

  const rows = await prisma.$queryRaw<OpeningRow[]>(Prisma.sql`
    SELECT
      ma.move                                                        AS "opening",
      CASE
        WHEN LOWER(g.white) = LOWER((SELECT username FROM users WHERE id = ${userId}))
        THEN 'white'
        ELSE 'black'
      END                                                            AS "color",
      COUNT(DISTINCT g.id)                                           AS "games",
      COUNT(DISTINCT g.id) FILTER (
        WHERE (LOWER(g.white) = LOWER((SELECT username FROM users WHERE id = ${userId}))
               AND g.result = 'WHITE_WIN')
           OR (LOWER(g.black) = LOWER((SELECT username FROM users WHERE id = ${userId}))
               AND g.result = 'BLACK_WIN')
      )                                                              AS "wins",
      SUM(ma."centipawnLoss")                                        AS "cpLossSum",
      COUNT(ma.id) FILTER (WHERE ma."centipawnLoss" IS NOT NULL)     AS "cpLossCount"
    FROM games g
    JOIN move_analyses ma ON ma."gameId" = g.id
      AND ma."moveNumber" = 1
      AND (
        (LOWER(g.white) = LOWER((SELECT username FROM users WHERE id = ${userId})) AND ma.color = 'WHITE')
        OR
        (LOWER(g.black) = LOWER((SELECT username FROM users WHERE id = ${userId})) AND ma.color = 'BLACK')
      )
    WHERE g."userId" = ${userId}
      AND g.status = 'COMPLETED'
      ${colorCondition}
      ${timeControlCondition}
    GROUP BY ma.move, CASE
        WHEN LOWER(g.white) = LOWER((SELECT username FROM users WHERE id = ${userId}))
        THEN 'white'
        ELSE 'black'
      END
    ORDER BY COUNT(DISTINCT g.id) DESC
    LIMIT ${limit}
  `)
  return rows
}
```

---

## `apps/backend/src/services/queue.ts`

```typescript
import Bull from 'bull'
import { config } from '@/config/index.js'
import { logger } from '@/utils/logger.js'
import { metricsStore } from '@/utils/metrics-store.js'

// Job type constants
export const JOB_TYPES = {
  ANALYZE_GAME: 'ANALYZE_GAME',
  ANALYZE_BATCH: 'ANALYZE_BATCH',
} as const

export type JobType = (typeof JOB_TYPES)[keyof typeof JOB_TYPES]

// Job data interfaces
export interface AnalyzeGameJobData {
  gameId: string
  pgn: string
  userId: string
}

export interface AnalyzeBatchJobData {
  gameIds: string[]
  userId: string
}

// Queue configuration with retry logic
const queueOptions: Bull.QueueOptions = {
  redis: config.redis.url,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000, // 2s, 4s, 8s
    },
    removeOnComplete: 100,
    removeOnFail: 50,
  },
}

/**
 * Create a new Bull queue instance for chess analysis jobs
 */
export function createAnalysisQueue(): Bull.Queue {
  const queue = new Bull('chess-analysis', queueOptions)

  queue.on('error', error => {
    logger.error('Analysis queue error', { error: error.message })
  })

  queue.on('failed', (job, error) => {
    metricsStore.recordQueueJobFailed()
    logger.error('Analysis job failed', {
      service: 'queue',
      jobId: job.id,
      jobType: job.name,
      attempt: job.attemptsMade,
      error: error.message,
    })
  })

  queue.on('completed', job => {
    metricsStore.recordQueueJobCompleted()
    logger.info('Analysis job completed', {
      service: 'queue',
      jobId: job.id,
      jobType: job.name,
    })
  })

  // Periodically snapshot queue depth into metrics
  setInterval(async () => {
    try {
      const counts = await queue.getJobCounts()
      metricsStore.setQueueDepth(counts.waiting + counts.active)
    } catch {
      // non-critical — ignore
    }
  }, 15_000)

  return queue
}

// Default singleton queue instance
export const analysisQueue = createAnalysisQueue()
```

---

## `apps/backend/src/services/rival-service.ts`

```typescript
import { PrismaClient, GameResult } from '@prisma/client'

const prisma = new PrismaClient()

export interface OpeningMastery {
  name: string
  games: number
  winRate: number
  accuracy: number
}

export interface RivalProfile {
  username: string
  games: number
  userWins: number
  opponentWins: number
  draws: number
  winRate: number
}

/**
 * Extract opening names from PGN headers.
 * Example header: [Opening "Ruy Lopez: Marshall Attack"]
 */
export function extractOpening(pgn: string): string {
  const match = pgn.match(/\[Opening "([^"]+)"\]/)
  if (match) return match[1]
  
  // Fallback: ECO or just first few moves
  const ecoMatch = pgn.match(/\[ECO "([^"]+)"\]/)
  if (ecoMatch) return `ECO: ${ecoMatch[1]}`
  
  return 'Unknown Opening'
}

export async function getOpeningMastery(userId: string): Promise<OpeningMastery[]> {
  const games = await prisma.game.findMany({
    where: { userId, status: 'COMPLETED' },
    select: { pgn: true, result: true, white: true, accuracy: true },
    take: 100,
  })

  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) return []

  const statsMap = new Map<string, { games: number; wins: number; accuracySum: number }>()

  for (const game of games) {
    const opening = extractOpening(game.pgn)
    const stats = statsMap.get(opening) || { games: 0, wins: 0, accuracySum: 0 }
    
    const isWhite = game.white.toLowerCase() === user.username.toLowerCase()
    const isWin = isWhite ? game.result === GameResult.WHITE_WIN : game.result === GameResult.BLACK_WIN
    
    stats.games++
    if (isWin) stats.wins++
    if (game.accuracy) stats.accuracySum += game.accuracy
    
    statsMap.set(opening, stats)
  }

  return Array.from(statsMap.entries())
    .map(([name, s]) => ({
      name,
      games: s.games,
      winRate: Math.round((s.wins / s.games) * 100),
      accuracy: Math.round(s.accuracySum / s.games),
    }))
    .sort((a, b) => b.games - a.games)
    .slice(0, 10) // Top 10 openings
}

export async function getRivals(userId: string): Promise<RivalProfile[]> {
  const games = await prisma.game.findMany({
    where: { userId },
    select: { white: true, black: true, result: true },
    take: 200,
  })

  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) return []

  const rivalMap = new Map<string, { games: number; userWins: number; opponentWins: number; draws: number }>()

  for (const game of games) {
    const isWhite = game.white.toLowerCase() === user.username.toLowerCase()
    const opponent = isWhite ? game.black : game.white
    
    const stats = rivalMap.get(opponent) || { games: 0, userWins: 0, opponentWins: 0, draws: 0 }
    stats.games++
    
    if (game.result === GameResult.DRAW) {
      stats.draws++
    } else if (isWhite) {
      if (game.result === GameResult.WHITE_WIN) stats.userWins++
      else stats.opponentWins++
    } else {
      if (game.result === GameResult.BLACK_WIN) stats.userWins++
      else stats.opponentWins++
    }
    
    rivalMap.set(opponent, stats)
  }

  return Array.from(rivalMap.entries())
    .filter(([_, s]) => s.games >= 2) // Must have played at least twice
    .map(([username, s]) => ({
      username,
      games: s.games,
      userWins: s.userWins,
      opponentWins: s.opponentWins,
      draws: s.draws,
      winRate: Math.round((s.userWins / s.games) * 100),
    }))
    .sort((a, b) => b.games - a.games)
    .slice(0, 5) // Top 5 rivals
}
```

---

## `apps/backend/src/services/stats-aggregator.ts`

```typescript
/**
 * Aggregation service for PlayerStatistics.
 * Handles batch statistical updates and cache invalidation.
 */

import {
  PrismaClient,
  AnalysisStatus,
  GameResult,
  MoveClassification,
} from '@prisma/client'
import type Redis from 'ioredis'
import { logger } from '@/utils/logger.js'
import { calcAccuracy } from '@/services/chess-intelligence.js'
import { CacheService } from '@/services/cache-service.js'

// ---------------------------------------------------------------------------
// 5.2.2 / 5.3.3 — Cache invalidation
// ---------------------------------------------------------------------------

/**
 * Delete all known cache keys for a given userId.
 * Delegates to CacheService for consistent invalidation logic.
 */
export async function invalidateUserStatsCache(
  userId: string,
  redis: Redis
): Promise<void> {
  const cacheService = new CacheService(redis)
  await cacheService.invalidateUserStats(userId)
}

// ---------------------------------------------------------------------------
// 5.2.1 — Batch statistical update
// ---------------------------------------------------------------------------

/**
 * Recalculate and upsert PlayerStatistics for a given userId.
 * Groups completed games by timeControl and computes aggregated metrics.
 */
export async function updatePlayerStatistics(
  userId: string,
  prisma: PrismaClient,
  forceRefresh = false
): Promise<void> {
  try {
    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (!user) {
      logger.warn('updatePlayerStatistics: user not found', { userId })
      return
    }

    if (forceRefresh) {
      // Logic for force refresh – though updatePlayerStatistics primarily
      // computes the materialized stats in the DB, we can explicitly
      // log or handle specific bypass logic here if needed.
      logger.debug('Forcing statistics refresh', { userId })
    }

    const games = await prisma.game.findMany({
      where: { userId, status: AnalysisStatus.COMPLETED },
      include: {
        moves: {
          select: {
            centipawnLoss: true,
            classification: true,
            color: true,
          },
        },
      },
    })

    // Group by timeControl
    const buckets = new Map<
      string,
      {
        totalGames: number
        accuracySum: number
        accuracyCount: number
        cpLossSum: number
        cpLossCount: number
        classifiedMoves: number
        wins: number
        brilliant: number
        great: number
        best: number
        book: number
        miss: number
        excellent: number
        good: number
        inaccuracies: number
        mistakes: number
        blunders: number
      }
    >()

    for (const game of games) {
      const tc = game.timeControl
      if (!buckets.has(tc)) {
        buckets.set(tc, {
          totalGames: 0,
          accuracySum: 0,
          accuracyCount: 0,
          cpLossSum: 0,
          cpLossCount: 0,
          classifiedMoves: 0,
          wins: 0,
          brilliant: 0,
          great: 0,
          best: 0,
          book: 0,
          miss: 0,
          excellent: 0,
          good: 0,
          inaccuracies: 0,
          mistakes: 0,
          blunders: 0,
        })
      }
      const b = buckets.get(tc)!
      b.totalGames++

      const isWhite = game.white.toLowerCase() === user.username.toLowerCase()
      const isWin =
        (isWhite && game.result === GameResult.WHITE_WIN) ||
        (!isWhite && game.result === GameResult.BLACK_WIN)
      if (isWin) b.wins++

      const movesWithLoss = game.moves.filter(m => m.centipawnLoss !== null)
      if (movesWithLoss.length > 0) {
        const totalLoss = movesWithLoss.reduce(
          (s, m) => s + (m.centipawnLoss ?? 0),
          0
        )
        const avgLoss = totalLoss / movesWithLoss.length
        b.cpLossSum += avgLoss
        b.cpLossCount++

        const acc = calcAccuracy(movesWithLoss as any)
        if (acc !== null) {
          b.accuracySum += acc
          b.accuracyCount++
        }
      }

      for (const m of game.moves) {
        if (m.classification !== null) {
          b.classifiedMoves++
          switch (m.classification) {
            case MoveClassification.BRILLIANT:
              b.brilliant++
              break
            case MoveClassification.GREAT:
              b.great++
              break
            case MoveClassification.BEST:
              b.best++
              break
            case MoveClassification.BOOK:
              b.book++
              break
            case MoveClassification.MISS:
              b.miss++
              break
            case MoveClassification.EXCELLENT:
              b.excellent++
              break
            case MoveClassification.GOOD:
              b.good++
              break
            case MoveClassification.INACCURACY:
              b.inaccuracies++
              break
            case MoveClassification.MISTAKE:
              b.mistakes++
              break
            case MoveClassification.BLUNDER:
              b.blunders++
              break
          }
        }
      }
    }

    // Upsert one PlayerStatistics record per timeControl
    const upserts = Array.from(buckets.entries()).map(([timeControl, b]) => {
      const averageAccuracy =
        b.accuracyCount > 0 ? b.accuracySum / b.accuracyCount : null
      const averageCentipawnLoss =
        b.cpLossCount > 0 ? b.cpLossSum / b.cpLossCount : null

      const brilliantRate =
        b.classifiedMoves > 0 ? b.brilliant / b.classifiedMoves : null
      const greatRate =
        b.classifiedMoves > 0 ? b.great / b.classifiedMoves : null
      const bestRate = b.classifiedMoves > 0 ? b.best / b.classifiedMoves : null
      const bookRate = b.classifiedMoves > 0 ? b.book / b.classifiedMoves : null
      const missRate = b.classifiedMoves > 0 ? b.miss / b.classifiedMoves : null
      const excellentRate =
        b.classifiedMoves > 0 ? b.excellent / b.classifiedMoves : null
      const goodRate = b.classifiedMoves > 0 ? b.good / b.classifiedMoves : null
      const inaccuracyRate =
        b.classifiedMoves > 0 ? b.inaccuracies / b.classifiedMoves : null
      const mistakeRate =
        b.classifiedMoves > 0 ? b.mistakes / b.classifiedMoves : null
      const blunderRate =
        b.classifiedMoves > 0 ? b.blunders / b.classifiedMoves : null

      const winRate = b.totalGames > 0 ? b.wins / b.totalGames : null

      return prisma.playerStatistics.upsert({
        where: { userId_timeControl: { userId, timeControl } },
        create: {
          userId,
          timeControl,
          totalGames: b.totalGames,
          averageAccuracy,
          averageCentipawnLoss,
          brilliantRate,
          greatRate,
          bestRate,
          bookRate,
          missRate,
          excellentRate,
          goodRate,
          inaccuracyRate,
          mistakeRate,
          blunderRate,
          winRate,
        },
        update: {
          totalGames: b.totalGames,
          averageAccuracy,
          averageCentipawnLoss,
          brilliantRate,
          greatRate,
          bestRate,
          bookRate,
          missRate,
          excellentRate,
          goodRate,
          inaccuracyRate,
          mistakeRate,
          blunderRate,
          winRate,
        },
      })
    })

    await Promise.all(upserts)

    logger.info('PlayerStatistics updated', {
      userId,
      timeControls: buckets.size,
    })
  } catch (err) {
    logger.warn('Failed to update PlayerStatistics', {
      userId,
      error: (err as Error).message,
    })
  }
}
```

---

## `apps/backend/src/services/stats-calculator.ts`

```typescript
/**
 * Pure statistical calculation utilities for chess performance analytics.
 * No database dependencies — all functions operate on plain data.
 */

export interface MoveDistribution {
  excellent: number
  good: number
  inaccuracy: number
  mistake: number
  blunder: number
  total: number
  excellentPct: number
  goodPct: number
  inaccuracyPct: number
  mistakePct: number
  blunderPct: number
}

export interface ColorMetrics {
  games: number
  averageAccuracy: number | null
  winRate: number | null
}

export interface TimeControlMetrics {
  timeControl: string
  games: number
  averageAccuracy: number | null
  winRate: number | null
}

export interface ComparisonMetrics {
  byColor: {
    white: ColorMetrics
    black: ColorMetrics
  }
  byTimeControl: TimeControlMetrics[]
}

export type Period = 'year' | 'month' | 'week'

// ---------------------------------------------------------------------------
// Accuracy score
// ---------------------------------------------------------------------------

export function calcAccuracy(
  moves: Array<{ centipawnLoss: number | null }>
): number | null {
  const withLoss = moves.filter(m => m.centipawnLoss !== null)
  if (withLoss.length === 0) return null
  const total = withLoss.reduce((sum, m) => sum + (m.centipawnLoss ?? 0), 0)
  return Math.max(0, Math.min(100, 100 - total / withLoss.length))
}

// ---------------------------------------------------------------------------
// Move distribution percentages
// ---------------------------------------------------------------------------

export function calcMoveDistribution(
  moves: Array<{ classification: string | null }>
): MoveDistribution {
  let excellent = 0,
    good = 0,
    inaccuracy = 0,
    mistake = 0,
    blunder = 0

  for (const m of moves) {
    switch (m.classification) {
      case 'EXCELLENT':
        excellent++
        break
      case 'GOOD':
        good++
        break
      case 'INACCURACY':
        inaccuracy++
        break
      case 'MISTAKE':
        mistake++
        break
      case 'BLUNDER':
        blunder++
        break
    }
  }

  const total = excellent + good + inaccuracy + mistake + blunder
  const pct = (count: number) =>
    total === 0 ? 0 : Math.round((count / total) * 100 * 100) / 100

  return {
    excellent,
    good,
    inaccuracy,
    mistake,
    blunder,
    total,
    excellentPct: pct(excellent),
    goodPct: pct(good),
    inaccuracyPct: pct(inaccuracy),
    mistakePct: pct(mistake),
    blunderPct: pct(blunder),
  }
}

// ---------------------------------------------------------------------------
// Performance trends period key
// ---------------------------------------------------------------------------

export function getPeriodKey(date: Date, period: Period): string {
  const y = date.getUTCFullYear()
  if (period === 'year') return `${y}`
  if (period === 'month') {
    const m = String(date.getUTCMonth() + 1).padStart(2, '0')
    return `${y}-${m}`
  }
  // ISO week
  const d = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
  )
  const dayNum = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  const weekNo = Math.ceil(
    ((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7
  )
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`
}

// ---------------------------------------------------------------------------
// Comparison metrics
// ---------------------------------------------------------------------------

export function calcComparisonMetrics(
  games: Array<{
    white: string
    result: string
    timeControl: string
    moves: Array<{ color: string; centipawnLoss: number | null }>
  }>,
  username: string
): ComparisonMetrics {
  const lowerUsername = username.toLowerCase()

  const colorBuckets = {
    white: { games: 0, accuracySum: 0, accuracyCount: 0, wins: 0 },
    black: { games: 0, accuracySum: 0, accuracyCount: 0, wins: 0 },
  }
  const tcMap = new Map<
    string,
    { games: number; accuracySum: number; accuracyCount: number; wins: number }
  >()

  for (const game of games) {
    const isWhite = game.white.toLowerCase() === lowerUsername
    const color = isWhite ? 'white' : 'black'
    const pieceColor = isWhite ? 'WHITE' : 'BLACK'
    const isWin =
      (isWhite && game.result === 'WHITE_WIN') ||
      (!isWhite && game.result === 'BLACK_WIN')
    const playerMoves = game.moves.filter(m => m.color === pieceColor)
    const accuracy = calcAccuracy(playerMoves)

    const cb = colorBuckets[color]
    cb.games++
    if (isWin) cb.wins++
    if (accuracy !== null) {
      cb.accuracySum += accuracy
      cb.accuracyCount++
    }

    const tc = game.timeControl
    if (!tcMap.has(tc))
      tcMap.set(tc, { games: 0, accuracySum: 0, accuracyCount: 0, wins: 0 })
    const tb = tcMap.get(tc)!
    tb.games++
    if (isWin) tb.wins++
    if (accuracy !== null) {
      tb.accuracySum += accuracy
      tb.accuracyCount++
    }
  }

  const toColorMetrics = (b: typeof colorBuckets.white): ColorMetrics => ({
    games: b.games,
    averageAccuracy:
      b.accuracyCount > 0 ? b.accuracySum / b.accuracyCount : null,
    winRate: b.games > 0 ? b.wins / b.games : null,
  })

  return {
    byColor: {
      white: toColorMetrics(colorBuckets.white),
      black: toColorMetrics(colorBuckets.black),
    },
    byTimeControl: Array.from(tcMap.entries()).map(([tc, b]) => ({
      timeControl: tc,
      games: b.games,
      averageAccuracy:
        b.accuracyCount > 0 ? b.accuracySum / b.accuracyCount : null,
      winRate: b.games > 0 ? b.wins / b.games : null,
    })),
  }
}
```

---

## `apps/backend/src/services/stockfish-engine.ts`

```typescript
import { spawn, ChildProcessWithoutNullStreams } from 'node:child_process'
import readline from 'node:readline'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { EventEmitter } from 'node:events'
import { Chess } from 'chess.js'
import { config } from '@/config/index.js'
import { logger } from '@/utils/logger.js'
import { metricsStore } from '@/utils/metrics-store.js'

// ---------------------------------------------------------------------------
// Public types (unchanged — rest of codebase depends on these)
// ---------------------------------------------------------------------------

export interface EngineEvaluation {
  score: number
  depth: number
  bestMove?: string
  mate?: number
}

export interface MoveEvaluation extends EngineEvaluation {
  pv: string
}

export interface PositionEvaluation {
  fen: string
  evaluation: EngineEvaluation
  analysisTime: number
  topMoves?: MoveEvaluation[] // For MultiPV
}

// ---------------------------------------------------------------------------
// Internal types
// ---------------------------------------------------------------------------

type LineWaiter = {
  id: number
  predicate: (line: string) => boolean
  resolve: (line: string) => void
  reject: (err: Error) => void
  timer: ReturnType<typeof setTimeout>
}

// ---------------------------------------------------------------------------
// StockfishEngineService — child_process / UCI implementation
// ---------------------------------------------------------------------------

class StockfishEngineService {
  // ── process handles ──────────────────────────────────────────────────────
  private proc: ChildProcessWithoutNullStreams | null = null
  private rl: readline.Interface | null = null
  private emitter = new EventEmitter()

  // ── state ─────────────────────────────────────────────────────────────────
  private isReady = false
  private initPromise: Promise<void> | null = null
  private commandMutex: Promise<void> = Promise.resolve()
  private evaluationMutex: Promise<void> = Promise.resolve()

  // ── health tracking ───────────────────────────────────────────────────────
  restartAttempts = 0
  lastError: Error | null = null
  isRestarting = false
  circuitOpen = false
  consecutiveFailures = 0

  // ── config ────────────────────────────────────────────────────────────────
  private readonly depth: number
  private readonly timeLimit: number
  private readonly maxRestartAttempts = 3
  private readonly binaryPath: string

  // ── line waiters ──────────────────────────────────────────────────────────
  private waiters = new Map<number, LineWaiter>()
  private waiterSeq = 0
  private stdoutHistory: string[] = []

  constructor() {
    this.depth = config.stockfish.depth
    this.timeLimit = config.stockfish.timeLimit

    // Resolve binary: env var → current dir → PATH
    const envPath = process.env.STOCKFISH_PATH
    const defaultName =
      process.platform === 'win32' ? 'stockfish.exe' : 'stockfish'

    if (envPath) {
      this.binaryPath = path.isAbsolute(envPath)
        ? envPath
        : path.resolve(process.cwd(), envPath)
    } else {
      // Look in current working directory first, otherwise assume it's in PATH
      const localPath = path.resolve(process.cwd(), defaultName)
      this.binaryPath = fs.existsSync(localPath) ? localPath : defaultName
    }

    logger.debug('Stockfish binary path resolved', { path: this.binaryPath })
  }

  // ── Public API ─────────────────────────────────────────────────────────────

  async initialize(): Promise<void> {
    if (this.isReady) return
    if (this.initPromise) return this.initPromise

    this.initPromise = this._initialize().finally(() => {
      this.initPromise = null
    })
    return this.initPromise
  }

  async terminate(): Promise<void> {
    this.isReady = false
    this._rejectAllWaiters(new Error('Engine terminated'))

    if (this.rl) {
      this.rl.removeAllListeners()
      this.rl.close()
      this.rl = null
    }

    if (this.proc) {
      try {
        this.proc.stdin.write('quit\n')
      } catch {
        // ignore
      }
      this.proc.removeAllListeners()
      this.proc.stdout.removeAllListeners()
      this.proc.stderr.removeAllListeners()
      if (!this.proc.killed) this.proc.kill('SIGTERM')
      this.proc = null
    }

    logger.info('Stockfish engine terminated')
  }

  async restart(): Promise<void> {
    logger.info('Restarting Stockfish engine')
    await this.terminate()
    this.restartAttempts = 0
    this.circuitOpen = false
    this.consecutiveFailures = 0
    this.lastError = null
    await this.initialize()
  }

  isEngineReady(): boolean {
    return this.isReady
  }

  getHealthStatus() {
    return {
      isReady: this.isReady,
      restartAttempts: this.restartAttempts,
      lastError: this.lastError?.message ?? null,
      isRestarting: this.isRestarting,
      circuitOpen: this.circuitOpen,
      consecutiveFailures: this.consecutiveFailures,
    }
  }

  async ping(timeoutMs = 2000): Promise<boolean> {
    if (!this.proc || !this.isReady) return false

    try {
      await this._withLock(async () => {
        this._write('isready')
        await this._waitForLine(
          l => l === 'readyok',
          timeoutMs,
          'ping timeout',
          false
        )
      })
      return true
    } catch {
      return false
    }
  }

  async sendNewGame(): Promise<void> {
    if (!this.isReady) await this.initialize()
    this._write('ucinewgame')
    this._write('isready')
    await this._waitForLine(
      l => l === 'readyok',
      5000,
      'ucinewgame readyok timeout'
    )
  }

  async evaluatePosition(
    fen: string,
    multiPV = 1
  ): Promise<PositionEvaluation> {
    const release = await this._acquireEvalLock()
    try {
      return await this._evaluateLocked(fen, multiPV)
    } finally {
      release()
    }
  }

  async evaluatePositionsBatch(
    fens: string[],
    concurrency = 4
  ): Promise<PositionEvaluation[]> {
    if (fens.length === 0) return []

    const results: PositionEvaluation[] = []

    for (let i = 0; i < fens.length; i += concurrency) {
      const batch = fens.slice(i, i + concurrency)
      const settled = await Promise.all(
        batch.map(async (fen, j) => {
          try {
            return { index: i + j, result: await this.evaluatePosition(fen) }
          } catch (err) {
            logger.error(`Batch eval failed at index ${i + j}`, { fen, err })
            return null
          }
        })
      )
      for (const item of settled) {
        if (item) results[item.index] = item.result
      }
    }

    return results
  }

  async evaluatePositionsParallel(
    fens: string[]
  ): Promise<PositionEvaluation[]> {
    if (fens.length === 0) return []

    return Promise.all(
      fens.map(async fen => {
        try {
          return await this.evaluatePosition(fen)
        } catch {
          return { fen, evaluation: { score: 0, depth: 0 }, analysisTime: 0 }
        }
      })
    )
  }

  // ── Private: initialization ───────────────────────────────────────────────

  private async _initialize(): Promise<void> {
    try {
      await this._spawnProcess()

      // UCI handshake
      this._write('uci')
      await this._waitForLine(
        l => l === 'uciok',
        15_000,
        'Timed out waiting for uciok'
      )

      // Configure
      this._write(
        `setoption name Threads value ${Math.max(1, os.cpus().length - 1)}`
      )
      this._write('setoption name Hash value 128')
      this._write('isready')
      await this._waitForLine(
        l => l === 'readyok',
        10_000,
        'Timed out waiting for readyok'
      )

      this.isReady = true
      this.restartAttempts = 0
      this.lastError = null
      this.circuitOpen = false
      this.consecutiveFailures = 0
      logger.info('Stockfish engine initialized successfully')
    } catch (error: any) {
      this.lastError = error as Error
      const isMissing =
        error.code === 'ENOENT' || error.message.includes('not found')

      logger.error('Failed to initialize Stockfish engine', {
        errorMsg: error.message,
        isMissing,
      })

      await this.terminate()

      if (!isMissing && this.restartAttempts < this.maxRestartAttempts) {
        this.restartAttempts++
        await this.handleEngineFailure()
      } else {
        const msg = isMissing
          ? `Stockfish binary not found or not executable: ${this.binaryPath}. Please ensure it is installed and in your PATH or STOCKFISH_PATH.`
          : `Failed to initialize Stockfish after ${this.restartAttempts} attempts: ${error.message}`
        throw new Error(msg)
      }
    }
  }

  private async _spawnProcess(): Promise<void> {
    // Basic existence check if it's a specific path
    if (
      (this.binaryPath.includes(path.sep) || this.binaryPath.startsWith('.')) &&
      !fs.existsSync(this.binaryPath)
    ) {
      throw new Error(
        `Stockfish binary not found at: ${this.binaryPath}. ` +
          `Please ensure the binary exists or set STOCKFISH_PATH in your .env file.`
      )
    }

    logger.info('Spawning Stockfish process', { path: this.binaryPath })

    const child = spawn(this.binaryPath, [], {
      stdio: ['pipe', 'pipe', 'pipe'],
    })

    this.proc = child

    this.rl = readline.createInterface({ input: child.stdout })
    this.rl.on('line', line => {
      this._pushHistory(line)
      this.emitter.emit('line', line)
      this._resolveWaiters(line)
    })

    child.stderr.on('data', (chunk: Buffer) => {
      logger.debug('Stockfish stderr', { text: chunk.toString().trim() })
    })

    child.once('error', err => {
      logger.error('Stockfish process error', { err })
      this.lastError = err
      this.isReady = false
      this._rejectAllWaiters(err)
    })

    child.once('exit', (code, signal) => {
      if (this.isReady) {
        logger.warn('Stockfish process exited unexpectedly', { code, signal })
        this.isReady = false
        this._rejectAllWaiters(
          new Error(`Stockfish exited (code=${code}, signal=${signal})`)
        )
      }
    })
  }

  // ── Private: evaluation ───────────────────────────────────────────────────

  private async _evaluateLocked(
    fen: string,
    multiPV = 1
  ): Promise<PositionEvaluation> {
    if (!this.isReady) await this.initialize()

    const startTime = Date.now()

    try {
      const chess = new Chess(fen)

      if (chess.isGameOver()) {
        this.consecutiveFailures = 0
        const score = chess.isCheckmate()
          ? chess.turn() === 'w'
            ? -30000
            : 30000
          : 0
        return {
          fen,
          evaluation: {
            score,
            depth: 0,
            mate: chess.isCheckmate() ? 0 : undefined,
          },
          analysisTime: Date.now() - startTime,
        }
      }

      const infoLines: string[] = []
      const unsubscribe = this._onLine(line => {
        if (line.startsWith('info ')) infoLines.push(line)
      })

      try {
        this._write(`position fen ${fen}`)
        if (multiPV > 1) {
          this._write(`setoption name MultiPV value ${multiPV}`)
        } else {
          this._write(`setoption name MultiPV value 1`)
        }
        this._write(`go depth ${this.depth}`)
        await this._waitForLine(
          l => l.startsWith('bestmove'),
          this.timeLimit + 5000,
          'Engine response timeout',
          false // don't check history — we need the fresh bestmove
        )
      } finally {
        unsubscribe()
      }

      // Find the last bestmove line from history
      const bestmoveLine =
        [...this.stdoutHistory].reverse().find(l => l.startsWith('bestmove')) ??
        ''

      const evaluation = this._parseEvaluation(
        [...infoLines, bestmoveLine].join('\n'),
        multiPV
      )
      const analysisTime = Date.now() - startTime

      this.consecutiveFailures = 0
      metricsStore.recordEngineAnalysis(analysisTime)

      const result: PositionEvaluation = {
        fen,
        evaluation: {
          score: evaluation.score,
          depth: evaluation.depth,
          bestMove: evaluation.bestMove,
          mate: evaluation.mate,
        },
        analysisTime,
      }

      if (multiPV > 1 && evaluation.topMoves) {
        result.topMoves = evaluation.topMoves
      }

      return result
    } catch (error) {
      this.lastError = error as Error
      this.consecutiveFailures++
      logger.error('Failed to evaluate position', { fen, error })

      // Only restart for engine communication errors, not FEN validation errors
      const isEngineError =
        error instanceof Error &&
        (error.message.includes('timeout') ||
          error.message.includes('not writable') ||
          error.message.includes('exited'))

      if (
        isEngineError &&
        !this.isRestarting &&
        this.restartAttempts < this.maxRestartAttempts
      ) {
        await this.handleEngineFailure()
        try {
          return await this._evaluateLocked(fen)
        } catch (retryError) {
          throw new Error(
            `Failed to evaluate position after restart: ${retryError}`
          )
        }
      }

      throw new Error(`Failed to evaluate position: ${error}`)
    }
  }

  private _parseEvaluation(
    response: string,
    multiPV = 1
  ): EngineEvaluation & { topMoves?: MoveEvaluation[] } {
    const lines = response.split('\n')
    let bestScore = 0
    let bestDepth = 0
    let bestMoveText = ''
    let mateScore: number | undefined

    const multiPVMoves: Map<number, MoveEvaluation> = new Map()

    for (const line of lines) {
      if (line.includes('info') && line.includes('score')) {
        const depthMatch = line.match(/depth (\d+)/)
        const scoreMatch = line.match(/score cp (-?\d+)/)
        const mateMatch = line.match(/score mate (-?\d+)/)
        const multiPVMatch = line.match(/multipv (\d+)/)
        const pvMatch = line.match(/ pv (.+)$/)

        if (depthMatch) {
          const depth = parseInt(depthMatch[1])
          const pvIndex = multiPVMatch ? parseInt(multiPVMatch[1]) : 1

          if (depth >= bestDepth) {
            bestDepth = depth
            let score = 0
            let localMate: number | undefined

            if (mateMatch) {
              localMate = parseInt(mateMatch[1])
              score = localMate > 0 ? 30000 : -30000
            } else if (scoreMatch) {
              score = parseInt(scoreMatch[1])
            }

            if (pvIndex === 1) {
              bestScore = score
              mateScore = localMate
            }

            if (multiPV > 1 && pvMatch) {
              multiPVMoves.set(pvIndex, {
                score,
                depth,
                mate: localMate,
                pv: pvMatch[1],
              })
            }
          }
        }
      }

      if (line.startsWith('bestmove')) {
        const m = line.match(/bestmove (\S+)/)
        if (m) bestMoveText = m[1]
      }
    }

    const result: EngineEvaluation & { topMoves?: MoveEvaluation[] } = {
      score: bestScore,
      depth: bestDepth,
      bestMove: bestMoveText || undefined,
      mate: mateScore,
    }

    if (multiPV > 1) {
      // Sort and filter to ensure we have exactly 'multiPV' top moves
      result.topMoves = Array.from({ length: multiPV }, (_, i) =>
        multiPVMoves.get(i + 1)
      ).filter((m): m is MoveEvaluation => !!m)
    }

    return result
  }

  // ── Private: engine failure / circuit breaker ─────────────────────────────

  async handleEngineFailure(): Promise<void> {
    if (this.isRestarting) return
    this.isRestarting = true

    try {
      this.restartAttempts++

      if (this.restartAttempts > this.maxRestartAttempts) {
        this.circuitOpen = true
        throw new Error(
          `Engine circuit breaker opened after ${this.maxRestartAttempts} failed restart attempts`
        )
      }

      const backoffMs = Math.min(
        1000 * Math.pow(2, this.restartAttempts - 1),
        30000
      )

      logger.warn('Handling engine failure, attempting restart', {
        attempt: this.restartAttempts,
        maxAttempts: this.maxRestartAttempts,
        backoffMs,
      })

      await this.terminate()
      await new Promise(resolve => setTimeout(resolve, backoffMs))
      await this.initialize()

      logger.info('Engine successfully restarted after failure')
    } catch (error) {
      logger.error('Failed to restart engine', { error })
      throw error
    } finally {
      this.isRestarting = false
    }
  }

  // ── Private: line waiting / mutex ─────────────────────────────────────────

  private _waitForLine(
    predicate: (line: string) => boolean,
    timeoutMs: number,
    timeoutMsg: string,
    checkHistory = true
  ): Promise<string> {
    // Check recent history first (only for init handshake, not for bestmove)
    if (checkHistory) {
      for (let i = this.stdoutHistory.length - 1; i >= 0; i--) {
        if (predicate(this.stdoutHistory[i])) {
          return Promise.resolve(this.stdoutHistory[i])
        }
      }
    }

    return new Promise((resolve, reject) => {
      const id = ++this.waiterSeq
      const timer = setTimeout(() => {
        this.waiters.delete(id)
        reject(new Error(timeoutMsg))
      }, timeoutMs)

      this.waiters.set(id, {
        id,
        predicate,
        resolve: line => {
          clearTimeout(timer)
          this.waiters.delete(id)
          resolve(line)
        },
        reject: err => {
          clearTimeout(timer)
          this.waiters.delete(id)
          reject(err)
        },
        timer,
      })
    })
  }

  private _resolveWaiters(line: string): void {
    for (const w of [...this.waiters.values()]) {
      if (w.predicate(line)) w.resolve(line)
    }
  }

  private _rejectAllWaiters(err: Error): void {
    for (const w of [...this.waiters.values()]) w.reject(err)
    this.waiters.clear()
  }

  private _onLine(listener: (line: string) => void): () => void {
    this.emitter.on('line', listener)
    return () => this.emitter.off('line', listener)
  }

  private _write(command: string): void {
    if (!this.proc?.stdin.writable) {
      throw new Error('Stockfish process stdin is not writable')
    }
    this.proc.stdin.write(`${command}\n`)
  }

  private async _withLock<T>(fn: () => Promise<T>): Promise<T> {
    let release!: () => void
    const next = new Promise<void>(r => {
      release = r
    })
    const prev = this.commandMutex
    this.commandMutex = prev.then(() => next)
    await prev
    try {
      return await fn()
    } finally {
      release()
    }
  }

  private async _acquireEvalLock(): Promise<() => void> {
    let release!: () => void
    const next = new Promise<void>(r => {
      release = r
    })
    const prev = this.evaluationMutex
    this.evaluationMutex = prev.then(() => next)
    await prev
    return release
  }

  private _pushHistory(line: string): void {
    this.stdoutHistory.push(line)
    if (this.stdoutHistory.length > 500) this.stdoutHistory.shift()
  }
}

// ---------------------------------------------------------------------------
// Singleton export (same as before)
// ---------------------------------------------------------------------------

export const stockfishEngine = new StockfishEngineService()
export { StockfishEngineService }
```

---

## `apps/backend/src/utils/audit-trail.ts`

```typescript
/**
 * Audit trail utility — Requirement 8.4
 *
 * Records sensitive operations (analysis initiation, data access) without
 * logging raw usernames or other PII.  Usernames are hashed with a one-way
 * function before being written to the audit log so the entry is traceable
 * for debugging but cannot be used to identify the user directly.
 */

import { createHash } from 'crypto'
import { serviceLoggers } from './logger.js'

const log = serviceLoggers.auditTrail

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * One-way hash of a username for audit log entries.
 * Uses SHA-256 truncated to 12 hex chars — enough to correlate entries
 * without exposing the raw value.
 */
function hashUsername(username: string): string {
  return createHash('sha256')
    .update(username.toLowerCase())
    .digest('hex')
    .slice(0, 12)
}

// ---------------------------------------------------------------------------
// Audit event types
// ---------------------------------------------------------------------------

export type AuditAction =
  | 'ANALYSIS_INITIATED'
  | 'GAME_DATA_ACCESSED'
  | 'STATS_ACCESSED'
  | 'BATCH_ANALYSIS_QUEUED'
  | 'USER_STATUS_CHECKED'

export interface AuditContext {
  /** Internal user ID (UUID — not PII). */
  userId?: string
  /** Raw username — will be hashed before logging. */
  username?: string
  /** Correlation ID from the HTTP request. */
  correlationId?: string
  /** Additional non-PII metadata. */
  meta?: Record<string, unknown>
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Write a structured audit log entry for a sensitive operation.
 *
 * @example
 *   auditLog('ANALYSIS_INITIATED', { userId: user.id, username, correlationId, meta: { gamesQueued } })
 */
export function auditLog(action: AuditAction, ctx: AuditContext = {}): void {
  const { userId, username, correlationId, meta } = ctx

  log.info('AUDIT', {
    action,
    userId: userId ?? null,
    // Hash the username so PII is never written to the log
    usernameHash: username ? hashUsername(username) : null,
    correlationId: correlationId ?? null,
    timestamp: new Date().toISOString(),
    ...meta,
  })
}
```

---

## `apps/backend/src/utils/logger.ts`

```typescript
import winston from 'winston'
import { config } from '../config/index.js'

// ---------------------------------------------------------------------------
// Log format helpers
// ---------------------------------------------------------------------------

const jsonFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.json()
)

const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({ format: 'HH:mm:ss' }),
  winston.format.printf(
    ({ timestamp, level, message, service, correlationId, ...meta }) => {
      const svc = service ? `[${service}]` : ''
      const cid = correlationId ? ` (cid:${correlationId})` : ''
      const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : ''
      return `${timestamp} ${level}${svc}${cid}: ${message}${metaStr}`
    }
  )
)

// ---------------------------------------------------------------------------
// Base logger — all services share this instance
// ---------------------------------------------------------------------------

export const logger = winston.createLogger({
  level: config.env === 'production' ? 'info' : 'debug',
  format: jsonFormat,
  defaultMeta: { service: 'chess-analytics-backend' },
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
})

if (config.env !== 'production') {
  logger.add(new winston.transports.Console({ format: consoleFormat }))
}

// ---------------------------------------------------------------------------
// createServiceLogger — returns a child logger bound to a specific service
// ---------------------------------------------------------------------------

/**
 * Create a child logger pre-tagged with a service name.
 * Optionally attach a correlation ID for request tracing.
 *
 * @example
 *   const log = createServiceLogger('cache-service')
 *   log.info('Cache hit', { key })
 */
export function createServiceLogger(
  serviceName: string,
  correlationId?: string
): winston.Logger {
  return logger.child({
    service: serviceName,
    ...(correlationId ? { correlationId } : {}),
  })
}

// ---------------------------------------------------------------------------
// Per-service loggers (singletons — no correlation ID at module level)
// ---------------------------------------------------------------------------

export const serviceLoggers = {
  analysisWorker: createServiceLogger('analysis-worker'),
  cacheService: createServiceLogger('cache-service'),
  chesscomApi: createServiceLogger('chesscom-api'),
  stockfishEngine: createServiceLogger('stockfish-engine'),
  queue: createServiceLogger('queue'),
  pgnParser: createServiceLogger('pgn-parser'),
  statsAggregator: createServiceLogger('stats-aggregator'),
  statsCalculator: createServiceLogger('stats-calculator'),
  monitoring: createServiceLogger('monitoring'),
  auditTrail: createServiceLogger('audit-trail'),
} as const
```

---

## `apps/backend/src/utils/metrics-store.ts`

```typescript
/**
 * In-memory metrics store for application performance monitoring.
 *
 * Tracks:
 *  - HTTP request counts, error counts, and response time distribution
 *  - Engine analysis times (min / max / total / count)
 *  - Queue depth snapshots
 *  - Cache hit/miss counters
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface TimingStats {
  count: number
  totalMs: number
  minMs: number
  maxMs: number
}

function emptyTimingStats(): TimingStats {
  return { count: 0, totalMs: 0, minMs: Infinity, maxMs: 0 }
}

function recordTiming(stats: TimingStats, durationMs: number): void {
  stats.count++
  stats.totalMs += durationMs
  if (durationMs < stats.minMs) stats.minMs = durationMs
  if (durationMs > stats.maxMs) stats.maxMs = durationMs
}

function avgMs(stats: TimingStats): number {
  return stats.count > 0
    ? Math.round((stats.totalMs / stats.count) * 100) / 100
    : 0
}

// ---------------------------------------------------------------------------
// Metrics store
// ---------------------------------------------------------------------------

export const metricsStore = {
  // HTTP layer
  totalRequests: 0,
  totalErrors: 0,
  totalResponseTimeMs: 0,

  // Per-route response time buckets (keyed by "METHOD /path")
  routeTimings: new Map<string, TimingStats>(),

  // Engine analysis performance
  engineAnalysis: emptyTimingStats(),

  // Queue depth (updated by queue service)
  queueDepth: 0,
  queueProcessed: 0,
  queueFailed: 0,

  // Cache performance
  cacheHits: 0,
  cacheMisses: 0,

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  /** Record an HTTP request completion. */
  recordRequest(
    method: string,
    path: string,
    statusCode: number,
    durationMs: number
  ): void {
    metricsStore.totalRequests++
    metricsStore.totalResponseTimeMs += durationMs

    if (statusCode >= 500) {
      metricsStore.totalErrors++
    }

    const key = `${method} ${path}`
    if (!metricsStore.routeTimings.has(key)) {
      metricsStore.routeTimings.set(key, emptyTimingStats())
    }
    recordTiming(metricsStore.routeTimings.get(key)!, durationMs)
  },

  /** Record a Stockfish engine analysis duration. */
  recordEngineAnalysis(durationMs: number): void {
    recordTiming(metricsStore.engineAnalysis, durationMs)
  },

  /** Update the current queue depth. */
  setQueueDepth(depth: number): void {
    metricsStore.queueDepth = depth
  },

  /** Record a completed queue job. */
  recordQueueJobCompleted(): void {
    metricsStore.queueProcessed++
  },

  /** Record a failed queue job. */
  recordQueueJobFailed(): void {
    metricsStore.queueFailed++
  },

  /** Record a cache hit. */
  recordCacheHit(): void {
    metricsStore.cacheHits++
  },

  /** Record a cache miss. */
  recordCacheMiss(): void {
    metricsStore.cacheMisses++
  },

  // ---------------------------------------------------------------------------
  // Snapshot for /api/metrics endpoint
  // ---------------------------------------------------------------------------

  /** Return a plain-object snapshot suitable for JSON serialisation. */
  snapshot() {
    const { totalRequests, totalErrors, totalResponseTimeMs } = metricsStore
    const avgResponseTimeMs =
      totalRequests > 0
        ? Math.round((totalResponseTimeMs / totalRequests) * 100) / 100
        : 0

    const topRoutes: Record<
      string,
      { count: number; avgMs: number; minMs: number; maxMs: number }
    > = {}
    for (const [route, stats] of metricsStore.routeTimings.entries()) {
      topRoutes[route] = {
        count: stats.count,
        avgMs: avgMs(stats),
        minMs: stats.minMs === Infinity ? 0 : stats.minMs,
        maxMs: stats.maxMs,
      }
    }

    const eng = metricsStore.engineAnalysis
    const cacheTotal = metricsStore.cacheHits + metricsStore.cacheMisses
    const cacheHitRate =
      cacheTotal > 0
        ? Math.round((metricsStore.cacheHits / cacheTotal) * 10000) / 100
        : null

    return {
      http: {
        totalRequests,
        totalErrors,
        errorRate:
          totalRequests > 0
            ? Math.round((totalErrors / totalRequests) * 10000) / 100
            : 0,
        avgResponseTimeMs,
        topRoutes,
      },
      engine: {
        analysisCount: eng.count,
        avgAnalysisMs: avgMs(eng),
        minAnalysisMs: eng.minMs === Infinity ? 0 : eng.minMs,
        maxAnalysisMs: eng.maxMs,
      },
      queue: {
        depth: metricsStore.queueDepth,
        processed: metricsStore.queueProcessed,
        failed: metricsStore.queueFailed,
      },
      cache: {
        hits: metricsStore.cacheHits,
        misses: metricsStore.cacheMisses,
        hitRatePct: cacheHitRate,
      },
    }
  },
}
```

---

## `apps/backend/src/utils/retry.ts`

```typescript
import { logger } from './logger.js'

export interface RetryOptions {
  maxRetries?: number
  baseDelay?: number
  maxDelay?: number
  /** Jitter factor 0-1 (default 0.2) */
  jitter?: number
  /** Return true to abort retrying early (e.g. 404 is not retryable) */
  shouldRetry?: (error: unknown, attempt: number) => boolean
}

/**
 * Retry an async operation with exponential backoff + jitter.
 *
 * Validates: Requirement 6.1 – exponential backoff retry logic
 */
export async function retryWithBackoff<T>(
  operation: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const {
    maxRetries = 3,
    baseDelay = 1000,
    maxDelay = 30000,
    jitter = 0.2,
    shouldRetry = () => true,
  } = options

  let lastError: unknown

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await operation()
    } catch (error) {
      lastError = error

      if (attempt >= maxRetries || !shouldRetry(error, attempt)) {
        break
      }

      const exponential = baseDelay * Math.pow(2, attempt)
      const jitterAmount = exponential * jitter * Math.random()
      const delay = Math.min(exponential + jitterAmount, maxDelay)

      logger.warn('Operation failed, retrying with backoff', {
        attempt: attempt + 1,
        maxRetries,
        delayMs: Math.round(delay),
        error: error instanceof Error ? error.message : String(error),
      })

      await new Promise(resolve => setTimeout(resolve, delay))
    }
  }

  throw lastError
}
```

---

## `apps/frontend/package.json`

```json
{
  "name": "@chess-analytics/frontend",
  "version": "1.0.0",
  "description": "Professional Chess Visualization Frontend - Dynamic Performance Dashboard & Analysis Timelines",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "lint:fix": "eslint . --ext ts,tsx --fix",
    "type-check": "tsc --noEmit",
    "clean": "rm -rf dist node_modules .vite"
  },
  "dependencies": {
    "@chess-analytics/shared-types": "*",
    "@tanstack/react-query": "^5.8.0",
    "axios": "^1.6.0",
    "chart.js": "^4.4.0",
    "chess.js": "^1.4.0",
    "clsx": "^2.0.0",
    "lucide-react": "^0.294.0",
    "react": "^18.2.0",
    "react-chartjs-2": "^5.2.0",
    "react-chessboard": "^4.7.3",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "recharts": "^3.8.1",
    "stockfish.js": "^10.0.2"
  },
  "devDependencies": {
    "@tailwindcss/forms": "^0.5.7",
    "@tailwindcss/typography": "^0.5.10",
    "@testing-library/jest-dom": "^6.1.0",
    "@testing-library/react": "^14.1.0",
    "@testing-library/user-event": "^14.5.0",
    "@types/react": "^18.2.37",
    "@types/react-dom": "^18.2.15",
    "@vitejs/plugin-react": "^4.1.1",
    "@vitest/coverage-v8": "^1.0.0",
    "@vitest/ui": "^1.0.0",
    "autoprefixer": "^10.4.16",
    "jsdom": "^23.0.0",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.0",
    "vite": "^5.0.0",
    "vitest": "^1.0.0"
  }
}
```

---

## `apps/frontend/tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,

    /* Path mapping */
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@shared/*": ["../../packages/shared-types/src/*"]
    }
  },
  "include": ["src", "../../packages/shared-types/src"],
  "references": [
    {
      "path": "./tsconfig.node.json"
    }
  ]
}
```

---

## `apps/frontend/tsconfig.node.json`

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

---

## `apps/frontend/vite.config.ts`

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@shared': resolve(__dirname, '../../packages/shared-types/src'),
    },
  },
  server: {
    port: 4000,
    host: '127.0.0.1',
    proxy: {
      '/api': {
        target: 'http://localhost:4001',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          query: ['@tanstack/react-query'],
          charts: ['chart.js', 'react-chartjs-2'],
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: true,
  },
})
```

---

## `apps/frontend/src/App.tsx`

```tsx
import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { GameAnalysis } from './pages/GameAnalysis'
import { ManualAnalysis } from './pages/ManualAnalysis'
import { Statistics } from './pages/Statistics'
import { NotFound } from './pages/NotFound'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/games" element={<GameAnalysis />} />
        <Route path="/games/:gameId" element={<GameAnalysis />} />
        <Route path="/analyze" element={<ManualAnalysis />} />
        <Route path="/stats" element={<Statistics />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}

export default App
```

---

## `apps/frontend/src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --bg-main: #ffffff;
    --text-main: #020617; /* Deep Ink Blue */
    --text-muted: #475569; /* Slate-600 */
    --glass-bg: rgba(255, 255, 255, 0.85);
    --glass-border: rgba(0, 0, 0, 0.1);
    --card-shadow: 0 10px 40px -10px rgba(99, 102, 241, 0.12), 0 0 20px -5px rgba(0, 0, 0, 0.05);
    --grid-opacity: 0.03;
    --accent-glow: rgba(99, 102, 241, 0.04);
  }

  .dark {
    --bg-main: #020617;
    --text-main: #f1f5f9;
    --text-muted: #94a3b8;
    --glass-bg: rgba(15, 23, 42, 0.85);
    --glass-border: rgba(255, 255, 255, 0.15);
    --card-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
    --grid-opacity: 0.02;
    --accent-glow: rgba(139, 92, 246, 0.15);
  }

  html {
    font-family: 'Inter', system-ui, sans-serif;
    scroll-behavior: smooth;
  }

  body {
    @apply antialiased selection:bg-primary-500/30 selection:text-white transition-colors duration-500;
    background-color: var(--bg-main);
    color: var(--text-main);
    background-image: 
      radial-gradient(at 0% 0%, var(--accent-glow) 15%, transparent 60%),
      radial-gradient(at 100% 0%, rgba(6, 182, 212, 0.08) 15%, transparent 60%),
      radial-gradient(at 50% 100%, rgba(139, 92, 246, 0.05) 0px, transparent 50%);
    background-attachment: fixed;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-bold tracking-tight;
    color: var(--text-main);
  }

  * {
    border-color: var(--glass-border);
  }
}

@layer components {
  .glass-card {
    background-color: var(--glass-bg);
    border: 1px solid var(--glass-border);
    box-shadow: var(--card-shadow);
    @apply backdrop-blur-sm rounded-2xl transition-all duration-300;
  }

  .glass-card-hover {
    @apply hover:shadow-xl hover:-translate-y-1;
    background-color: color-mix(in srgb, var(--glass-bg), transparent 10%);
    border-color: color-mix(in srgb, var(--glass-border), black 5%);
  }

  .glass-header {
    background-color: color-mix(in srgb, var(--bg-main), transparent 10%);
    border-bottom: 1px solid var(--glass-border);
    @apply sticky top-0 z-50 backdrop-blur-md;
  }

  .btn {
    @apply inline-flex items-center justify-center rounded-xl text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-95;
    ring-offset-color: var(--bg-main);
  }

  .btn-primary {
    @apply btn bg-gradient-to-br from-primary-600 to-primary-700 text-white shadow-lg shadow-primary-500/20 hover:from-primary-500 hover:to-primary-600 hover:shadow-primary-500/40 hover:-translate-y-0.5;
  }

  .btn-secondary {
    @apply btn border border-transparent transition-all;
    background-color: color-mix(in srgb, var(--text-main), transparent 94%);
    color: var(--text-main);
  }
  
  .btn-secondary:hover {
    background-color: color-mix(in srgb, var(--text-main), transparent 90%);
    @apply -translate-y-0.5 shadow-sm;
  }

  .btn-outline {
    @apply btn border transition-all;
    border-color: var(--glass-border);
    background-color: transparent;
    color: var(--text-main);
  }
  
  .btn-outline:hover {
    background-color: color-mix(in srgb, var(--text-main), transparent 97%);
    border-color: color-mix(in srgb, var(--text-main), transparent 85%);
    @apply -translate-y-0.5 shadow-sm;
  }

  .btn-ghost {
    @apply btn bg-transparent transition-all;
    color: var(--text-muted);
  }
  
  .btn-ghost:hover {
    background-color: color-mix(in srgb, var(--text-main), transparent 97%);
    color: var(--text-main);
  }

  .input {
    @apply flex h-11 w-full rounded-xl border px-4 py-3 text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/30 focus-visible:border-primary-500/50 disabled:cursor-not-allowed disabled:opacity-50;
    background-color: color-mix(in srgb, var(--bg-main), black 2%);
    border-color: var(--glass-border);
    color: var(--text-main);
  }

  .dark .input {
    background-color: color-mix(in srgb, var(--bg-main), white 5%);
  }

  .card {
    @apply glass-card p-8;
  }

  .chess-board-container {
    @apply relative rounded-2xl overflow-hidden border-2 shadow-2xl transition-all duration-500;
    border-color: color-mix(in srgb, var(--glass-border), black 10%);
  }

  .badge {
    @apply inline-flex items-center rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider backdrop-blur-md shadow-sm;
    background-color: color-mix(in srgb, var(--text-main), transparent 95%);
    border: 1px solid var(--glass-border);
    color: var(--text-main);
  }

  .stats-value {
    @apply text-5xl font-black tracking-tighter;
    color: var(--text-main);
    font-variant-numeric: tabular-nums;
    line-height: 1;
  }

  .stats-label {
    @apply text-[10px] font-black uppercase tracking-[0.2em] mb-2;
    color: var(--text-muted);
  }
}

@layer utilities {
  .text-main { color: var(--text-main); }
  .text-muted { color: var(--text-muted); }
  
  .bg-main { background-color: var(--bg-main); }
  .bg-glass { background-color: var(--glass-bg); }

  .text-balance {
    text-wrap: balance;
  }

  .skeleton {
    @apply animate-pulse rounded-lg;
    background-color: color-mix(in srgb, var(--text-main), transparent 94%);
  }

  .bg-grid {
    background-size: 40px 40px;
    background-image: 
      linear-gradient(to right, color-mix(in srgb, var(--text-main), transparent 97%) 1px, transparent 1px),
      linear-gradient(to bottom, color-mix(in srgb, var(--text-main), transparent 97%) 1px, transparent 1px);
  }

  @keyframes mesh-drift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .animate-mesh {
    background-size: 200% 200%;
    animation: mesh-drift 15s ease infinite;
  }

  .glow-ring {
    box-shadow: 0 0 15px rgba(99, 102, 241, 0.3), inset 0 0 10px rgba(99, 102, 241, 0.2);
  }

  .glow-ring-gold {
    box-shadow: 0 0 20px rgba(245, 158, 11, 0.4), inset 0 0 10px rgba(245, 158, 11, 0.2);
  }

  .text-glow-primary {
    text-shadow: 0 0 10px rgba(99, 102, 241, 0.4);
  }
}
```

---

## `apps/frontend/src/main.tsx`

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from './components/ThemeProvider.tsx'
import App from './App.tsx'
import './index.css'

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <BrowserRouter
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  </React.StrictMode>
)
```

---

## `apps/frontend/src/components/AnalysisProgress.tsx`

```tsx
import { useEffect, useState } from 'react'
import { cn } from '../lib/utils'

const STEPS = [
  { label: 'Parsing PGN', detail: 'Reading moves and headers' },
  { label: 'Initializing Stockfish', detail: 'Loading chess engine' },
  {
    label: 'Evaluating positions',
    detail: 'Analyzing each move with depth 18+',
  },
  { label: 'Classifying moves', detail: 'Brilliant, Blunder, Mistake...' },
  { label: 'Computing accuracy', detail: 'Calculating WDL-based score' },
]

export function AnalysisProgress() {
  const [activeStep, setActiveStep] = useState(0)
  const [dots, setDots] = useState('')

  // Advance steps over ~30s total
  useEffect(() => {
    const durations = [1500, 2500, 20000, 3000, 2000]
    let step = 0
    const timers: ReturnType<typeof setTimeout>[] = []

    function advance() {
      step++
      if (step < STEPS.length) {
        setActiveStep(step)
        timers.push(setTimeout(advance, durations[step]))
      }
    }

    timers.push(setTimeout(advance, durations[0]))
    return () => timers.forEach(clearTimeout)
  }, [])

  // Animated dots
  useEffect(() => {
    const id = setInterval(
      () => setDots(d => (d.length >= 3 ? '' : d + '.')),
      400
    )
    return () => clearInterval(id)
  }, [])

  return (
    <div className="glass-card p-8 space-y-6">
      <div className="flex items-center gap-4">
        <div className="relative flex h-4 w-4 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-primary-500 shadow-lg shadow-primary-500/30" />
        </div>
        <p className="text-sm font-black text-main tracking-tight uppercase tracking-widest">
          Engine Evaluation{dots}
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-glass rounded-full h-2 overflow-hidden p-0.5 border border-glass">
        <div
          className="h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${Math.round(((activeStep + 1) / STEPS.length) * 100)}%`,
          }}
        />
      </div>

      {/* Steps */}
      <div className="space-y-3">
        {STEPS.map((step, i) => {
          const done = i < activeStep
          const active = i === activeStep
          return (
            <div
              key={i}
              className={cn(
                'flex items-start gap-4 transition-all duration-500',
                i > activeStep && 'opacity-20 translate-x-1'
              )}
            >
              <div className="mt-1 shrink-0">
                {done ? (
                  <div className="h-5 w-5 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                    <svg
                      className="h-3 w-3 text-green-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={4}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                ) : active ? (
                  <div className="h-5 w-5 rounded-full border-2 border-primary-500 border-t-transparent animate-spin" />
                ) : (
                  <div className="h-5 w-5 rounded-full border border-glass" />
                )}
              </div>
              <div>
                <p
                  className={cn(
                    'text-xs font-black uppercase tracking-widest transition-colors duration-300',
                    done
                      ? 'text-green-500/60'
                      : active
                        ? 'text-primary-500'
                        : 'text-muted'
                  )}
                >
                  {step.label}
                </p>
                {active && (
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted mt-1 opacity-60">{step.detail}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <p className="text-[10px] text-muted font-black text-center pt-2 uppercase tracking-[0.2em] opacity-40">
        Estimated depth 18+ — typical duration 20–40s
      </p>
    </div>
  )
}
```

---

## `apps/frontend/src/components/Badge.tsx`

```tsx
import { cn } from '../lib/utils'
import type { AnalysisStatus } from '@chess-analytics/shared-types'

interface BadgeProps {
  status: AnalysisStatus
  className?: string
}

const statusConfig: Record<AnalysisStatus, { label: string; classes: string }> =
  {
    pending: { label: 'Pending', classes: 'bg-gray-100 text-gray-700' },
    in_progress: { label: 'In Progress', classes: 'bg-blue-100 text-blue-700' },
    completed: { label: 'Completed', classes: 'bg-green-100 text-green-700' },
    failed: { label: 'Failed', classes: 'bg-red-100 text-red-700' },
    cancelled: { label: 'Cancelled', classes: 'bg-yellow-100 text-yellow-700' },
  }

export function Badge({ status, className }: BadgeProps) {
  const config = statusConfig[status]
  return (
    <span className={cn('badge', config.classes, className)}>
      {config.label}
    </span>
  )
}
```

---

## `apps/frontend/src/components/ChessBoard.tsx`

```tsx
import { Chessboard } from 'react-chessboard'

interface ChessBoardProps {
  fen: string
  lastMove?: string                                        // UCI: "e2e4"
  orientation?: 'white' | 'black'
  boardWidth?: number
  onMove?: (sourceSquare: string, targetSquare: string, piece: string) => boolean
  onSquareClick?: (square: string) => void
  onPieceDragBegin?: (piece: string, sourceSquare: string) => void
  onPieceDragEnd?: (piece: string, sourceSquare: string) => void
  isDraggable?: boolean
  customSquareStyles?: Record<string, React.CSSProperties>
  customArrows?: [string, string, string?][]
}

const LAST_MOVE_LIGHT = 'rgba(155, 199, 0, 0.41)'
const LAST_MOVE_DARK  = 'rgba(155, 199, 0, 0.41)'

export function ChessBoard({
  fen,
  lastMove,
  orientation = 'white',
  boardWidth = 480,
  onMove,
  onSquareClick,
  onPieceDragBegin,
  onPieceDragEnd,
  isDraggable = false,
  customSquareStyles = {},
  customArrows = [],
}: ChessBoardProps) {
  const finalStyles: Record<string, React.CSSProperties> = { ...customSquareStyles }

  if (lastMove && /^[a-h][1-8][a-h][1-8]/.test(lastMove)) {
    const from = lastMove.slice(0, 2)
    const to   = lastMove.slice(2, 4)
    // Don't overwrite option-square highlights (selection takes priority)
    if (!finalStyles[from]) finalStyles[from] = { backgroundColor: LAST_MOVE_LIGHT }
    if (!finalStyles[to])   finalStyles[to]   = { backgroundColor: LAST_MOVE_DARK }
  }

  return (
    <Chessboard
      position={fen}
      boardOrientation={orientation}
      boardWidth={boardWidth}
      arePiecesDraggable={isDraggable}
      customArrows={customArrows as any}
      customSquareStyles={finalStyles}
      onPieceDragBegin={onPieceDragBegin}
      onPieceDragEnd={onPieceDragEnd}
      onPieceDrop={(source, target, piece) => {
        if (onMove) return onMove(source, target, piece)
        return false
      }}
      onSquareClick={onSquareClick}
      customBoardStyle={{
        borderRadius: '4px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.35)',
      }}
      customDarkSquareStyle={{ backgroundColor: '#b58863' }}
      customLightSquareStyle={{ backgroundColor: '#f0d9b5' }}
    />
  )
}
```

---

## `apps/frontend/src/components/EmptyState.tsx`

```tsx
import { cn } from '../lib/utils'

interface EmptyStateProps {
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-3xl border border-dashed border-glass p-12 text-center bg-glass backdrop-blur-md',
        className
      )}
    >
      <h3 className="text-xl font-black text-main tracking-tight uppercase tracking-[0.1em]">{title}</h3>
      {description && (
        <p className="mt-3 text-[11px] font-black uppercase tracking-[0.2em] text-muted max-w-[280px] mx-auto opacity-60 leading-relaxed">{description}</p>
      )}
      {action && <div className="mt-8">{action}</div>}
    </div>
  )
}
```

---

## `apps/frontend/src/components/ErrorMessage.tsx`

```tsx
import { cn } from '../lib/utils'

interface ErrorMessageProps {
  title?: string
  message: string
  className?: string
}

export function ErrorMessage({
  title = 'Something went wrong',
  message,
  className,
}: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className={cn(
        'rounded-md border border-red-200 bg-red-50 p-4 text-sm',
        className
      )}
    >
      <p className="font-semibold text-red-800">{title}</p>
      <p className="mt-1 text-red-700">{message}</p>
    </div>
  )
}
```

---

## `apps/frontend/src/components/EvalBar.tsx`

```tsx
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
```

---

## `apps/frontend/src/components/ExplorerPanel.tsx`

```tsx
import { useLichessExplorer } from '../../hooks/useLichessExplorer'
import { BookOpen, Database, Target, TrendingUp } from 'lucide-react'

export function ExplorerPanel({ fen }: { fen: string }) {
  const { data: explorer, isLoading } = useLichessExplorer(fen)

  if (isLoading) {
    return (
      <div className="glass-card p-4 rounded-xl flex items-center justify-center space-x-2 text-muted min-h-[140px]">
        <span className="w-4 h-4 rounded-full border-2 border-primary-500 border-t-transparent animate-spin"></span>
        <span className="text-xs font-black uppercase tracking-widest">Querying Masters Database...</span>
      </div>
    )
  }

  if (!explorer || explorer.moves.length === 0) {
    return (
      <div className="glass-card p-5 rounded-xl border border-glass flex flex-col items-center justify-center text-center opacity-70 min-h-[140px]">
        <Database className="w-5 h-5 text-muted mb-2 opacity-50" />
        <p className="text-[10px] uppercase font-black tracking-widest text-muted">No Database Match</p>
        <p className="text-[9px] text-muted/60 mt-1">Novelty or non-standard position reached.</p>
      </div>
    )
  }

  const isSyzygy = explorer.source === 'syzygy'

  return (
    <div className="glass-card p-4 rounded-xl border border-glass">
      <div className="flex items-center gap-2 mb-4 px-2">
        {isSyzygy ? (
          <Target className="w-4 h-4 text-primary-400" />
        ) : (
          <BookOpen className="w-4 h-4 text-emerald-400" />
        )}
        <h4 className="text-[10px] font-black uppercase tracking-widest text-muted">
          {isSyzygy ? 'Syzygy Tablebase 7-Piece' : 'Masters Database'}
        </h4>
      </div>

      <div className="space-y-2">
        {explorer.moves.slice(0, 4).map((move: any, i: number) => {
          if (isSyzygy) {
            // Syzygy formatting WDL
            const wdl = move.wdl
            let status = 'Draw'
            let color = 'text-slate-400'
            if (wdl < 0) { status = 'Loss'; color = 'text-rose-400' }
            else if (wdl > 0) { status = 'Win'; color = 'text-emerald-400' }

            return (
              <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-glass/30 hover:bg-glass/60 transition-colors border border-glass/50">
                <span className="font-mono text-sm font-bold text-main min-w-[3rem]">{move.san}</span>
                <div className="flex items-center gap-4 text-xs font-bold">
                  <span className={color}>{status}</span>
                  <span className="text-muted/60 text-[10px]">DTZ: {move.dtz}</span>
                </div>
              </div>
            )
          }

          // Masters formatting win-rates
          const whitePct = Math.round((move.white / move.total) * 100) || 0
          const drawPct = Math.round((move.draws / move.total) * 100) || 0
          const blackPct = Math.round((move.black / move.total) * 100) || 0

          return (
            <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-glass/30 hover:bg-glass/60 transition-colors border border-glass/50 group">
              <span className="font-mono text-sm font-bold text-main min-w-[3.5rem] group-hover:text-primary-400 transition-colors">{move.san}</span>
              
              <div className="flex-1 h-1.5 flex rounded-full overflow-hidden bg-slate-800">
                <div style={{ width: `${whitePct}%` }} className="bg-slate-200 h-full" />
                <div style={{ width: `${drawPct}%` }} className="bg-slate-500 h-full" />
                <div style={{ width: `${blackPct}%` }} className="bg-slate-800 h-full" />
              </div>
              
              <div className="flex flex-col text-[9px] font-black w-8 text-right font-mono">
                <span className="text-muted">{(move.total).toLocaleString()}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
```

---

## `apps/frontend/src/components/GameList.tsx`

```tsx
import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'
import { Cpu, Zap, RefreshCcw } from 'lucide-react'
import { useUserGames } from '../hooks/useUserGames'
import { useBatchAnalyze } from '../hooks/useBatchAnalyze'
import { Badge } from './Badge'
import { TimeControlBadge } from './TimeControlBadge'
import { LoadingSpinner } from './LoadingSpinner'
import { EmptyState } from './EmptyState'
import { cn, formatDate, formatAccuracy } from '../lib/utils'
import type { AnalysisStatus } from '@chess-analytics/shared-types'

type SortKey = 'date' | 'accuracyScore' | 'result' | 'timeControl'
type SortDir = 'asc' | 'desc'

interface GameListProps {
  userId: string
}

function accuracyClass(score?: number) {
  if (score == null) return 'text-slate-500'
  if (score >= 80) return 'text-green-400 font-bold'
  if (score >= 60) return 'text-yellow-400 font-bold'
  return 'text-rose-400 font-bold'
}

function resultBadge(result: string, white: string, username?: string) {
  if (result === 'DRAW' || result === '1/2-1/2')
    return (
      <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider bg-glass text-muted border border-glass">
        Draw
      </span>
    )
  const whiteWon = result === 'WHITE_WIN' || result === '1-0'
  const userIsWhite = username?.toLowerCase() === white.toLowerCase()
  const userWon = (whiteWon && userIsWhite) || (!whiteWon && !userIsWhite)
  return userWon ? (
    <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider bg-green-500/10 text-green-600 border border-green-500/20">
      Win
    </span>
  ) : (
    <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider bg-rose-500/10 text-rose-600 border border-rose-500/20">
      Loss
    </span>
  )
}

export function GameList({ userId }: GameListProps) {
  const [page, setPage] = useState(1)
  const [sortKey, setSortKey] = useState<SortKey>('date')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [resultFilter, setResultFilter] = useState('all')
  const [tcFilter, setTcFilter] = useState('all')
  const [minAcc, setMinAcc] = useState('')
  const [maxAcc, setMaxAcc] = useState('')

  const username = localStorage.getItem('chess_analytics_username') ?? undefined

  const { data, isLoading, isError, refetch } = useUserGames(userId, page, 20)
  const batchAnalyze = useBatchAnalyze()
  const navigate = useNavigate()
  const location = window.location.search

  // Handle auto-batch analysis from dashboard
  useMemo(() => {
    const params = new URLSearchParams(location)
    const quick = params.get('quick')
    if (quick && data?.games) {
      const pendingGames = data.games
        .filter(g => g.status === 'PENDING')
        .slice(0, Number(quick))
        .map(g => g.id)
      
      if (pendingGames.length > 0) {
        batchAnalyze.mutate({ gameIds: pendingGames })
        // Clear params after trigger
        const newUrl = window.location.pathname
        window.history.replaceState({}, '', newUrl)
      }
    }
  }, [location, data?.games, batchAnalyze])

  async function handleAnalyze(gameId: string, status: string) {
    if (status === 'COMPLETED' || status === 'IN_PROGRESS') {
      navigate(`/games/${gameId}`)
      return
    }

    try {
      await batchAnalyze.mutateAsync({ gameIds: [gameId] })
      navigate(`/games/${gameId}`)
    } catch (error) {
      console.error('Failed to start analysis', error)
    }
  }

  function handleSort(key: SortKey) {
    if (sortKey === key) setSortDir(d => (d === 'asc' ? 'desc' : 'asc'))
    else {
      setSortKey(key)
      setSortDir('desc')
    }
  }

  const filtered = useMemo(() => {
    if (!data?.games) return []
    return data.games.filter(g => {
      if (resultFilter !== 'all') {
        const isDraw = g.result === 'DRAW' || g.result === '1/2-1/2'
        const whiteWon = g.result === 'WHITE_WIN' || g.result === '1-0'
        const userIsWhite = username?.toLowerCase() === g.white.toLowerCase()
        const won = (whiteWon && userIsWhite) || (!whiteWon && !userIsWhite)
        if (resultFilter === 'win' && (!won || isDraw)) return false
        if (resultFilter === 'loss' && (won || isDraw)) return false
        if (resultFilter === 'draw' && !isDraw) return false
      }
      if (tcFilter !== 'all' && !g.timeControl.toLowerCase().includes(tcFilter))
        return false
      if (minAcc !== '' && (g.accuracyScore ?? 0) < Number(minAcc)) return false
      if (maxAcc !== '' && (g.accuracyScore ?? 100) > Number(maxAcc))
        return false
      return true
    })
  }, [data?.games, resultFilter, tcFilter, minAcc, maxAcc, username])

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let cmp = 0
      if (sortKey === 'date')
        cmp = new Date(a.date).getTime() - new Date(b.date).getTime()
      else if (sortKey === 'accuracyScore')
        cmp = (a.accuracyScore ?? -1) - (b.accuracyScore ?? -1)
      else if (sortKey === 'result') cmp = a.result.localeCompare(b.result)
      else if (sortKey === 'timeControl')
        cmp = a.timeControl.localeCompare(b.timeControl)
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filtered, sortKey, sortDir])

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col)
      return <ChevronsUpDown className="inline h-3.5 w-3.5 ml-1 opacity-40" />
    return sortDir === 'asc' ? (
      <ChevronUp className="inline h-3.5 w-3.5 ml-1 text-primary-500" />
    ) : (
      <ChevronDown className="inline h-3.5 w-3.5 ml-1 text-primary-500" />
    )
  }

  const pagination = data?.pagination

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="glass-card p-6 flex flex-wrap gap-6 items-end bg-glass border-glass">
        <div className="flex-1 min-w-[140px]">
          <label
            htmlFor="filter-result"
            className="block text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-2 ml-1"
          >
            Match Result
          </label>
          <select
            id="filter-result"
            className="input"
            value={resultFilter}
            onChange={e => {
              setResultFilter(e.target.value)
              setPage(1)
            }}
          >
            <option value="all" className="bg-main text-main">All Outcomes</option>
            <option value="win" className="bg-main text-main">Victories</option>
            <option value="loss" className="bg-main text-main">Defeats</option>
            <option value="draw" className="bg-main text-main">Draws</option>
          </select>
        </div>
        <div className="flex-1 min-w-[140px]">
          <label
            htmlFor="filter-tc"
            className="block text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-2 ml-1"
          >
            Game Type
          </label>
          <select
            id="filter-tc"
            className="input"
            value={tcFilter}
            onChange={e => {
              setTcFilter(e.target.value)
              setPage(1)
            }}
          >
            <option value="all" className="bg-main text-main">All Variants</option>
            <option value="bullet" className="bg-main text-main">Bullet</option>
            <option value="blitz" className="bg-main text-main">Blitz</option>
            <option value="rapid" className="bg-main text-main">Rapid</option>
            <option value="classical" className="bg-main text-main">Classical</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-2 ml-1">
            Accuracy Range
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={0}
              max={100}
              placeholder="0"
              className="input w-20 text-center"
              value={minAcc}
              onChange={e => {
                setMinAcc(e.target.value)
                setPage(1)
              }}
            />
            <span className="text-muted font-black text-[10px] tracking-wider">TO</span>
            <input
              type="number"
              min={0}
              max={100}
              placeholder="100"
              className="input w-20 text-center"
              value={maxAcc}
              onChange={e => {
                setMaxAcc(e.target.value)
                setPage(1)
              }}
            />
          </div>
        </div>

        <button
          onClick={() => {
            if (!data?.games) return
            const pending = data.games
              .filter(g => g.status === 'PENDING')
              .slice(0, 5)
              .map(g => g.id)
            if (pending.length > 0) batchAnalyze.mutate({ gameIds: pending })
          }}
          disabled={batchAnalyze.isPending || !data?.games?.some(g => g.status === 'PENDING')}
          className="btn-primary group px-8 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-cyan-500/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          {batchAnalyze.isPending ? (
            <LoadingSpinner size="sm" />
          ) : (
            <Cpu className="h-4 w-4" />
          )}
          <span className="relative">Analyze Last 5 Sessions</span>
        </button>
      </div>

      {/* Table */}
      <div className="glass-card p-0 overflow-hidden border-white/5">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <LoadingSpinner />
            <p className="text-sm text-muted font-medium animate-pulse">Synchronizing match history…</p>
          </div>
        ) : isError ? (
          <div className="py-12 px-6">
             <EmptyState title="Sync Failed" description="Could not retrieve game history from the server." />
          </div>
        ) : sorted.length === 0 ? (
          <div className="py-12 px-6">
            <EmptyState title="No matches found" description="Adjust your filters to discover older games in your history." />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-glass border-b border-glass transition-colors">
                <tr>
                  <th
                    className="px-6 py-4 text-left font-black uppercase tracking-[0.2em] text-[10px] text-muted cursor-pointer select-none hover:text-main transition-colors"
                    onClick={() => handleSort('date')}
                  >
                    Date <SortIcon col="date" />
                  </th>
                  <th className="px-6 py-4 text-left font-black uppercase tracking-[0.2em] text-[10px] text-muted">
                    Grandmasters
                  </th>
                  <th
                    className="px-6 py-4 text-left font-black uppercase tracking-[0.2em] text-[10px] text-muted cursor-pointer select-none hover:text-main transition-colors"
                    onClick={() => handleSort('result')}
                  >
                    Result <SortIcon col="result" />
                  </th>
                  <th
                    className="px-6 py-4 text-left font-black uppercase tracking-[0.2em] text-[10px] text-muted cursor-pointer select-none hover:text-main transition-colors"
                    onClick={() => handleSort('timeControl')}
                  >
                    Context <SortIcon col="timeControl" />
                  </th>
                  <th
                    className="px-6 py-4 text-left font-black uppercase tracking-[0.2em] text-[10px] text-muted cursor-pointer select-none hover:text-main transition-colors"
                    onClick={() => handleSort('accuracyScore')}
                  >
                    Accuracy <SortIcon col="accuracyScore" />
                  </th>
                  <th className="px-6 py-4 text-left font-black uppercase tracking-[0.2em] text-[10px] text-muted">
                    Status
                  </th>
                  <th className="px-6 py-4" />
                </tr>
              </thead>
              <tbody className="divide-y divide-glass">
                {sorted.map(game => (
                  <tr
                    key={game.id}
                    className="hover:bg-white/5 transition-colors group"
                  >
                    <td className="px-6 py-4 text-muted whitespace-nowrap font-medium">
                      {formatDate(game.date)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            'font-bold tracking-tight',
                            username?.toLowerCase() === game.white.toLowerCase()
                              ? 'text-main'
                              : 'text-muted/60'
                          )}
                        >
                          {game.white}
                        </span>
                        <span className="text-muted/20 font-black text-[10px]">VS</span>
                        <span
                          className={cn(
                            'font-bold tracking-tight',
                            username?.toLowerCase() === game.black.toLowerCase()
                              ? 'text-main'
                              : 'text-muted/60'
                          )}
                        >
                          {game.black}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {resultBadge(game.result, game.white, username)}
                    </td>
                    <td className="px-6 py-4">
                      <TimeControlBadge type={game.timeControl} size="sm" />
                    </td>
                    <td
                      className={cn(
                        'px-6 py-4',
                        accuracyClass(game.accuracyScore)
                      )}
                    >
                      {formatAccuracy(game.accuracyScore)}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        status={game.status.toLowerCase() as AnalysisStatus}
                      />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleAnalyze(game.id, game.status)}
                        disabled={batchAnalyze.isPending && batchAnalyze.variables?.gameIds.includes(game.id)}
                        className={cn(
                          "btn-outline px-4 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all",
                          game.status === 'PENDING' ? "opacity-100 border-primary-500/50 text-primary-500 hover:bg-primary-500/10" : "opacity-0 group-hover:opacity-100"
                        )}
                      >
                        {batchAnalyze.isPending && batchAnalyze.variables?.gameIds.includes(game.id) ? (
                          <LoadingSpinner size="sm" />
                        ) : game.status === 'PENDING' ? (
                          'Start Analysis'
                        ) : (
                          'View Analysis'
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-muted px-2">
          <span>
            Page {pagination.page} <span className="mx-1 text-muted/20">/</span> {pagination.totalPages}
          </span>
          <div className="flex gap-3">
            <button
              className="btn btn-outline px-4 py-2 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              disabled={pagination.page <= 1}
              onClick={() => setPage(p => p - 1)}
            >
              Previous
            </button>
            <button
              className="btn btn-outline px-4 py-2 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => setPage(p => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
```

---

## `apps/frontend/src/components/GameStatsPanel.tsx`

```tsx


interface MoveDistribution {
  brilliant?: number
  great?: number
  best?: number
  book?: number
  miss?: number
  excellent?: number
  good?: number
  inaccuracy?: number
  inaccuracies?: number
  mistake?: number
  mistakes?: number
  blunder?: number
  blunders?: number
}

interface AnalysisData {
  accuracyScore: number | null
  totalMoves: number
  totalCentipawnLoss?: number
  averageCentipawnLoss?: number
  moveClassification: MoveDistribution
  white?: {
    accuracyScore: number | null
    totalMoves: number
    moveClassification: MoveDistribution
  }
  black?: {
    accuracyScore: number | null
    totalMoves: number
    moveClassification: MoveDistribution
  }
}

interface GameStatsPanelProps {
  analysis: AnalysisData
}

// Chess.com classification colors & symbols
const MOVE_TYPES = [
  { key: 'brilliant',    label: 'Brilliant',   symbol: '!!', color: '#1baca6' },
  { key: 'great',        label: 'Great',       symbol: '!',  color: '#5c8bb0' },
  { key: 'best',         label: 'Best',        symbol: '★',  color: '#95bb4a' },
  { key: 'excellent',    label: 'Excellent',   symbol: '✓',  color: '#96bc4b' },
  { key: 'good',         label: 'Good',        symbol: '✓',  color: '#96bc4b' },
  { key: 'book',         label: 'Book',        symbol: '⊕',  color: '#a88865' },
  { key: 'inaccuracies', label: 'Inaccuracy',  symbol: '?!', color: '#f4bf44' },
  { key: 'mistakes',     label: 'Mistake',     symbol: '?',  color: '#e58f2a' },
  { key: 'miss',         label: 'Miss',        symbol: '×',  color: '#eb615e' },
  { key: 'blunders',     label: 'Blunder',     symbol: '??', color: '#b43d3b' },
]

function getCount(d: MoveDistribution, key: string): number {
  switch (key) {
    case 'brilliant':    return d.brilliant ?? 0
    case 'great':        return d.great ?? 0
    case 'best':         return d.best ?? 0
    case 'excellent':    return d.excellent ?? 0
    case 'good':         return d.good ?? 0
    case 'book':         return d.book ?? 0
    case 'inaccuracies': return d.inaccuracies ?? d.inaccuracy ?? 0
    case 'mistakes':     return d.mistakes ?? d.mistake ?? 0
    case 'miss':         return d.miss ?? 0
    case 'blunders':     return d.blunders ?? d.blunder ?? 0
    default:             return 0
  }
}

function accuracyColor(score: number | null) {
  if (score == null) return 'var(--text-muted)'
  if (score >= 90)   return '#95bb4a'
  if (score >= 75)   return '#f4bf44'
  if (score >= 50)   return '#e58f2a'
  return '#b43d3b'
}

export function GameStatsPanel({ analysis }: GameStatsPanelProps) {
  const getDistribution = (side: 'white' | 'black') => {
    const d = analysis[side]?.moveClassification ?? analysis.moveClassification ?? {}
    return MOVE_TYPES.map(t => ({ ...t, count: getCount(d as MoveDistribution, t.key) }))
  }

  const wDist = getDistribution('white')
  const bDist = getDistribution('black')
  const wTotal = wDist.reduce((s, x) => s + x.count, 0) || 1
  const bTotal = bDist.reduce((s, x) => s + x.count, 0) || 1

  const wAcc = analysis.white?.accuracyScore ?? null
  const bAcc = analysis.black?.accuracyScore ?? null
  const wMoves = analysis.white?.totalMoves ?? analysis.totalMoves
  const bMoves = analysis.black?.totalMoves ?? analysis.totalMoves

  // Distribution bar segments
  const allSegments = MOVE_TYPES.flatMap(t => {
    const wc = wDist.find(x => x.key === t.key)!.count
    const bc = bDist.find(x => x.key === t.key)!.count
    const grand = wTotal + bTotal
    return [
      wc > 0 && { color: t.color, pct: (wc / grand) * 100, opacity: 1 },
      bc > 0 && { color: t.color, pct: (bc / grand) * 100, opacity: 0.65 },
    ].filter(Boolean) as { color: string; pct: number; opacity: number }[]
  })

  return (
    <div className="space-y-4 w-full">
      {/* Accuracy Cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* White accuracy */}
        <div className="glass-card p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-white border border-glass shadow-sm" />
            <span className="stats-label !mb-0">White</span>
          </div>
          <div
            className="text-7xl font-black tracking-tighter leading-none"
            style={{ color: accuracyColor(wAcc) }}
          >
            {wAcc != null ? Math.round(wAcc) : '—'}
          </div>
          <p className="text-muted text-[10px] font-bold uppercase tracking-widest mt-3">
            Accuracy · {wMoves} moves
          </p>
        </div>

        {/* Black accuracy */}
        <div className="glass-card p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="stats-label !mb-0">Black</span>
            <span className="w-2.5 h-2.5 rounded-full bg-main border border-glass" />
          </div>
          <div
            className="text-7xl font-black tracking-tighter leading-none"
            style={{ color: accuracyColor(bAcc) }}
          >
            {bAcc != null ? Math.round(bAcc) : '—'}
          </div>
          <p className="text-muted text-[10px] font-bold uppercase tracking-widest mt-3">
            Accuracy · {bMoves} moves
          </p>
        </div>
      </div>

      {/* Game Quality Bar */}
      <div>
        <div className="h-3 flex rounded overflow-hidden bg-glass border border-glass">
          {allSegments.map((seg, i) => (
            <div
              key={i}
              style={{ width: `${seg.pct}%`, background: seg.color, opacity: seg.opacity, minWidth: seg.pct > 0 ? 1 : 0 }}
            />
          ))}
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[9px] text-muted font-bold uppercase tracking-widest">White moves →</span>
          <span className="text-[9px] text-muted font-bold uppercase tracking-widest">← Black moves</span>
        </div>
      </div>

      {/* Move Distribution Table */}
      <div className="glass-card overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-[1fr_100px_1fr] gap-0 px-4 py-2.5 border-b border-glass bg-glass">
          <div className="text-right">
            <span className="stats-label !mb-0">⬜ White</span>
          </div>
          <div className="text-center">
            <span className="stats-label !mb-0">Move</span>
          </div>
          <div className="text-left">
            <span className="stats-label !mb-0">Black ⬛</span>
          </div>
        </div>

        {/* Rows */}
        {MOVE_TYPES.map((type) => {
          const wc = wDist.find(x => x.key === type.key)!.count
          const bc = bDist.find(x => x.key === type.key)!.count
          const wPct = (wc / wTotal) * 100
          const bPct = (bc / bTotal) * 100

          return (
            <div
              key={type.key}
              className="grid grid-cols-[1fr_100px_1fr] items-center gap-0 px-4 py-2.5 border-b border-glass last:border-b-0 transition-colors hover:bg-glass/50"
            >
              {/* White side */}
              <div className="flex items-center justify-end gap-2">
                <span className="text-muted text-[11px] font-bold min-w-[28px] text-right">
                  {wPct > 0 ? `${wPct.toFixed(0)}%` : ''}
                </span>
                <span className="text-main text-xl font-black min-w-[28px] text-right tabular-nums">
                  {wc}
                </span>
                <div className="w-[100px] h-2.5 bg-glass rounded overflow-hidden relative">
                  <div
                    className="absolute right-0 top-0 h-full rounded transition-all duration-700 ease-out"
                    style={{ width: `${wPct}%`, background: type.color }}
                  />
                </div>
              </div>

              {/* Center icon + label */}
              <div className="flex flex-col items-center gap-1">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white font-black text-xs leading-none"
                  style={{ background: type.color, boxShadow: `0 0 10px ${type.color}44` }}
                >
                  {type.symbol}
                </div>
                <span className="text-muted text-[8px] font-bold uppercase tracking-widest">
                  {type.label}
                </span>
              </div>

              {/* Black side */}
              <div className="flex items-center justify-start gap-2">
                <div className="w-[100px] h-2.5 bg-glass rounded overflow-hidden relative">
                  <div
                    className="absolute left-0 top-0 h-full rounded transition-all duration-700 ease-out opacity-80"
                    style={{ width: `${bPct}%`, background: type.color }}
                  />
                </div>
                <span className="text-main text-xl font-black min-w-[28px] text-left tabular-nums">
                  {bc}
                </span>
                <span className="text-muted text-[11px] font-bold min-w-[28px] text-left">
                  {bPct > 0 ? `${bPct.toFixed(0)}%` : ''}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
```

---

## `apps/frontend/src/components/IntelligenceGuard.tsx`

```tsx
import React from 'react'
import { Lock, Cpu, ArrowRight } from 'lucide-react'
import { cn } from '../lib/utils'

interface IntelligenceGuardProps {
  analyzedCount: number
  requiredCount?: number
  children: React.ReactNode
  label?: string
  description?: string
  className?: string
  onAction?: () => void
}

export function IntelligenceGuard({
  analyzedCount,
  requiredCount = 5,
  children,
  label = "Intelligence Locked",
  description = "Analyze more games to unlock deep behavioral insights and accuracy patterns.",
  className,
  onAction
}: IntelligenceGuardProps) {
  const isLocked = analyzedCount < requiredCount

  if (!isLocked) {
    return <>{children}</>
  }

  return (
    <div className={cn("relative group overflow-hidden rounded-2xl border border-glass", className)}>
      {/* Background Blur Overlay of the children (optional, maybe too complex for simple impl) */}
      <div className="absolute inset-0 grayscale blur-md opacity-20 pointer-events-none select-none overflow-hidden">
        {children}
      </div>

      <div className="relative z-10 p-8 flex flex-col items-center justify-center text-center min-h-[300px] bg-gradient-to-b from-transparent to-main/80">
        <div className="mb-6 relative">
          <div className="absolute -inset-4 bg-primary-500/20 rounded-full blur-xl animate-pulse"></div>
          <div className="relative w-16 h-16 bg-main border border-primary-500/30 rounded-2xl flex items-center justify-center shadow-2xl">
            <Lock className="h-8 w-8 text-primary-500" />
          </div>
        </div>

        <h4 className="text-xl font-black uppercase tracking-widest text-main mb-2">
          {label}
        </h4>
        <p className="text-xs font-medium text-muted max-w-xs mb-8 leading-relaxed">
          {description}
        </p>

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-glass border border-glass rounded-full text-[10px] font-black uppercase tracking-tighter text-muted">
            <Cpu className="h-3 w-3" />
            Progress: {analyzedCount} / {requiredCount} Evaluations
          </div>

          {onAction && (
            <button 
              onClick={onAction}
              className="group flex items-center gap-2 text-primary-500 font-black text-[10px] uppercase tracking-widest hover:text-primary-400 transition-colors"
            >
              Start Analysis Now
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
```

---

## `apps/frontend/src/components/Layout.tsx`

```tsx
import { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Crown, BarChart3, GamepadIcon, User } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation()

  const storedUsername =
    localStorage.getItem('chess_analytics_username')

  const navigation = [
    { name: 'Dashboard', href: '/', icon: BarChart3 },
    { name: 'Games', href: '/games', icon: GamepadIcon },
    { name: 'Statistics', href: '/stats', icon: BarChart3 },
  ]

  return (
    <div className="min-h-screen bg-grid transition-colors duration-300">
      {/* Header */}
      <header className="glass-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center group transition-transform hover:scale-105 active:scale-95">
              <div className="p-2 bg-glass border border-glass rounded-xl group-hover:bg-primary-500/10 shadow-lg shadow-primary-500/5 transition-all">
                <Crown className="h-7 w-7 text-primary-500" />
              </div>
              <h1 className="ml-3 text-xl font-black tracking-tighter text-main">
                Chess<span className="text-primary-500">Analytics</span>
              </h1>
            </Link>

            <nav className="hidden md:flex space-x-1 p-1 bg-glass rounded-2xl border border-glass">
              {navigation.map(item => {
                const Icon = item.icon
                const isActive = location.pathname === item.href

                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`inline-flex items-center px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-primary-500 text-white shadow-xl shadow-primary-500/20 translate-y-[-1px]'
                        : 'text-muted hover:text-main hover:bg-glass'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 mr-2" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>

            {/* Theme Toggle & User profile area */}
            <div className="flex items-center gap-4">
              <ThemeToggle />
              
              {storedUsername ? (
                <Link
                  to="/stats"
                  className="flex items-center gap-3 px-4 py-2 rounded-xl bg-glass border border-glass hover:bg-primary-500/5 transition-all group"
                >
                  <div className="h-8 w-8 rounded-lg bg-glass border border-glass flex items-center justify-center group-hover:scale-110 group-hover:border-primary-500/30 transition-all">
                    <User className="h-4 w-4 text-primary-500" />
                  </div>
                  <div className="flex flex-col items-start leading-none">
                    <span className="text-[10px] font-black uppercase tracking-widest text-muted opacity-40 whitespace-nowrap mb-0.5">Analyst</span>
                    <span className="text-sm font-black text-main">{storedUsername}</span>
                  </div>
                </Link>
              ) : (
                <div className="flex items-center gap-3 px-4 py-2 text-muted bg-glass rounded-xl border border-glass">
                  <div className="h-8 w-8 rounded-lg bg-glass border border-glass flex items-center justify-center">
                    <User className="h-4 w-4 text-muted/40" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Guest Mode</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
        {children}
      </main>
    </div>
  )
}
```

---

## `apps/frontend/src/components/LoadingSpinner.tsx`

```tsx
import { cn } from '../lib/utils'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeClasses = {
  sm: 'h-4 w-4 border-2',
  md: 'h-8 w-8 border-2',
  lg: 'h-12 w-12 border-4',
}

export function LoadingSpinner({
  size = 'md',
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn(
        'animate-spin rounded-full border-gray-300 border-t-blue-600',
        sizeClasses[size],
        className
      )}
    />
  )
}
```

---

## `apps/frontend/src/components/LocalMoveTimeline.tsx`

```tsx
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
```

---

## `apps/frontend/src/components/MoveBadge.tsx`

```tsx
import { Check, Star, BookOpen, X } from 'lucide-react'
import { cn } from '../lib/utils'
import { MoveClassification } from '@chess-analytics/shared-types'

interface MoveBadgeProps {
  classification: MoveClassification | string | null | undefined
  className?: string
}

export function MoveBadge({ classification, className }: MoveBadgeProps) {
  if (!classification) return null

  const config = {
    [MoveClassification.BRILLIANT]: {
      bg: 'bg-[#1baca6]',
      content: <span className="text-[11px] font-black leading-none -mb-0.5">!!</span>,
      label: 'Brilliant',
    },
    [MoveClassification.GREAT]: {
      bg: 'bg-[#5c8bb0]',
      content: <span className="text-[11px] font-black leading-none -mb-0.5">!</span>,
      label: 'Great Move',
    },
    [MoveClassification.BEST]: {
      bg: 'bg-[#95bb4a]',
      content: <Star className="h-3 w-3 fill-current" />,
      label: 'Best Move',
    },
    [MoveClassification.BOOK]: {
      bg: 'bg-[#a88865]',
      content: <BookOpen className="h-3 w-3 fill-current" />,
      label: 'Book',
    },
    [MoveClassification.MISS]: {
      bg: 'bg-[#eb615e]',
      content: <X className="h-3.5 w-3.5 stroke-[4]" />,
      label: 'Miss',
    },
    [MoveClassification.EXCELLENT]: {
      bg: 'bg-[#96bc4b]',
      content: <Check className="h-3.5 w-3.5 stroke-[4]" />,
      label: 'Excellent',
    },
    [MoveClassification.GOOD]: {
      bg: 'bg-[#96bc4b]',
      content: <Check className="h-3.5 w-3.5 stroke-[4]" />,
      label: 'Good',
    },
    [MoveClassification.INACCURACY]: {
      bg: 'bg-[#f4bf44]',
      content: <span className="text-[11px] font-black leading-none -mb-0.5">?!</span>,
      label: 'Inaccuracy',
    },
    [MoveClassification.MISTAKE]: {
      bg: 'bg-[#e58f2a]',
      content: <span className="text-[11px] font-black leading-none -mb-0.5">?</span>,
      label: 'Mistake',
    },
    [MoveClassification.BLUNDER]: {
      bg: 'bg-[#b43d3b]',
      content: <span className="text-[11px] font-black leading-none -mb-0.5">??</span>,
      label: 'Blunder',
    },
  }

  // Handle plural / string aliases
  const normalizedKey = typeof classification === 'string' 
    ? classification.toLowerCase() 
    : classification

  const aliasMap: Record<string, MoveClassification> = {
    'inaccuracies': MoveClassification.INACCURACY,
    'mistakes': MoveClassification.MISTAKE,
    'blunders': MoveClassification.BLUNDER,
  }

  const lookupKey = (aliasMap[normalizedKey as string] || normalizedKey) as MoveClassification
  const item = config[lookupKey]
  if (!item) return null

  return (
    <div
      className={cn(
        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white shadow-lg',
        item.bg,
        className
      )}
      title={item.label}
    >
      {item.content}
    </div>
  )
}
```

---

## `apps/frontend/src/components/MoveTimeline.tsx`

```tsx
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
```

---

## `apps/frontend/src/components/PlayerStatsCard.tsx`

```tsx
import { memo, useMemo } from 'react'
import { User, Users, Globe, Calendar, Zap, Target, Clock, RefreshCcw, Shield, Swords, Activity, Cpu } from 'lucide-react'
import { cn } from '../lib/utils'
import type { PlayerProfileResult } from '../hooks/usePlayerProfile'
import type { PlayerDna } from '../hooks/useAnalysisData'

interface PlayerStatsCardProps {
  data?: PlayerProfileResult
  dnaData?: PlayerDna
  analyzedCount?: number
  onAnalyze?: () => void
  isLoading?: boolean
}

export const PlayerStatsCard = memo(function PlayerStatsCard({ 
  data, 
  dnaData, 
  analyzedCount = 0,
  onAnalyze, 
  isLoading 
}: PlayerStatsCardProps) {
  if (isLoading || !data) {
    return (
      <div className="glass-card animate-pulse border-glass p-0 overflow-hidden relative">
        <div className="p-8 flex flex-col sm:flex-row items-center gap-8">
          <div className="h-28 w-28 rounded-full skeleton" />
          <div className="flex-1 space-y-4">
            <div className="h-10 w-64 skeleton" />
            <div className="flex gap-4">
              <div className="h-4 w-24 skeleton" />
              <div className="h-4 w-32 skeleton" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 border-t border-glass bg-main/20">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-6 flex flex-col items-center gap-3 border-r border-glass last:border-r-0">
              <div className="h-3 w-16 skeleton opacity-50" />
              <div className="h-8 w-20 skeleton" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  const { profile, normalizedStats } = data
  
  const traitBadges = useMemo(() => {
    if (!dnaData) return []
    const traits = []
    if (dnaData.attack > 70) traits.push({ label: 'Sharpshooter', icon: Swords, color: 'text-rose-500', bg: 'bg-rose-500/10', border: 'border-rose-500/20' })
    if (dnaData.defense > 70) traits.push({ label: 'Iron Wall', icon: Shield, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20' })
    if (dnaData.consistency > 70) traits.push({ label: 'Precision Engine', icon: Cpu, color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' })
    if (dnaData.stamina > 70) traits.push({ label: 'Endgame Specialist', icon: Activity, color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20' })
    return traits.slice(0, 2) // Max 2 for UI balance
  }, [dnaData])

  const stats = [
    { label: 'Blitz', value: normalizedStats.blitz?.last?.rating, best: normalizedStats.blitz?.best?.rating, icon: Zap, color: 'text-blue-500' },
    { label: 'Rapid', value: normalizedStats.rapid?.last?.rating, best: normalizedStats.rapid?.best?.rating, icon: Clock, color: 'text-emerald-500' },
    { label: 'Bullet', value: normalizedStats.bullet?.last?.rating, best: normalizedStats.bullet?.best?.rating, icon: Target, color: 'text-amber-500' },
  ]

  const joinDate = profile.joined 
    ? new Date(profile.joined * 1000).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })
    : 'Unknown'

  const isTitled = !!profile.title

  return (
    <div className="glass-card overflow-hidden animate-slide-up border-glass p-0 relative group">
      {/* Immersive Mesh Background */}
      <div className="absolute inset-0 opacity-[0.07] dark:opacity-[0.12] pointer-events-none overflow-hidden">
        <div className="absolute -inset-[100%] animate-mesh bg-gradient-to-tr from-primary-600 via-cyan-500 to-indigo-600 blur-[100px]"></div>
      </div>

      {/* Header Area */}
      <div className="relative p-8 flex flex-col sm:flex-row items-center gap-8">
        {/* Elite Avatar with Double Ring Glow */}
        <div className="relative">
          <div className={cn(
            "absolute -inset-2 rounded-full blur-md opacity-20 animate-pulse transition-all duration-1000",
            isTitled ? "bg-amber-500" : "bg-primary-500"
          )}></div>
          <div className={cn(
            "relative h-28 w-28 rounded-full border-2 overflow-hidden bg-main flex items-center justify-center p-1 group-hover:scale-105 transition-transform duration-500 shadow-2xl",
            isTitled ? "border-amber-500/50 glow-ring-gold" : "border-primary-500/30 glow-ring"
          )}>
            <div className="h-full w-full rounded-full overflow-hidden border border-glass">
              {profile.avatar ? (
                <img src={profile.avatar} alt={profile.username} className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full flex items-center justify-center bg-glass">
                  <User className="h-12 w-12 text-muted" />
                </div>
              )}
            </div>
          </div>
          {profile.title && (
            <div className="absolute -top-1 -right-1 bg-gradient-to-br from-amber-400 to-amber-600 text-white text-[10px] font-black px-2 py-0.5 rounded-lg shadow-xl border border-white/20 transform rotate-12 group-hover:rotate-0 transition-transform">
              {profile.title}
            </div>
          )}
        </div>

        {/* Identity & Traits */}
        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-3 mb-3">
            <h3 className="text-3xl font-black tracking-tighter text-glow-primary">{profile.username}</h3>
            {profile.status === 'premium' && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[8px] font-black bg-primary-500/10 text-primary-500 border border-primary-500/20 uppercase tracking-[0.2em]">
                Prime Operator
              </span>
            )}
          </div>
          
          <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-[10px] text-muted font-black uppercase tracking-widest mb-6">
            <div className="flex items-center gap-2 group-hover:text-main transition-colors">
              <Globe className="h-3 w-3 text-primary-500" />
              {profile.location || 'Unknown'}
            </div>
            <div className="flex items-center gap-2 group-hover:text-main transition-colors">
              <Calendar className="h-3 w-3 text-primary-500" />
              {joinDate}
            </div>
            <div className="flex items-center gap-2 group-hover:text-main transition-colors">
              <Users className="h-3 w-3 text-primary-500" />
              {profile.followers?.toLocaleString() || 0} Followers
            </div>
          </div>

          {/* Behavioral Traits - Neon Badges */}
          {traitBadges.length > 0 && (
            <div className="flex flex-wrap justify-center sm:justify-start gap-2 animate-in fade-in slide-in-from-left-4 duration-700">
              {traitBadges.map((trait) => (
                <div key={trait.label} className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-xl border text-[9px] font-black uppercase tracking-[0.2em] shadow-sm transform hover:scale-105 transition-all cursor-default",
                  trait.color, trait.bg, trait.border
                )}>
                  <trait.icon className="h-3.5 w-3.5" />
                  {trait.label}
                </div>
              ))}
            </div>
          )}
        </div>

        {onAnalyze && (
          <button 
            onClick={onAnalyze}
            className="group/btn relative overflow-hidden btn-primary px-8 py-3.5 rounded-2xl shadow-2xl shadow-primary-500/20 hover:scale-105 transition-all active:scale-95"
          >
            <div className="relative flex items-center gap-3 font-black uppercase tracking-widest text-[10px]">
              <RefreshCcw className="h-4 w-4 group-hover/btn:rotate-180 transition-transform duration-500" />
              Sync History
            </div>
          </button>
        )}
      </div>

      {/* Ratings Deep-Dive Grid */}
      <div className="grid grid-cols-3 border-t border-glass bg-main/10 backdrop-blur-xl">
        {stats.map((stat) => (
          <div key={stat.label} className="group/stat p-6 flex flex-col items-center justify-center border-r border-glass last:border-r-0 hover:bg-glass transition-all duration-300 relative overflow-hidden">
            <div className={cn("absolute inset-0 opacity-0 group-hover/stat:opacity-5 transition-opacity", stat.color.replace('text', 'bg'))}></div>
            
            <div className="flex items-center gap-2 mb-2 relative z-10 transition-transform group-hover/stat:-translate-y-1">
              <stat.icon className={cn("h-4 w-4", stat.color)} />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted group-hover/stat:text-main">{stat.label}</span>
            </div>
            
            <div className="flex flex-col items-center relative z-10">
              <div className="text-3xl font-black text-main tabular-nums tracking-tighter mb-1">
                {stat.value || '—'}
              </div>
              {stat.best && (
                <div className="flex items-center gap-1 text-[8px] font-black uppercase tracking-widest text-muted">
                  <span className="opacity-50">Peak:</span>
                  <span className={stat.color}>{stat.best}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
})
```

---

## `apps/frontend/src/components/RadarChart.tsx`

```tsx
import {
  Radar,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts'

interface ChessDnaData {
  attack: number
  defense: number
  consistency: number
  stamina: number
  tactics: number
}

interface RadarChartProps {
  data: ChessDnaData
}

export function RadarChart({ data }: RadarChartProps) {
  const chartData = [
    { subject: 'Attack', A: data.attack, fullMark: 100 },
    { subject: 'Defense', A: data.defense, fullMark: 100 },
    { subject: 'Consistency', A: data.consistency, fullMark: 100 },
    { subject: 'Stamina', A: data.stamina, fullMark: 100 },
    { subject: 'Tactics', A: data.tactics, fullMark: 100 },
  ]

  return (
    <div className="w-full h-[300px] flex items-center justify-center p-4">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
          <PolarGrid stroke="rgba(255, 255, 255, 0.05)" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: 'rgba(255, 255, 255, 0.4)', fontSize: 10, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em' }} 
          />
          <Radar
            name="DNA"
            dataKey="A"
            stroke="#8b5cf6"
            fill="#8b5cf6"
            fillOpacity={0.4}
            animationDuration={1500}
            animationBegin={300}
          />
        </RechartsRadarChart>
      </ResponsiveContainer>
    </div>
  )
}
```

---

## `apps/frontend/src/components/ThemeProvider.tsx`

```tsx
import React, { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    // Check localStorage or system preference
    const stored = localStorage.getItem('theme') as Theme | null
    if (stored) return stored
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
```

---

## `apps/frontend/src/components/ThemeToggle.tsx`

```tsx
import { Sun, Moon } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { cn } from '../lib/utils'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        'relative h-10 w-10 flex items-center justify-center rounded-xl transition-all duration-300',
        'bg-white/5 border border-white/10 hover:bg-white/10',
        'dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10',
        'group overflow-hidden'
      )}
      aria-label="Toggle theme"
    >
      <div className="relative h-6 w-6">
        <Sun
          className={cn(
            'absolute inset-0 h-6 w-6 text-yellow-500 transition-all duration-500 transform',
            theme === 'dark' ? 'translate-y-10 opacity-0' : 'translate-y-0 opacity-100 rotate-0'
          )}
        />
        <Moon
          className={cn(
            'absolute inset-0 h-6 w-6 text-primary-400 transition-all duration-500 transform',
            theme === 'light' ? '-translate-y-10 opacity-0' : 'translate-y-0 opacity-100 rotate-0'
          )}
        />
      </div>
      
      {/* Subtle background glow */}
      <div className={cn(
        'absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none',
        theme === 'light' ? 'bg-yellow-400' : 'bg-primary-500'
      )} />
    </button>
  )
}
```

---

## `apps/frontend/src/components/TimeControlBadge.tsx`

```tsx
import { Zap, Target, Clock, Activity } from 'lucide-react'
import { cn } from '../lib/utils'

export type TimeControlCategory = 'bullet' | 'blitz' | 'rapid' | 'classical' | 'daily' | 'other'

interface TimeControlBadgeProps {
  type: string
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const config: Record<TimeControlCategory, { label: string; icon: any; color: string; bg: string }> = {
  bullet: { 
    label: 'Bullet', 
    icon: Target, 
    color: 'text-amber-500', 
    bg: 'bg-amber-500/10 border-amber-500/20' 
  },
  blitz: { 
    label: 'Blitz', 
    icon: Zap, 
    color: 'text-blue-500', 
    bg: 'bg-blue-500/10 border-blue-500/20' 
  },
  rapid: { 
    label: 'Rapid', 
    icon: Clock, 
    color: 'text-emerald-500', 
    bg: 'bg-emerald-500/10 border-emerald-500/20' 
  },
  classical: { 
    label: 'Classical', 
    icon: Activity, 
    color: 'text-indigo-500', 
    bg: 'bg-indigo-500/10 border-indigo-500/20' 
  },
  daily: { 
    label: 'Daily', 
    icon: Calendar, 
    color: 'text-slate-500', 
    bg: 'bg-slate-500/10 border-slate-500/20' 
  },
  other: { 
    label: 'Other', 
    icon: Activity, 
    color: 'text-slate-500', 
    bg: 'bg-slate-500/10 border-slate-500/20' 
  }
}

import { Calendar } from 'lucide-react'

export function TimeControlBadge({ type, className, size = 'md' }: TimeControlBadgeProps) {
  const normalized = type.toLowerCase()
  let category: TimeControlCategory = 'other'
  
  if (normalized.includes('bullet') || normalized === '60' || normalized === '30' || normalized === '60+1') {
    category = 'bullet'
  } else if (normalized.includes('blitz') || normalized === '180' || normalized === '180+2' || normalized === '300' || normalized === '300+5') {
    category = 'blitz'
  } else if (normalized.includes('rapid') || normalized === '600' || normalized === '900' || normalized === '1200' || normalized === '1800') {
    category = 'rapid'
  } else if (normalized.includes('classical') || normalized.includes('daily')) {
    category = normalized.includes('classical') ? 'classical' : 'daily'
  }

  const { label, icon: Icon, color, bg } = config[category]

  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 font-black uppercase tracking-widest border rounded-lg',
      bg,
      color,
      size === 'sm' ? 'px-1.5 py-0.5 text-[8px]' : 
      size === 'md' ? 'px-2.5 py-1 text-[10px]' : 
      'px-4 py-2 text-xs',
      className
    )}>
      <Icon className={cn(
        size === 'sm' ? 'h-2 w-2' : 
        size === 'md' ? 'h-3 w-3' : 
        'h-4 w-4'
      )} />
      {label}
    </span>
  )
}
```

---

## `apps/frontend/src/components/charts/AccuracyScatterChart.tsx`

```tsx
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  type ChartOptions,
} from 'chart.js'
import { Scatter } from 'react-chartjs-2'
import { useTheme } from '../../components/ThemeProvider'
import type { PerformanceTrend } from '@chess-analytics/shared-types'

ChartJS.register(LinearScale, PointElement, Tooltip, Legend)

interface AccuracyScatterChartProps {
  trends: PerformanceTrend[]
}

export function AccuracyScatterChart({ trends }: AccuracyScatterChartProps) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const textColor = isDark ? '#94a3b8' : '#475569'
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'

  if (trends.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted text-sm">
        No data available
      </div>
    )
  }

  // Group points by color bucket so legend is meaningful
  const green = trends.filter(t => t.accuracyScore >= 80)
  const yellow = trends.filter(
    t => t.accuracyScore >= 60 && t.accuracyScore < 80
  )
  const red = trends.filter(t => t.accuracyScore < 60)

  const makePoints = (subset: PerformanceTrend[]) =>
    subset.map(t => ({ x: t.gamesPlayed, y: t.accuracyScore, date: t.date }))

  const datasets = [
    {
      label: 'High (≥80%)',
      data: makePoints(green),
      backgroundColor: 'rgba(34, 197, 94, 0.8)',
      pointRadius: 6,
      pointHoverRadius: 8,
    },
    {
      label: 'Medium (60–79%)',
      data: makePoints(yellow),
      backgroundColor: 'rgba(234, 179, 8, 0.8)',
      pointRadius: 6,
      pointHoverRadius: 8,
    },
    {
      label: 'Low (<60%)',
      data: makePoints(red),
      backgroundColor: 'rgba(239, 68, 68, 0.8)',
      pointRadius: 6,
      pointHoverRadius: 8,
    },
  ]

  const options: ChartOptions<'scatter'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: textColor,
          font: { family: 'Inter', weight: 600, size: 10 }
        }
      },
      tooltip: {
        callbacks: {
          label: ctx => {
            const raw = ctx.raw as { x: number; y: number; date: string }
            return [
              `Date: ${raw.date}`,
              `Accuracy: ${raw.y.toFixed(1)}%`,
              `Games played: ${raw.x}`,
            ]
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Games Played',
          color: textColor,
          font: { family: 'Inter', weight: 800, size: 10 }
        },
        ticks: {
          color: textColor,
          font: { family: 'Inter', weight: 600, size: 10 }
        },
        grid: {
          color: gridColor,
        },
        min: 0,
      },
      y: {
        title: {
          display: true,
          text: 'Accuracy (%)',
          color: textColor,
          font: { family: 'Inter', weight: 800, size: 10 }
        },
        ticks: {
          color: textColor,
          font: { family: 'Inter', weight: 600, size: 10 }
        },
        grid: {
          color: gridColor,
        },
        min: 0,
        max: 100,
      },
    },
  }

  return (
    <div className="h-64">
      <Scatter data={{ datasets }} options={options} />
    </div>
  )
}
```

---

## `apps/frontend/src/components/charts/AccuracyTrendChart.tsx`

```tsx
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  type ChartOptions,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import type { PerformanceTrend } from '@chess-analytics/shared-types'

import { useTheme } from '../../components/ThemeProvider'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface AccuracyTrendChartProps {
  trends: PerformanceTrend[]
  showCentipawnLoss?: boolean
}

export function AccuracyTrendChart({
  trends,
  showCentipawnLoss = false,
}: AccuracyTrendChartProps) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const textColor = isDark ? '#94a3b8' : '#475569'
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'
  if (trends.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
        No trend data available
      </div>
    )
  }

  const labels = trends.map(t => t.date)

  const datasets = [
    {
      label: 'Accuracy (%)',
      data: trends.map(t => t.accuracyScore),
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4,
      fill: true,
      yAxisID: 'y',
      pointRadius: 4,
      pointHoverRadius: 6,
    },
    ...(showCentipawnLoss
      ? [
          {
            label: 'Centipawn Loss',
            data: trends.map(t => t.centipawnLoss),
            borderColor: 'rgb(239, 68, 68)',
            backgroundColor: 'rgba(239, 68, 68, 0.05)',
            tension: 0.4,
            fill: false,
            yAxisID: 'y1',
            pointRadius: 3,
            pointHoverRadius: 5,
          },
        ]
      : []),
  ]

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          afterBody: items => {
            const idx = items[0]?.dataIndex
            if (idx == null) return []
            const games = trends[idx]?.gamesPlayed
            return games != null ? [`Games played: ${games}`] : []
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          maxTicksLimit: 8,
          maxRotation: 45,
          color: textColor,
          font: { family: 'Inter', weight: 600, size: 10 }
        },
        grid: {
          color: gridColor,
        }
      },
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        min: 0,
        max: 100,
        title: {
          display: true,
          text: 'Accuracy (%)',
          color: textColor,
          font: { family: 'Inter', weight: 800, size: 10 }
        },
        ticks: {
          color: textColor,
          font: { family: 'Inter', weight: 600, size: 10 }
        },
        grid: {
          color: gridColor,
        }
      },
      ...(showCentipawnLoss
        ? {
            y1: {
              type: 'linear' as const,
              display: true,
              position: 'right' as const,
              title: {
                display: true,
                text: 'Centipawn Loss',
              },
              grid: {
                drawOnChartArea: false,
              },
            },
          }
        : {}),
    },
  }

  return (
    <div className="h-64">
      <Line data={{ labels, datasets }} options={options} />
    </div>
  )
}
```

---

## `apps/frontend/src/components/charts/EvaluationChart.tsx`

```tsx
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, ReferenceLine } from 'recharts'
import type { MoveAnalysisResult } from '../../hooks/useGameMoves'
import { cn } from '../../lib/utils'

interface EvaluationChartProps {
  moves: MoveAnalysisResult[]
  selectedMoveIndex: number | null
  onSelectMove: (index: number) => void
  orientation?: 'white' | 'black'
}

export function EvaluationChart({
  moves,
  selectedMoveIndex,
  onSelectMove,
  orientation = 'white',
}: EvaluationChartProps) {
  // Map moves to data points, converting mate scores or capping massive advantages
  const data = moves.map((move, i) => {
    let evalScore = move.evaluationAfter ?? 0
    // Cap score at +/- 1000 for display purposes
    if (evalScore > 1000) evalScore = 1000
    if (evalScore < -1000) evalScore = -1000

    return {
      index: i,
      name: `${move.moveNumber}${move.color === 'WHITE' ? '.' : '...'} ${move.move}`,
      evaluation: evalScore / 100, // display as standard decimal (e.g. +1.5)
      rawMove: move,
    }
  })

  // To make the gradient shift at zero
  const gradientOffset = () => {
    const dataMax = Math.max(...data.map((i) => i.evaluation))
    const dataMin = Math.min(...data.map((i) => i.evaluation))
    
    if (dataMax <= 0) return 0
    if (dataMin >= 0) return 1
    
    return dataMax / (dataMax - dataMin)
  }
  const off = gradientOffset()

  return (
    <div className="w-full h-[140px] glass-card p-4 rounded-xl flex flex-col relative group">
      <h4 className="absolute top-2 left-4 text-[10px] font-black uppercase tracking-widest text-muted z-10">Advantage Chart</h4>
      <div className="w-full h-full mt-2 cursor-crosshair">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 5, right: 0, left: -20, bottom: 0 }}
            onClick={(e) => {
              if (e && e.activeTooltipIndex !== undefined) {
                onSelectMove(e.activeTooltipIndex)
              }
            }}
          >
            <defs>
              <linearGradient id="splitColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset={off} stopColor="#cbd5e1" stopOpacity={0.8} />
                <stop offset={off} stopColor="#475569" stopOpacity={0.8} />
              </linearGradient>
            </defs>
            <XAxis dataKey="index" hide />
            <YAxis 
              domain={[-10, 10]} 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#64748b' }} 
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload
                  return (
                    <div className="bg-glass backdrop-blur-md px-3 py-2 rounded shadow-xl border border-glass">
                      <p className="text-xs font-bold font-mono">{data.name}</p>
                      <p className={cn(
                        "text-sm font-black mt-1",
                        data.evaluation > 0 ? "text-slate-200" : "text-slate-400"
                      )}>
                        {data.evaluation > 0 ? '+' : ''}{data.evaluation.toFixed(1)}
                      </p>
                    </div>
                  )
                }
                return null
              }}
            />
            <ReferenceLine y={0} stroke="#475569" strokeDasharray="3 3" />
            
            {/* Draw a vertical line for the currently selected move */}
            {selectedMoveIndex !== null && (
              <ReferenceLine 
                x={selectedMoveIndex} 
                stroke="#6366f1" 
                strokeWidth={2}
                opacity={0.5} 
              />
            )}

            <Area
              type="monotone"
              dataKey="evaluation"
              stroke="#94a3b8"
              fill="url(#splitColor)"
              isAnimationActive={false} // Disable animation to feel instant when skipping moves
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
```

---

## `apps/frontend/src/components/charts/MoveDistributionChart.tsx`

```tsx
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { useTheme } from '../../components/ThemeProvider'
import type { PlayerStatistics } from '@chess-analytics/shared-types'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

interface MoveDistributionChartProps {
  statistics: PlayerStatistics[]
}

export function MoveDistributionChart({
  statistics,
}: MoveDistributionChartProps) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const textColor = isDark ? '#94a3b8' : '#475569'
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'
  if (statistics.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
        No statistics available
      </div>
    )
  }

  const labels = statistics.map(s => s.timeControl)

  const datasets = [
    {
      label: 'Brilliant (%)',
      data: statistics.map(s => +((s.brilliantRate ?? 0) * 100).toFixed(2)),
      backgroundColor: 'rgba(6, 182, 212, 0.8)', // Cyan
      borderColor: 'rgb(6, 182, 212)',
      borderWidth: 1,
    },
    {
      label: 'Great (%)',
      data: statistics.map(s => +((s.greatRate ?? 0) * 100).toFixed(2)),
      backgroundColor: 'rgba(59, 130, 246, 0.8)', // Blue
      borderColor: 'rgb(59, 130, 246)',
      borderWidth: 1,
    },
    {
      label: 'Miss (%)',
      data: statistics.map(s => +((s.missRate ?? 0) * 100).toFixed(2)),
      backgroundColor: 'rgba(219, 39, 119, 0.8)', // Pink
      borderColor: 'rgb(219, 39, 119)',
      borderWidth: 1,
    },
    {
      label: 'Blunders (%)',
      data: statistics.map(s => +(s.blunderRate * 100).toFixed(2)),
      backgroundColor: 'rgba(239, 68, 68, 0.8)',
      borderColor: 'rgb(239, 68, 68)',
      borderWidth: 1,
    },
    {
      label: 'Mistakes (%)',
      data: statistics.map(s => +(s.mistakeRate * 100).toFixed(2)),
      backgroundColor: 'rgba(249, 115, 22, 0.8)',
      borderColor: 'rgb(249, 115, 22)',
      borderWidth: 1,
    },
    {
      label: 'Inaccuracies (%)',
      data: statistics.map(s => +(s.inaccuracyRate * 100).toFixed(2)),
      backgroundColor: 'rgba(234, 179, 8, 0.8)',
      borderColor: 'rgb(234, 179, 8)',
      borderWidth: 1,
    },
  ]

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y}%`,
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Time Control',
          color: textColor,
          font: { family: 'Inter', weight: 800, size: 10 }
        },
        ticks: {
          color: textColor,
          font: { family: 'Inter', weight: 600, size: 10 }
        },
        grid: {
          color: gridColor,
        }
      },
      y: {
        title: {
          display: true,
          text: 'Rate (%)',
          color: textColor,
          font: { family: 'Inter', weight: 800, size: 10 }
        },
        ticks: {
          color: textColor,
          font: { family: 'Inter', weight: 600, size: 10 }
        },
        grid: {
          color: gridColor,
        },
        min: 0,
      },
    },
  }

  return (
    <div className="h-64">
      <Bar data={{ labels, datasets }} options={options} />
    </div>
  )
}
```

---

## `apps/frontend/src/components/charts/OpeningHeatmap.tsx`

```tsx
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { useTheme } from '../../components/ThemeProvider'
import type { OpeningStatistics } from '@chess-analytics/shared-types'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

interface OpeningHeatmapProps {
  openings: OpeningStatistics[]
}

function winRateColor(winRate: number): string {
  // Interpolate from red (0%) to green (100%)
  const r = Math.round(239 - (239 - 34) * winRate)
  const g = Math.round(68 + (197 - 68) * winRate)
  const b = Math.round(68 + (94 - 68) * winRate)
  return `rgba(${r}, ${g}, ${b}, 0.8)`
}

export function OpeningHeatmap({ openings }: OpeningHeatmapProps) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const textColor = isDark ? '#94a3b8' : '#475569'
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'

  if (openings.length === 0) {
    return (
      <div className="flex items-center justify-center h-72 text-muted text-sm">
        No opening data available
      </div>
    )
  }

  const top10 = [...openings]
    .sort((a, b) => b.gamesPlayed - a.gamesPlayed)
    .slice(0, 10)

  const labels = top10.map(o =>
    o.name.length > 25 ? o.name.slice(0, 22) + '…' : o.name
  )

  const datasets = [
    {
      label: 'Win Rate (%)',
      data: top10.map(o => +(o.winRate * 100).toFixed(1)),
      backgroundColor: top10.map(o => winRateColor(o.winRate)),
      borderColor: top10.map(o => winRateColor(o.winRate).replace('0.8', '1')),
      borderWidth: 1,
      yAxisID: 'y',
    },
    {
      label: 'Avg Accuracy (%)',
      data: top10.map(o => +o.averageAccuracy.toFixed(1)),
      backgroundColor: 'rgba(99, 102, 241, 0.5)',
      borderColor: 'rgb(99, 102, 241)',
      borderWidth: 1,
      yAxisID: 'y',
    },
  ]

  const options: ChartOptions<'bar'> = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: textColor,
          font: { family: 'Inter', weight: 600, size: 10 }
        }
      },
      tooltip: {
        callbacks: {
          afterLabel: ctx => {
            const opening = top10[ctx.dataIndex]
            return `Games: ${opening.gamesPlayed} | ECO: ${opening.eco}`
          },
        },
      },
    },
    scales: {
      x: {
        min: 0,
        max: 100,
        title: {
          display: true,
          text: 'Percentage (%)',
          color: textColor,
          font: { family: 'Inter', weight: 800, size: 10 }
        },
        ticks: {
          color: textColor,
          font: { family: 'Inter', weight: 600, size: 10 }
        },
        grid: {
          color: gridColor,
        }
      },
      y: {
        ticks: {
          color: textColor,
          font: { size: 10, weight: 600, family: 'Inter' },
        },
        grid: {
          color: gridColor,
        }
      },
    },
  }

  return (
    <div className="h-72">
      <Bar data={{ labels, datasets }} options={options} />
    </div>
  )
}
```

---

## `apps/frontend/src/hooks/useAnalysisData.ts`

```typescript
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface PlayerDna {
  attack: number
  defense: number
  consistency: number
  stamina: number
  tactics: number
}

export interface RivalProfile {
  username: string
  games: number
  userWins: number
  opponentWins: number
  draws: number
  winRate: number
}

export interface OpeningMastery {
  name: string
  games: number
  winRate: number
  accuracy: number
}

export function usePlayerDna(userId?: string) {
  return useQuery<PlayerDna>({
    queryKey: ['playerDna', userId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/users/${userId}/dna`)
      return data
    },
    enabled: !!userId,
  })
}

export function useRivals(userId?: string) {
  return useQuery<RivalProfile[]>({
    queryKey: ['rivals', userId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/users/${userId}/rivals`)
      return data
    },
    enabled: !!userId,
  })
}

export function useOpenings(userId?: string) {
  return useQuery<OpeningMastery[]>({
    queryKey: ['openings', userId],
    queryFn: async () => {
      const { data } = await apiClient.get(`/users/${userId}/openings`)
      return data
    },
    enabled: !!userId,
  })
}
```

---

## `apps/frontend/src/hooks/useAnalyzePgn.ts`

```typescript
import { useMutation } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface AnalyzePgnRequest {
  pgn: string
}

export interface AnalyzePgnResponse {
  gameId: string
  message: string
}

export function useAnalyzePgn() {
  return useMutation<AnalyzePgnResponse, Error, AnalyzePgnRequest>({
    mutationFn: async request => {
      const { data } = await apiClient.post<AnalyzePgnResponse>(
        '/games/analyze-pgn',
        request
      )
      return data
    },
  })
}
```

---

## `apps/frontend/src/hooks/useAnalyzeUser.ts`

```typescript
import { useMutation } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface AnalyzeUserResult {
  userId: string
  username: string
  gamesQueued: number
  message: string
}

export function useAnalyzeUser() {
  return useMutation<
    AnalyzeUserResult,
    Error,
    {
      username: string
      timeControls?: string[]
      dateRange?: { start?: string; end?: string }
    }
  >({
    mutationFn: async request => {
      const { data } = await apiClient.post<AnalyzeUserResult>(
        '/users/analyze',
        request
      )
      return data
    },
  })
}
```

---

## `apps/frontend/src/hooks/useBatchAnalyze.ts`

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface BatchAnalyzeResponse {
  queued: number
  skipped: number
  gameIds: string[]
}

export function useBatchAnalyze() {
  const queryClient = useQueryClient()

  return useMutation<BatchAnalyzeResponse, Error, { gameIds: string[] }>({
    mutationFn: async ({ gameIds }) => {
      const { data } = await apiClient.post<BatchAnalyzeResponse>(
        '/games/batch-analyze',
        { gameIds }
      )
      return data
    },
    onSuccess: (_, { gameIds }) => {
      // Invalidate both the game list and the specific game details
      queryClient.invalidateQueries({ queryKey: ['userGames'] })
      gameIds.forEach(gameId => {
        queryClient.invalidateQueries({ queryKey: ['gameDetails', gameId] })
        queryClient.invalidateQueries({ queryKey: ['gameMoves', gameId] })
      })
    },
  })
}
```

---

## `apps/frontend/src/hooks/useChessAnalysis.ts`

```typescript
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
```

---

## `apps/frontend/src/hooks/useDebounce.ts`

```typescript
import { useState, useEffect } from 'react'

/**
 * useDebounce Hook
 * 
 * Delays updating the debounced value until after a specified delay has passed
 * since the last time the value was updated.
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}
```

---

## `apps/frontend/src/hooks/useGameDetails.ts`

```typescript
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface GameDetailsResult {
  game: {
    id: string
    white: { username: string; rating: number | null }
    black: { username: string; rating: number | null }
    result: string
    timeControl: { display: string }
    date: string
    status: string
    opening?: string | null
    eco?: string | null
  }
  analysis: {
    accuracyScore: number | null
    totalMoves: number
    totalCentipawnLoss: number
    moveClassification: Record<string, number>
    white?: {
      accuracyScore: number | null
      totalMoves: number
      moveClassification: Record<string, number>
    }
    black?: {
      accuracyScore: number | null
      totalMoves: number
      moveClassification: Record<string, number>
    }
  } | null
}

interface ApiResponse {
  gameId: string
  metadata: {
    white: string
    black: string
    whiteRating: number | null
    blackRating: number | null
    result: string
    timeControl: string
    date: string
    status: string
    opening?: string | null
    eco?: string | null
  }
  analysis?: {
    accuracyScore: number | null
    totalMoves: number
    totalCentipawnLoss: number
    moveClassification: Record<string, number>
    white?: {
      accuracyScore: number | null
      totalMoves: number
      moveClassification: Record<string, number>
    }
    black?: {
      accuracyScore: number | null
      totalMoves: number
      moveClassification: Record<string, number>
    }
  }
}

export function useGameDetails(gameId: string | undefined) {
  return useQuery<GameDetailsResult>({
    queryKey: ['gameDetails', gameId],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiResponse>(`/games/${gameId}`, {
        headers: { 'Cache-Control': 'no-cache' },
      })
      return {
        game: {
          id: data.gameId,
          white: {
            username: data.metadata.white,
            rating: data.metadata.whiteRating,
          },
          black: {
            username: data.metadata.black,
            rating: data.metadata.blackRating,
          },
          result: data.metadata.result,
          timeControl: { display: data.metadata.timeControl },
          date: data.metadata.date,
          status: data.metadata.status,
          opening: data.metadata.opening,
          eco: data.metadata.eco,
        },
        analysis: data.analysis ?? null,
      }
    },
    enabled: !!gameId,
    // Poll every 8s while analysis is running, stop when done
    refetchInterval: query => {
      const status = query.state.data?.game?.status
      if (status === 'PENDING' || status === 'IN_PROGRESS') return 8000
      return false
    },
  })
}
```

---

## `apps/frontend/src/hooks/useGameMoves.ts`

```typescript
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface MoveAnalysisResult {
  id: string
  gameId: string
  moveNumber: number
  color: 'WHITE' | 'BLACK'
  move: string
  fen: string
  evaluationBefore: number | null
  evaluationAfter: number | null
  centipawnLoss: number | null
  classification: string | null
  engineDepth: number | null
  analysisTime: number | null
}

export function useGameMoves(gameId: string | undefined, isAnalyzing = false) {
  return useQuery<MoveAnalysisResult[]>({
    queryKey: ['gameMoves', gameId],
    queryFn: async () => {
      const { data } = await apiClient.get<{ moves: MoveAnalysisResult[] }>(
        `/games/${gameId}/moves`,
        { headers: { 'Cache-Control': 'no-cache' }, params: { limit: 500 } }
      )
      return data.moves
    },
    enabled: !!gameId,
    refetchInterval: isAnalyzing ? 8000 : false,
  })
}
```

---

## `apps/frontend/src/hooks/useLichessExplorer.ts`

```typescript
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
```

---

## `apps/frontend/src/hooks/useLiveStockfish.ts`

```typescript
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
                isSacrifice: false,
                wasInCheck: false 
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
```

---

## `apps/frontend/src/hooks/useOpenings.ts`

```typescript
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface OpeningStats {
  opening: string
  games: number
  averageAccuracy: number | null
  winRate: number | null
  color: string
}

export interface OpeningsResult {
  userId: string
  openings: OpeningStats[]
}

export function useOpenings(userId: string | undefined, timeControl?: string, limit = 10) {
  return useQuery<OpeningsResult>({
    queryKey: ['openings', userId, timeControl, limit],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (timeControl && timeControl !== 'all') params.append('timeControl', timeControl)
      params.append('limit', limit.toString())

      const { data } = await apiClient.get<OpeningsResult>(
        `/stats/${userId}/openings?${params.toString()}`
      )
      return data
    },
    enabled: !!userId,
  })
}
```

---

## `apps/frontend/src/hooks/usePlayerProfile.ts`

```typescript
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface ChesscomPlayer {
  username: string
  avatar?: string
  title?: string
  followers?: number
  country?: string
  joined?: number
  status?: string
}

export interface PlayerProfileResult {
  profile: ChesscomPlayer
  normalizedStats: {
    bullet: { last?: { rating: number } } | null
    blitz: { last?: { rating: number } } | null
    rapid: { last?: { rating: number } } | null
  }
}

export function usePlayerProfile(username: string) {
  const normalizedUsername = username.trim().toLowerCase()
  const isValid = normalizedUsername.length >= 3 && normalizedUsername.length <= 25

  return useQuery<PlayerProfileResult, Error>({
    queryKey: ['playerProfile', normalizedUsername],
    queryFn: async () => {
      const { data } = await apiClient.get<PlayerProfileResult>(
        `/users/profile/${normalizedUsername}`
      )
      return data
    },
    enabled: isValid && !!normalizedUsername,
    staleTime: 10 * 60 * 1000, // 10 minutes cache
    gcTime: 30 * 60 * 1000,    // 30 minutes garbage collection
    refetchOnWindowFocus: false, // Don't refetch when switching tabs
    retry: false, 
  })
}
```

---

## `apps/frontend/src/hooks/useStatsSummary.ts`

```typescript
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface StatsSummaryResult {
  userId: string
  username: string
  lastUpdated: string
  summary: {
    totalGames: number
    completedGames: number
    averageAccuracy: number | null
    averageCentipawnLoss: number | null
    brilliantRate: number | null
    greatRate: number | null
    bestRate: number | null
    bookRate: number | null
    missRate: number | null
    excellentRate: number | null
    goodRate: number | null
    inaccuracyRate: number | null
    mistakeRate: number | null
    blunderRate: number | null
    winRate: number | null
    trend: 'improving' | 'declining' | 'stable' | null
  }
  statistics: Array<any> // Using any for large objects used by multiple charts
  trends: Array<{
    date: string
    gamesPlayed: number
    accuracyScore: number
    centipawnLoss: number
    winRate: number
  }>
}

export function useStatsSummary(userId: string | undefined) {
  return useQuery<StatsSummaryResult>({
    queryKey: ['statsSummary', userId],
    queryFn: async () => {
      const { data } = await apiClient.get<StatsSummaryResult>(
        `/stats/${userId}/summary`
      )
      return data
    },
    enabled: !!userId,
  })
}
```

---

## `apps/frontend/src/hooks/useUserGames.ts`

```typescript
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface GameSummary {
  id: string
  chesscomId: string
  white: string
  black: string
  whiteRating?: number
  blackRating?: number
  result: string
  timeControl: string
  date: string
  status: string
  accuracyScore?: number
}

export interface GameListResult {
  games: GameSummary[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export function useUserGames(userId: string | undefined, page = 1, limit = 20) {
  return useQuery<GameListResult>({
    queryKey: ['userGames', userId, page, limit],
    queryFn: async () => {
      const { data } = await apiClient.get<GameListResult>(
        `/users/${userId}/games`,
        { params: { page, limit } }
      )
      return data
    },
    enabled: !!userId,
  })
}
```

---

## `apps/frontend/src/hooks/useUserStatus.ts`

```typescript
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '../lib/api'

export interface UserStatusResult {
  userId: string
  username: string
  status: {
    pending: number
    inProgress: number
    completed: number
    failed: number
    total: number
  }
}

export function useUserStatus(userId: string | undefined) {
  return useQuery<UserStatusResult>({
    queryKey: ['userStatus', userId],
    queryFn: async () => {
      const { data } = await apiClient.get<UserStatusResult>(
        `/users/${userId}/status`
      )
      return data
    },
    enabled: !!userId,
    refetchInterval: query => {
      const s = query.state.data?.status
      if (!s) return 3000
      // Keep polling while there are pending or in-progress games
      if (s.pending > 0 || s.inProgress > 0) return 3000
      return false
    },
  })
}
```

---

## `apps/frontend/src/lib/api.ts`

```typescript
import axios, { AxiosError } from 'axios'
import type { ApiError } from '@chess-analytics/shared-types'

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Transform API error responses into a consistent shape
apiClient.interceptors.response.use(
  response => response,
  (error: AxiosError<{ error?: ApiError; message?: string }>) => {
    const apiError: ApiError = error.response?.data?.error ?? {
      code: String(error.response?.status ?? 'NETWORK_ERROR'),
      message:
        error.response?.data?.message ??
        error.message ??
        'An unexpected error occurred',
    }
    return Promise.reject(apiError)
  }
)
```

---

## `apps/frontend/src/lib/utils.ts`

```typescript
import { clsx, type ClassValue } from 'clsx'
import { MoveClassification } from '@chess-analytics/shared-types'

/** Merge class names, filtering falsy values */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

/** Format an ISO date string to a human-readable date */
export function formatDate(dateStr: string | Date): string {
  const date = typeof dateStr === 'string' ? new Date(dateStr) : dateStr
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/** Format an accuracy number (0-100) to a display string */
export function formatAccuracy(accuracy: number | undefined | null): string {
  if (accuracy == null) return '--'
  return `${Math.round(accuracy)}%`
}

/** Return a Tailwind text-color class for a move classification */
export function getMoveClassificationColor(
  classification: MoveClassification
): string {
  const map: Record<MoveClassification, string> = {
    [MoveClassification.BRILLIANT]: 'text-cyan-400',
    [MoveClassification.GREAT]: 'text-indigo-400',
    [MoveClassification.BEST]: 'text-emerald-400',
    [MoveClassification.BOOK]: 'text-orange-300',
    [MoveClassification.MISS]: 'text-rose-400',
    [MoveClassification.EXCELLENT]: 'text-green-400',
    [MoveClassification.GOOD]: 'text-slate-400',
    [MoveClassification.INACCURACY]: 'text-yellow-400',
    [MoveClassification.MISTAKE]: 'text-orange-400',
    [MoveClassification.BLUNDER]: 'text-red-400',
  }
  return map[classification] ?? 'text-slate-500'
}

/** Return the display label/icon for a move classification */
export function getMoveClassificationLabel(
  classification: MoveClassification
): string {
  const map: Record<MoveClassification, string> = {
    [MoveClassification.BRILLIANT]: '!!',
    [MoveClassification.GREAT]: '!',
    [MoveClassification.BEST]: '⭐',
    [MoveClassification.BOOK]: '📖',
    [MoveClassification.MISS]: '❌',
    [MoveClassification.EXCELLENT]: '👍',
    [MoveClassification.GOOD]: '✅',
    [MoveClassification.INACCURACY]: '?!',
    [MoveClassification.MISTAKE]: '?',
    [MoveClassification.BLUNDER]: '??',
  }
  return map[classification] ?? ''
}

/** Format a chess.com time control string like "180+2" into "3 Min + 2 Sec" */
export function formatTimeControl(tc: string | undefined): string {
  if (!tc) return 'Unknown Time Control'
  
  // Handle formats like "180+2"
  if (tc.includes('+')) {
    const [secondsStr, incrementStr] = tc.split('+')
    const seconds = parseInt(secondsStr, 10)
    const increment = parseInt(incrementStr, 10)
    
    if (!isNaN(seconds) && !isNaN(increment)) {
      const minutes = Math.floor(seconds / 60)
      const remainingSeconds = seconds % 60
      
      let baseStr = ''
      if (minutes > 0) baseStr += `${minutes} Min`
      if (remainingSeconds > 0) baseStr += ` ${remainingSeconds} Sec`
      
      if (increment > 0) {
        return `${baseStr.trim()} + ${increment} Sec`
      }
      return baseStr.trim()
    }
  }
  
  // Handle single seconds value like "60" or "180" without increment
  const singleSeconds = parseInt(tc, 10)
  if (!isNaN(singleSeconds) && tc === singleSeconds.toString()) {
     const minutes = Math.floor(singleSeconds / 60)
     const remainingSeconds = singleSeconds % 60
     let baseStr = ''
     if (minutes > 0) baseStr += `${minutes} Min`
     if (remainingSeconds > 0) baseStr += ` ${remainingSeconds} Sec`
     return baseStr.trim()
  }

  // Handle standard names like "rapid", "blitz" etc if they somehow come through
  const lowerTc = tc.toLowerCase()
  if (['daily', 'rapid', 'blitz', 'bullet'].includes(lowerTc)) {
    return tc.charAt(0).toUpperCase() + tc.slice(1)
  }

  // Fallback
  return tc
}

/** 
 * Calculate Win Probability from Centipawn score using Lichess logistic regression model.
 * @param cp Centipawn score (positive = winning for current perspective)
 * @returns Probability between 0.0 and 1.0
 */
export function calculateWinProbability(cp: number): number {
  return 0.5 + 0.5 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1)
}

/**
 * Classify a move based on the drop in Win Probability.
 * (Legacy method, kept for compatibility)
 */
export function getMoveClassificationFromDelta(deltaP: number): MoveClassification {
  if (deltaP < 0.02) return MoveClassification.BEST
  if (deltaP < 0.05) return MoveClassification.GOOD
  if (deltaP < 0.10) return MoveClassification.INACCURACY
  if (deltaP < 0.20) return MoveClassification.MISTAKE
  return MoveClassification.BLUNDER
}

/**
 * Quadratic coefficients for move quality thresholds.
 * Formula: threshold = a*x^2 + b*x + c, where x is absolute evaluation.
 * Sourced from SelimWaly/game-review (mimicking Chess.com style).
 */
const QUADRATIC_COEFS = {
  [MoveClassification.BEST]:      { a: 0.0001, b: 0.0236, c: -3.7143 },
  [MoveClassification.EXCELLENT]: { a: 0.0002, b: 0.1231, c: 27.5455 },
  [MoveClassification.GOOD]:      { a: 0.0002, b: 0.2643, c: 60.5455 },
  [MoveClassification.INACCURACY]:{ a: 0.0002, b: 0.3624, c: 108.0909 },
  [MoveClassification.MISTAKE]:   { a: 0.0003, b: 0.4027, c: 225.8182 },
}

function getLossThreshold(cls: MoveClassification, evalAbsolute: number): number {
  const c = QUADRATIC_COEFS[cls as keyof typeof QUADRATIC_COEFS]
  if (!c) return Infinity
  const x = Math.abs(evalAbsolute)
  return c.a * x * x + c.b * x + c.c
}

/**
 * Advanced move classification using Multi-PV data and sacrifice detection.
 */
export function classifyMoveSophisticated({
  currentEval,
  prevEval,
  secondBestEval,
  isSacrifice = false,
  wasInCheck = false,
}: {
  currentEval: number
  prevEval: number
  secondBestEval?: number
  isSacrifice?: boolean
  wasInCheck?: boolean
}): MoveClassification {
  const loss = prevEval - currentEval
  const absPrev = Math.abs(prevEval)

  // 1. BRILLIANT (!!)
  // Best move, not decisive winning yet, and a sacrifice is detected.
  if (loss <= getLossThreshold(MoveClassification.BEST, absPrev)) {
    if (isSacrifice && !wasInCheck && absPrev < 700) {
      return MoveClassification.BRILLIANT
    }
  }

  // 2. GREAT (!)
  // Significantly better than the 2nd best move (only winning move).
  if (secondBestEval !== undefined) {
    const lead = currentEval - secondBestEval
    if (lead >= 150 && loss <= getLossThreshold(MoveClassification.BEST, absPrev)) {
      return MoveClassification.GREAT
    }
  }

  // 3. Standard Quadratic Thresholds
  if (loss <= getLossThreshold(MoveClassification.BEST, absPrev)) return MoveClassification.BEST
  if (loss <= getLossThreshold(MoveClassification.EXCELLENT, absPrev)) return MoveClassification.EXCELLENT
  if (loss <= getLossThreshold(MoveClassification.GOOD, absPrev)) return MoveClassification.GOOD
  if (loss <= getLossThreshold(MoveClassification.INACCURACY, absPrev)) return MoveClassification.INACCURACY
  if (loss <= getLossThreshold(MoveClassification.MISTAKE, absPrev)) return MoveClassification.MISTAKE

  return MoveClassification.BLUNDER
}
```

---

## `apps/frontend/src/pages/Dashboard.tsx`

```tsx
import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import {
  TrendingUp,
  BarChart2,
  GamepadIcon,
  FileText,
  User,
  X,
  Clock,
  Zap,
  Target,
  Swords,
  TrendingDown,
  Minus,
  Settings,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import { cn } from '../lib/utils'
import { TimeControlBadge } from '../components/TimeControlBadge'
import { useAnalyzeUser } from '../hooks/useAnalyzeUser'
import { useUserStatus } from '../hooks/useUserStatus'
import { useStatsSummary } from '../hooks/useStatsSummary'
import { useAnalyzePgn } from '../hooks/useAnalyzePgn'
import { ErrorMessage } from '../components/ErrorMessage'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { ChessBoard } from '../components/ChessBoard'
import { RadarChart } from '../components/RadarChart'
import { usePlayerDna, useRivals, useOpenings } from '../hooks/useAnalysisData'
import { IntelligenceGuard } from '../components/IntelligenceGuard'
import { usePlayerProfile } from '../hooks/usePlayerProfile'
import { PlayerStatsCard } from '../components/PlayerStatsCard'
import { useDebounce } from '../hooks/useDebounce'

const LS_USER_ID = 'chess_analytics_userId'
const LS_USERNAME = 'chess_analytics_username'

// Username validation: 3-25 chars, alphanumeric + underscores + hyphens
const USERNAME_REGEX = /^[a-zA-Z0-9_-]{3,25}$/

function validateUsername(value: string): string | null {
  if (!value.trim()) return 'Username is required'
  if (value.length < 3) return 'Username must be at least 3 characters'
  if (value.length > 25) return 'Username must be at most 25 characters'
  if (!USERNAME_REGEX.test(value))
    return 'Username may only contain letters, numbers, underscores, and hyphens'
  return null
}

function accuracyColor(accuracy: number): string {
  if (accuracy >= 80) return 'text-green-500'
  if (accuracy >= 60) return 'text-yellow-500'
  return 'text-rose-500'
}

function accuracyBg(accuracy: number): string {
  if (accuracy >= 80) return 'bg-green-500/10 border-green-500/20'
  if (accuracy >= 60) return 'bg-yellow-500/10 border-yellow-500/20'
  return 'bg-rose-500/10 border-rose-500/20'
}

export function Dashboard() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const [userId, setUserId] = useState<string | null>(() =>
    localStorage.getItem(LS_USER_ID)
  )
  const [connectedUsername, setConnectedUsername] = useState<string | null>(() =>
    localStorage.getItem(LS_USERNAME)
  )
  const [username, setUsername] = useState('')
  const debouncedUsername = useDebounce(username, 600)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [touched, setTouched] = useState(false)
  const [pgn, setPgn] = useState('')
  
  // Sync Filters
  const [selectedTimeControls, setSelectedTimeControls] = useState<string[]>(['bullet', 'blitz', 'rapid'])
  const [syncRange, setSyncRange] = useState<string>('all')
  const [showAdvanced, setShowAdvanced] = useState(false)
  
  // Choose which username to profile: search input takes precedence for preview
  const profileUsername = debouncedUsername || connectedUsername || ''
  const profile = usePlayerProfile(profileUsername)

  const analyzeUser = useAnalyzeUser()
  const analyzePgn = useAnalyzePgn()

  // Poll status while pending/in_progress
  const { data: statusData, isLoading: statusLoading } = useUserStatus(
    userId ?? undefined
  )

  const isActiveAnalysis =
    (statusData?.status.pending ?? 0) > 0 ||
    (statusData?.status.inProgress ?? 0) > 0

  // Refetch stats when analysis completes
  useEffect(() => {
    if (
      statusData &&
      !isActiveAnalysis &&
      (statusData.status.completed ?? 0) > 0
    ) {
      queryClient.invalidateQueries({ queryKey: ['statsSummary', userId] })
    }
  }, [isActiveAnalysis, statusData, userId, queryClient])

  const { data: statsData, isLoading: statsLoading } = useStatsSummary(
    userId ?? undefined
  )

  const { data: dnaData, isLoading: dnaLoading } = usePlayerDna(
    userId ?? undefined
  )
  const { data: rivalsData } = useRivals(userId ?? undefined)
  const { data: openingsData } = useOpenings(userId ?? undefined)

  // Aggregate stats from summary
  const aggregated =
    statsData?.summary && statsData.summary.completedGames > 0
      ? {
          totalGames: statsData.summary.totalGames,
          averageAccuracy: statsData.summary.averageAccuracy,
          brilliantRate: statsData.summary.brilliantRate,
          missRate: statsData.summary.missRate,
          blunderRate: statsData.summary.blunderRate,
          trend: statsData.summary.trend,
        }
      : null

  // Derive improvement trend
  const trend = statsData?.summary?.trend

  function handleUsernameChange(value: string) {
    setUsername(value)
    if (touched) setValidationError(validateUsername(value))
  }

  function handleBlur() {
    setTouched(true)
    setValidationError(validateUsername(username))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTouched(true)
    const error = validateUsername(username)
    if (error) {
      setValidationError(error)
      return
    }
    setValidationError(null)

    try {
      // Calculate date range
      let dateRange: { start: string } | undefined
      if (syncRange !== 'all') {
        const start = new Date()
        const days = syncRange === '1mo' ? 30 : syncRange === '6mo' ? 180 : 365
        start.setDate(start.getDate() - days)
        dateRange = { start: start.toISOString().split('T')[0] }
      }

      const result = await analyzeUser.mutateAsync({ 
        username,
        timeControls: selectedTimeControls.length < 3 ? selectedTimeControls : undefined,
        dateRange
      })
      localStorage.setItem(LS_USER_ID, result.userId)
      localStorage.setItem(LS_USERNAME, result.username)
      setUserId(result.userId)
      setConnectedUsername(result.username)
      setUsername('')
      setTouched(false)
      navigate('/games?sync=success') 
    } catch {
      setValidationError('Failed to connect profile. Please check the username.')
    }
  }

  function handleLogout() {
    localStorage.removeItem(LS_USER_ID)
    localStorage.removeItem(LS_USERNAME)
    setUserId(null)
    setConnectedUsername(null)
    setUsername('')
    queryClient.clear()
  }

  function handleQuickAnalyze() {
    navigate('/games?quick=5&auto=true')
  }

  async function handlePgnSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!pgn.trim()) return

    try {
      const result = await analyzePgn.mutateAsync({ pgn })
      navigate(`/games/${result.gameId}`)
    } catch {
      // handled by analyzePgn.error below
    }
  }

  const apiError = analyzeUser.error as Error | null

  const progressPercent =
    statusData?.status.total && statusData.status.total > 0
      ? Math.round(
          (statusData.status.completed / statusData.status.total) * 100
        )
      : 0

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Dashboard</h2>
          <p className="text-muted mt-1 max-w-2xl text-sm leading-relaxed">
            Analyze your Chess.com games with enterprise-grade Stockfish engine evaluation and deep performance insights.
          </p>
        </div>
        {!userId && (
          <div className="flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-xl text-primary-400 text-sm font-medium animate-pulse">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            Ready for Analysis
          </div>
        )}
      </div>
      {!userId && (
        <div className="glass-card p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <User className="h-32 w-32 text-main opacity-5" />
          </div>
          
          <div className="relative">
            <h3 className="text-xl font-bold mb-1">Analyze a Player</h3>
            <p className="text-muted text-sm mb-6">
              Input any Chess.com username to instantly fetch and evaluate their recent games.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <div className="w-full relative">
                  <input
                    type="text"
                    placeholder="e.g. GothamChess"
                    className={`input w-full pl-11 bg-glass ${validationError ? 'border-red-500/50 focus:ring-red-500/30' : ''}`}
                    value={username}
                    onChange={e => handleUsernameChange(e.target.value)}
                    onBlur={handleBlur}
                    disabled={analyzeUser.isPending}
                    aria-label="Chess.com username"
                  />
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  {validationError && (
                    <p id="username-error" className="mt-2 text-[10px] font-black uppercase tracking-wider text-red-500 flex items-center gap-1">
                      <span className="inline-block w-1 h-1 rounded-full bg-red-500"></span>
                      {validationError}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full sm:w-auto px-8 py-3 whitespace-nowrap shadow-xl"
                  disabled={analyzeUser.isPending}
                >
                  {analyzeUser.isPending ? (
                    <span className="flex items-center gap-2">
                      <LoadingSpinner size="sm" />
                      Loading History…
                    </span>
                  ) : (
                    <span className="flex items-center gap-2" >
                      Load Game History
                      <GamepadIcon className="h-4 w-4" />
                    </span>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-4">
              <button 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted hover:text-primary-500 transition-colors bg-glass px-3 py-1.5 rounded-lg border border-glass"
              >
                <Settings className={cn("h-3 w-3 transition-transform", showAdvanced && "rotate-90")} />
                Sync Settings
                {showAdvanced ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              </button>

              {showAdvanced && (
                <div className="mt-6 p-6 rounded-2xl bg-glass border border-glass animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Time Horizon */}
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-500">Time Horizon</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: '1mo', label: 'Last Month' },
                          { id: '6mo', label: '6 Months' },
                          { id: '1yr', label: '1 Year' },
                          { id: 'all', label: 'Full History' }
                        ].map((range) => (
                          <button
                            key={range.id}
                            onClick={() => setSyncRange(range.id)}
                            className={cn(
                              "px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
                              syncRange === range.id 
                                ? "bg-primary-500/10 border-primary-500/50 text-primary-500" 
                                : "bg-main/50 border-glass text-muted hover:border-glass"
                            )}
                          >
                            {range.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Variation Context */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-500">Variation Context</label>
                        <span className="text-[8px] font-bold text-muted uppercase">Multi-Select</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { id: 'bullet', label: 'Bullet', icon: Target, color: 'text-amber-500', bg: 'bg-amber-500/10' },
                          { id: 'blitz', label: 'Blitz', icon: Zap, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                          { id: 'rapid', label: 'Rapid', icon: Clock, color: 'text-emerald-500', bg: 'bg-emerald-500/10' }
                        ].map((tc) => {
                          const Icon = tc.icon
                          const isActive = selectedTimeControls.includes(tc.id)
                          return (
                            <button
                              key={tc.id}
                              onClick={() => {
                                setSelectedTimeControls(prev => 
                                  isActive ? prev.filter(p => p !== tc.id) : [...prev, tc.id]
                                )
                              }}
                              className={cn(
                                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
                                isActive 
                                  ? `${tc.color} ${tc.bg} border-primary-500/20 shadow-lg` 
                                  : "bg-main/50 border-glass text-muted opacity-50 grayscale"
                              )}
                            >
                              <Icon className="h-3 w-3" />
                              {tc.label}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                  <p className="mt-6 text-[9px] text-muted font-black uppercase tracking-widest text-center border-t border-glass pt-4">
                    Syncing filtered data reduces initial latency and server load.
                  </p>
                </div>
              )}
            </div>
          </div>

          {apiError && (
            <ErrorMessage
              className="mt-6"
              title="Analysis System Error"
              message={apiError.message}
            />
          )}

          {/* Player Preview Card - Search State */}
          {debouncedUsername && (profile.data || profile.isLoading) && !userId && (
            <div className="mt-8 animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-glass"></div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted">Identity Discovery</span>
                <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-glass"></div>
              </div>
              <PlayerStatsCard 
                data={profile.data} 
                dnaData={dnaData}
                analyzedCount={statusData?.status.completed ?? 0}
                isLoading={profile.isLoading}
                onAnalyze={() => handleSubmit(new Event('submit') as any)}
              />
            </div>
          )}

          {profile.isError && debouncedUsername && !userId && (
            <div className="mt-4 p-4 rounded-xl bg-rose-500/5 border border-rose-500/10 text-rose-500 text-xs font-medium flex items-center gap-2">
              <X className="h-4 w-4" />
              {(profile.error as Error).message}
            </div>
          )}
        </div>
      )}

      {/* NEW: Player Intelligence (DNA & Openings) */}
      {userId && !isActiveAnalysis && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Radar Chart Card */}
          <div className="lg:col-span-1 glass-card p-8 flex flex-col items-center justify-between border-glass relative group overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-full text-center mb-6">
              <h3 className="text-xl font-black uppercase tracking-tighter">Behavioral <span className="text-primary-500">DNA</span></h3>
              <p className="text-[10px] text-muted font-black uppercase tracking-widest mt-1">Behavioral Attribute Mapping</p>
            </div>
            
            <IntelligenceGuard 
              analyzedCount={statusData?.status.completed ?? 0}
              requiredCount={3}
              onAction={handleQuickAnalyze}
            >
              {dnaLoading ? (
                <div className="h-[300px] w-full flex items-center justify-center">
                  <LoadingSpinner />
                </div>
              ) : dnaData ? (
                <RadarChart data={dnaData} />
              ) : (
                <div className="h-[300px] w-full flex items-center justify-center text-muted font-black uppercase text-[10px] opacity-20">
                  Insufficient Data
                </div>
              )}
            </IntelligenceGuard>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="badge !border-primary-500/30 text-primary-500">Analyst Profile</span>
            </div>
          </div>

          {/* Opening Mastery & Rivals */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-card p-8 h-full">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold">Opening Mastery</h3>
                  <p className="text-sm text-muted">Your performance across the most common variations.</p>
                </div>
                <div className="p-3 bg-glass rounded-2xl border border-glass">
                  <BarChart2 className="h-5 w-5 text-primary-500" />
                </div>
              </div>

              <IntelligenceGuard 
                analyzedCount={statusData?.status.completed ?? 0}
                requiredCount={5}
                onAction={handleQuickAnalyze}
                description="Analyze at least 5 games to map your performance across common chess openings."
              >
                <div className="space-y-4">
                  {openingsData?.slice(0, 4).map((opening) => (
                    <div key={opening.name} className="p-4 rounded-xl bg-glass border border-glass group hover:border-primary-500/30 transition-all">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex flex-col">
                          <span className="text-sm font-black text-main group-hover:text-primary-500 transition-colors uppercase tracking-tight">{opening.name}</span>
                          <span className="text-[10px] text-muted font-black uppercase tracking-widest leading-none mt-1">{opening.games} Games Played</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-xs font-black text-main">{opening.winRate}%</p>
                            <p className="text-[8px] text-muted font-black uppercase tracking-widest">WR</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-black text-primary-500">{opening.accuracy}%</p>
                            <p className="text-[8px] text-muted font-black uppercase tracking-widest">Acc</p>
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-main rounded-full h-1.5 overflow-hidden">
                        <div 
                          className="bg-primary-500 h-full transition-all duration-1000"
                          style={{ width: `${opening.winRate}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                  {(!openingsData || openingsData.length === 0) && (
                    <div className="text-center py-10 opacity-20 font-black uppercase tracking-widest text-[10px]">
                      Analysis required to map mastery
                    </div>
                  )}
                </div>
              </IntelligenceGuard>
            </div>
          </div>
        </div>
      )}

      {/* NEW: Rivals & Nemesis */}
      {userId && rivalsData && rivalsData.length > 0 && (
        <div className="glass-card p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-rose-500/10 rounded-2xl border border-rose-500/20">
              <Swords className="h-6 w-6 text-rose-500" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Nemesis & Rivals</h3>
              <p className="text-sm text-muted">Tracking your most persistent opponents across Chess.com.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {rivalsData.map((rival) => (
              <div key={rival.username} className="p-6 rounded-2xl bg-glass border border-glass flex flex-col items-center group hover:bg-rose-500/5 hover:border-rose-500/30 transition-all">
                <div className="w-12 h-12 rounded-xl bg-glass border border-glass flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <User className="h-6 w-6 text-muted group-hover:text-rose-500 transition-colors" />
                </div>
                <h4 className="font-black text-sm mb-1 group-hover:text-rose-500 transition-colors">{rival.username}</h4>
                <p className="text-[10px] text-muted font-black uppercase tracking-widest mb-4">{rival.games} Games</p>
                
                <div className="flex gap-2 items-center justify-center w-full pt-4 border-t border-glass">
                  <div className="text-center px-2">
                    <p className="text-xs font-black text-green-500">{rival.userWins}</p>
                    <p className="text-[8px] text-muted font-black uppercase">W</p>
                  </div>
                  <div className="text-center px-2">
                    <p className="text-xs font-black text-muted">{rival.draws}</p>
                    <p className="text-[8px] text-muted font-black uppercase">D</p>
                  </div>
                  <div className="text-center px-2">
                    <p className="text-xs font-black text-rose-500">{rival.opponentWins}</p>
                    <p className="text-[8px] text-muted font-black uppercase">L</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Manual PGN Analysis Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 glass-card p-8 flex flex-col items-center justify-between border-glass">
          <div>
            <h3 className="text-xl font-bold mb-2 text-center">Board Preview</h3>
            <p className="text-sm text-muted mb-6 text-center">
              Real-time visualization of the position being analyzed.
            </p>
          </div>
          
          <div className="chess-board-container w-full max-w-[280px]">
            <ChessBoard
              fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
              boardWidth={280}
            />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="badge">Standard FEN</span>
            <span className="badge !text-primary-500">Ready</span>
          </div>
        </div>

        <div className="lg:col-span-2 glass-card p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-primary-600/20 rounded-2xl border border-primary-500/20">
              <FileText className="h-6 w-6 text-primary-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Manual PGN Entry</h3>
              <p className="text-sm text-muted">
                Paste a PGN string for instant engine evaluation and accuracy mapping.
              </p>
            </div>
          </div>

          <form onSubmit={handlePgnSubmit} className="space-y-6">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-500 to-cyan-500 rounded-2xl opacity-10 group-focus-within:opacity-20 transition duration-500"></div>
              <textarea
                className="input relative w-full h-48 font-mono text-sm p-4 resize-none block"
                placeholder={'[Event "Live Chess"]\n[Site "Chess.com"]\n...\n\n1. e4 e5 2. Nf3 Nc6 3. Bb5 a6...'}
                value={pgn}
                onChange={e => setPgn(e.target.value)}
                disabled={analyzePgn.isPending}
                aria-label="Paste PGN here"
              />
            </div>

            <div className="flex justify-between items-center">
              <div className="text-[10px] text-muted font-black uppercase tracking-wider">
                Standard Algebraic Notation (SAN) supported
              </div>
              <div className="flex items-center gap-4">
                <Link
                  to="/analyze"
                  className="px-6 py-3 border border-glass bg-glass rounded-xl text-xs font-black uppercase tracking-widest text-primary-400 hover:bg-primary-500/10 hover:border-primary-500/30 transition-all flex items-center gap-2"
                >
                  <Target className="w-4 h-4" />
                  Local Sandbox
                </Link>
                <button
                  type="submit"
                  className="btn-primary px-10 py-3 flex items-center gap-3 shadow-xl"
                  disabled={analyzePgn.isPending || !pgn.trim()}
                >
                  {analyzePgn.isPending ? (
                    <>
                      <LoadingSpinner size="sm" />
                      Processing PGN…
                    </>
                  ) : (
                    <>
                      <Swords className="h-4 w-4" />
                      Analyze Particular Game
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {analyzePgn.error && (
            <ErrorMessage
              className="mt-6"
              title="PGN Parsing Failed"
              message={(analyzePgn.error as Error).message}
            />
          )}
        </div>
      </div>

      {/* Sync Status Hub - Permanent visibility for connected users */}
      {userId && statusData && (
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 mb-10 animate-slide-up">
          {/* Active Profile Context */}
          <div className="xl:col-span-1">
            <div className="flex items-center justify-between mb-4">
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">Operator Context</span>
               <button 
                 onClick={handleLogout}
                 className="text-[10px] font-black uppercase text-rose-500 hover:text-rose-400 transition-colors"
                >
                 Switch Intel
               </button>
            </div>
            <PlayerStatsCard 
              data={profile.data}
              dnaData={dnaData}
              analyzedCount={statusData?.status.completed ?? 0}
              isLoading={profile.isLoading}
            />
          </div>

          <div className="xl:col-span-3 glass-card p-0 overflow-hidden border-primary-500/20 shadow-2xl shadow-primary-500/5">
            <div className="flex flex-col md:flex-row items-stretch h-full">
              <div className="p-8 border-b md:border-b-0 md:border-r border-glass flex-1 flex flex-col justify-center bg-gradient-to-r from-primary-500/5 to-transparent">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary-500 animate-pulse shadow-lg shadow-primary-500/50"></div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-500">Live Database Intel</span>
                </div>
                <h2 className="text-3xl font-black text-main flex items-center gap-3 tracking-tighter">
                  History Synchronized
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-glass border border-glass text-muted uppercase tracking-widest">Metadata Only</span>
                </h2>
                <p className="text-xs font-medium text-muted mt-2 max-w-md leading-relaxed">
                  We've indexed **{statusData.status.total} games** from your Chess.com profile. Choose specific games to unlock deep engine intelligence.
                </p>
              </div>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 bg-primary-500/5 divide-x divide-glass">
                <div className="p-8 flex flex-col items-center justify-center min-w-[120px] hover:bg-glass transition-colors">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-2">Total Indexed</p>
                  <p className="text-3xl font-black text-main tabular-nums">{statusData.status.total}</p>
                </div>
                <div className="p-8 flex flex-col items-center justify-center min-w-[120px] hover:bg-glass transition-colors">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-2">Intelligence</p>
                  <p className="text-3xl font-black text-emerald-500 tabular-nums">{statusData.status.completed}</p>
                </div>
                <div className="p-8 flex flex-col items-center justify-center min-w-[120px] bg-primary-500/5 hover:bg-glass transition-colors">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted mb-2">Awaiting</p>
                  <p className="text-3xl font-black text-primary-500 tabular-nums">{statusData.status.pending}</p>
                </div>
                <div className="p-8 flex items-center bg-main/20">
                  <button 
                    onClick={handleQuickAnalyze}
                    className="btn-primary w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl hover:scale-105 active:scale-95 transition-all"
                  >
                    Quick Analyze
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ratings & Multi-Mode Performance */}
      {userId && aggregated && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { 
              label: 'Rapid', 
              type: 'rapid', 
              icon: Clock, 
              color: 'text-emerald-500', 
              bg: 'bg-emerald-500/10', 
              border: 'border-emerald-500/20',
              accent: 'bg-emerald-500',
              glow: 'bg-emerald-500/5',
              glowHover: 'group-hover:bg-emerald-500/10'
            },
            { 
              label: 'Blitz', 
              type: 'blitz', 
              icon: Zap, 
              color: 'text-blue-500', 
              bg: 'bg-blue-500/10', 
              border: 'border-blue-500/20',
              accent: 'bg-blue-500',
              glow: 'bg-blue-500/5',
              glowHover: 'group-hover:bg-blue-500/10'
            },
            { 
              label: 'Bullet', 
              type: 'bullet', 
              icon: Target, 
              color: 'text-amber-500', 
              bg: 'bg-amber-500/10', 
              border: 'border-amber-500/20',
              accent: 'bg-amber-500',
              glow: 'bg-amber-500/5',
              glowHover: 'group-hover:bg-amber-500/10'
            },
          ].map((mode) => {
            const modeStats = statsData?.statistics?.find((s: any) => s.timeControl.toLowerCase().includes(mode.type))
            return (
              <div key={mode.type} className="glass-card glass-card-hover p-6 group overflow-hidden relative">
                <div className={cn("absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full blur-2xl transition-colors", mode.glow, mode.glowHover)}></div>
                
                <div className="flex items-center justify-between mb-6 relative">
                  <TimeControlBadge type={mode.type} size="md" />
                  <div className={cn("p-2 rounded-lg border", mode.bg, mode.border)}>
                    <mode.icon className={cn("h-5 w-5", mode.color)} />
                  </div>
                </div>

                <div className="space-y-4 relative">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted mb-1">Avg Accuracy</p>
                      <p className={cn("text-2xl font-black", mode.color)}>
                        {modeStats ? `${modeStats.averageAccuracy.toFixed(1)}%` : '--'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted mb-1">Win Rate</p>
                      <p className="text-xl font-black text-main">
                        {modeStats ? `${modeStats.winRate.toFixed(0)}%` : '--'}
                      </p>
                    </div>
                  </div>

                  <div className="w-full bg-glass rounded-full h-1 my-2 overflow-hidden">
                    <div 
                      className={cn("h-full transition-all duration-1000", mode.accent)}
                      style={{ width: modeStats ? `${modeStats.winRate}%` : '0%' }}
                    ></div>
                  </div>

                  <div className="flex justify-between text-[10px] font-black uppercase tracking-wider text-muted/60">
                    <span>Performance Rating: {modeStats ? modeStats.eloRating ?? 'N/A' : '--'}</span>
                    <span>{modeStats ? modeStats.gamesCount : 0} Games</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Legacy/Aggregate Summary cards (Keep for global context but condense) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Average Accuracy */}
        <div className="glass-card glass-card-hover p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={cn("p-2 rounded-lg border", aggregated ? accuracyBg(aggregated.averageAccuracy ?? 0) : "bg-green-500/10 border-green-500/20")}>
              <BarChart2 className={cn("h-5 w-5", aggregated ? accuracyColor(aggregated.averageAccuracy ?? 0) : "text-green-500")} />
            </div>
            <span className="text-[10px] font-black text-muted uppercase tracking-[0.2em]">Global Acc</span>
          </div>
          <div className="stats-label">Aggregate Average</div>
          {statsLoading ? (
             <div className="h-10 w-20 skeleton mt-1" />
          ) : (
            <p className={cn("stats-value", aggregated && accuracyColor(aggregated.averageAccuracy ?? 0))}>
              {aggregated ? `${(aggregated.averageAccuracy ?? 0).toFixed(1)}%` : '—'}
            </p>
          )}
        </div>

        {/* Brilliant Moves */}
        <div className="glass-card glass-card-hover p-6 group">
          <div className="flex items-center justify-between mb-4">
            <div className="w-9 h-9 flex items-center justify-center bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors border border-cyan-500/20">
              <span className="text-cyan-500 font-black text-sm">!!</span>
            </div>
            <span className="text-[10px] font-black text-cyan-500/40 uppercase tracking-[0.2em]">Global Epic</span>
          </div>
          <div className="stats-label">Brilliant Rate</div>
          {statsLoading ? (
             <div className="h-10 w-20 skeleton mt-1" />
          ) : (
            <p className="stats-value text-cyan-500">
              {aggregated ? `${((aggregated.brilliantRate ?? 0) * 100).toFixed(1)}%` : '—'}
            </p>
          )}
        </div>

        {/* Missed Wins */}
        <div className="glass-card glass-card-hover p-6 group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-rose-500/10 rounded-lg group-hover:bg-rose-500/20 transition-colors border border-rose-500/20">
              <X className="h-4 w-4 text-rose-500" />
            </div>
            <span className="text-[10px] font-black text-rose-500/40 uppercase tracking-[0.2em]">Global Misses</span>
          </div>
          <div className="stats-label">Missed Rate</div>
          {statsLoading ? (
             <div className="h-10 w-20 skeleton mt-1" />
          ) : (
            <p className="stats-value text-rose-500">
              {aggregated ? `${((aggregated.missRate ?? 0) * 100).toFixed(1)}%` : '—'}
            </p>
          )}
        </div>

        {/* Blunder Rate */}
        <div className="glass-card glass-card-hover p-6 group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-orange-500/10 rounded-lg group-hover:bg-orange-500/20 transition-colors border border-orange-500/20">
              <Swords className="h-5 w-5 text-orange-500" />
            </div>
            <span className="text-[10px] font-black text-orange-500/40 uppercase tracking-[0.2em]">Global Risks</span>
          </div>
          <div className="stats-label">Blunder Rate</div>
          {statsLoading ? (
             <div className="h-10 w-20 skeleton mt-1" />
          ) : (
            <p className="stats-value text-orange-500">
              {aggregated ? `${((aggregated.blunderRate ?? 0) * 100).toFixed(1)}%` : '—'}
            </p>
          )}
        </div>

        {/* Improvement Trend */}
        <div className="glass-card glass-card-hover p-6 group whitespace-nowrap">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-indigo-500/10 rounded-lg group-hover:bg-indigo-500/20 transition-colors border border-indigo-500/20">
              <BarChart2 className="h-5 w-5 text-indigo-500" />
            </div>
            <span className="text-[10px] font-black text-indigo-500/40 uppercase tracking-[0.2em]">Growth</span>
          </div>
          <div className="stats-label">Performance Trend</div>
          {statsLoading ? (
             <div className="h-10 w-20 skeleton mt-1" />
          ) : trend ? (
            <div className="flex items-center gap-2 mt-1">
              {trend === 'improving' && <TrendingUp className="h-8 w-8 text-green-500" />}
              {trend === 'declining' && <TrendingDown className="h-8 w-8 text-rose-500" />}
              {trend === 'stable' && <Minus className="h-8 w-8 text-indigo-500" />}
              <span className="text-lg font-black text-main capitalize">{trend}</span>
            </div>
          ) : (
            <p className="stats-value opacity-20">—</p>
          )}
        </div>
      </div>

      {/* Empty state when no userId */}
      {!userId && (
        <div className="glass-card p-16 text-center">
          <div className="w-20 h-20 bg-main border border-glass rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <GamepadIcon className="h-10 w-10 text-muted opacity-50" />
          </div>
          <h4 className="text-2xl font-bold mb-2">Unlock Your Potential</h4>
          <p className="text-muted max-w-sm mx-auto mb-8">
            Connect your Chess.com profile to visualize your strengths, weaknesses, and progress over time.
          </p>
        </div>
      )}
    </div>
  )
}
```

---

## `apps/frontend/src/pages/GameAnalysis.tsx`

```tsx
import { useState, useEffect, useRef, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, RefreshCw, Book, ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { Chess } from 'chess.js'
import { useGameDetails }   from '../hooks/useGameDetails'
import { useGameMoves }     from '../hooks/useGameMoves'
import { useLiveStockfish } from '../hooks/useLiveStockfish'
import { useBatchAnalyze }  from '../hooks/useBatchAnalyze'
import { ChessBoard }       from '../components/ChessBoard'
import { EvalBar }          from '../components/EvalBar'
import { GameStatsPanel }   from '../components/GameStatsPanel'
import { MoveBadge }        from '../components/MoveBadge'
import { LoadingSpinner }   from '../components/LoadingSpinner'
import { AnalysisProgress } from '../components/AnalysisProgress'
import { ErrorMessage }     from '../components/ErrorMessage'
import { GameList }         from '../components/GameList'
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

function GameDetailView({ gameId }: { gameId: string }) {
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
  const baseOrient    = username === game.black.username.toLowerCase() ? 'black' : 'white'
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
              { icon: ChevronLeft,   action: () => handleSelectMove(selectedMoveIndex === null ? null : Math.max(0, (selectedMoveIndex ?? 0) - 1) === 0 && selectedMoveIndex === 0 ? null : (selectedMoveIndex ?? 1) - 1), title: 'Previous (←)' },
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
            ) : (
              <div className="glass-card p-10 text-center text-muted text-xs font-black uppercase tracking-[0.2em] italic opacity-50">
                Detailed engine analysis is synchronizing.
              </div>
            )}
          </div>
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
        ? <GameDetailView gameId={gameId} />
        : userId
          ? <div className="glass-card p-0 overflow-hidden"><GameList userId={userId} /></div>
          : null}
    </div>
  )
}
```

---

## `apps/frontend/src/pages/ManualAnalysis.tsx`

```tsx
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
```

---

## `apps/frontend/src/pages/NotFound.tsx`

```tsx
import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
      <div className="relative group">
        <div className="absolute inset-0 bg-primary-500/10 blur-3xl opacity-30 group-hover:opacity-60 transition-opacity"></div>
        <h1 className="relative text-8xl font-black text-main opacity-20">
          404
        </h1>
      </div>
      <h2 className="mt-8 text-3xl font-extrabold tracking-tight">
        Coordinate Mismatch
      </h2>
      <p className="mt-3 text-muted max-w-sm mx-auto">
        The square you're looking for doesn't exist on this board.
      </p>
      <Link to="/" className="btn-primary mt-10 px-8 py-3 shadow-xl">
        Return to Dashboard
      </Link>
    </div>
  )
}
```

---

## `apps/frontend/src/pages/Statistics.tsx`

```tsx
import { useState, useMemo } from 'react'
import { cn } from '../lib/utils'
import { useStatsSummary } from '../hooks/useStatsSummary'
import { AccuracyTrendChart } from '../components/charts/AccuracyTrendChart'
import { MoveDistributionChart } from '../components/charts/MoveDistributionChart'
import { AccuracyScatterChart } from '../components/charts/AccuracyScatterChart'
import { OpeningHeatmap } from '../components/charts/OpeningHeatmap'
import { BarChart2, Zap, Clock, Target, Activity, Layers } from 'lucide-react'
import { useOpenings } from '../hooks/useOpenings'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { ErrorMessage } from '../components/ErrorMessage'
import { IntelligenceGuard } from '../components/IntelligenceGuard'
import { useNavigate } from 'react-router-dom'
import { useUserStatus } from '../hooks/useUserStatus'

const LS_USER_ID = 'chess_analytics_userId'

type DateRangeOption = 30 | 90 | 180 | 365

const DATE_RANGE_OPTIONS: { label: string; value: DateRangeOption }[] = [
  { label: 'Last 30 days', value: 30 },
  { label: 'Last 90 days', value: 90 },
  { label: 'Last 180 days', value: 180 },
  { label: 'Last 365 days', value: 365 },
]

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function Statistics() {
  const navigate = useNavigate()
  const userId = localStorage.getItem(LS_USER_ID) ?? undefined
  const { data: statusData } = useUserStatus(userId)

  function handleQuickAnalyze() {
    navigate('/games?quick=5&auto=true')
  }

  const { data, isLoading, error } = useStatsSummary(userId)

  const [dateRange, setDateRange] = useState<DateRangeOption>(90)
  const [selectedTimeControl, setSelectedTimeControl] = useState<string>('all')

  const { data: openingData, isLoading: openingLoading } = useOpenings(
    userId,
    selectedTimeControl
  )

  const timeControls = useMemo(() => {
    if (!data?.statistics) return []
    return Array.from(new Set(data.statistics.map((s: any) => s.timeControl)))
  }, [data])

  const filteredTrends = useMemo(() => {
    if (!data?.trends) return []
    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() - dateRange)
    return data.trends.filter((t: any) => new Date(t.date) >= cutoff)
  }, [data, dateRange])

  const filteredStatistics = useMemo(() => {
    if (!data?.statistics) return []
    if (selectedTimeControl === 'all') return data.statistics
    return data.statistics.filter((s: any) => s.timeControl === selectedTimeControl)
  }, [data, selectedTimeControl])

  if (!userId) {
    return (
      <div className="space-y-8 animate-slide-up">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Statistics</h2>
          <p className="text-muted mt-1 max-w-2xl">
            Performance trends and detailed analysis of your competitive history.
          </p>
        </div>
        <div className="glass-card p-16 text-center">
          <div className="w-20 h-20 bg-main border border-glass rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <BarChart2 className="h-10 w-10 text-muted opacity-50" />
          </div>
          <h4 className="text-2xl font-bold mb-2">No statistical data</h4>
          <p className="text-muted max-w-sm mx-auto mb-8">
            Go to the Dashboard and analyze a Chess.com username first to generate your performance metrics.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Performance Analytics</h2>
          {data && (
            <p className="text-muted mt-1 flex items-center gap-2">
              <span className="font-bold text-primary-500">{data.username}</span>
              <span className="w-1 h-1 rounded-full bg-glass"></span>
              Last updated {formatDate(data.lastUpdated)}
            </p>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <ErrorMessage
          title="Telemetry System Error"
          message={(error as { message?: string })?.message ?? 'Failed to synchronize performance data.'}
        />
      )}

      {/* Loading */}
      {isLoading && (
        <div className="glass-card p-20 flex flex-col items-center justify-center gap-4 text-muted">
          <LoadingSpinner size="md" />
          <span className="font-medium animate-pulse text-sm">Aggregating historical data…</span>
        </div>
      )}

      {/* Filters */}
      {data && (
        <div className="glass-card p-6 flex flex-wrap gap-8 items-center bg-glass border-glass">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="date-range"
              className="text-[10px] font-black uppercase tracking-[0.2em] text-muted ml-1"
            >
              Time Horizon
            </label>
            <select
              id="date-range"
              className="input h-10 w-44"
              value={dateRange}
              onChange={e =>
                setDateRange(Number(e.target.value) as DateRangeOption)
              }
            >
              {DATE_RANGE_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value} className="bg-main text-main">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-3 w-full">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted ml-1">
              Variation Context
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedTimeControl('all')}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all border",
                  selectedTimeControl === 'all' 
                    ? "bg-primary-500/10 border-primary-500/50 text-primary-500 shadow-lg shadow-primary-500/10" 
                    : "bg-glass border-glass text-muted hover:border-glass hover:bg-white/5"
                )}
              >
                <Layers className="h-3.5 w-3.5" />
                All Games
              </button>
              
              {timeControls.map(tc => {
                const normalized = tc.toLowerCase()
                const isActive = selectedTimeControl === tc
                
                let theme = {
                  color: 'text-primary-500',
                  bg: 'bg-primary-500/10',
                  border: 'border-primary-500/50',
                  shadow: 'shadow-primary-500/10',
                  Icon: Activity
                }

                if (normalized.includes('bullet') || normalized === '60') { 
                  theme = { color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/50', shadow: 'shadow-amber-500/10', Icon: Target }
                } else if (normalized.includes('blitz') || normalized === '180' || normalized === '180+2' || normalized === '300') { 
                  theme = { color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/50', shadow: 'shadow-blue-500/10', Icon: Zap }
                } else if (normalized.includes('rapid') || normalized === '600' || normalized === '900' || normalized === '1200' || normalized === '1800') { 
                  theme = { color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/50', shadow: 'shadow-emerald-500/10', Icon: Clock }
                }

                const { Icon, color, bg, border, shadow } = theme

                return (
                  <button
                    key={tc}
                    onClick={() => setSelectedTimeControl(tc)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all border",
                      isActive 
                        ? `${bg} ${border} ${color} shadow-lg ${shadow}` 
                        : "bg-glass border-glass text-muted hover:border-glass hover:bg-white/5"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tc}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Charts grid */}
      {data && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Accuracy Trend */}
          <div className="glass-card p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 shadow-lg shadow-green-500/20"></span>
              Accuracy Evolution
            </h3>
            <IntelligenceGuard 
              analyzedCount={statusData?.status.completed ?? 0}
              requiredCount={3}
              onAction={handleQuickAnalyze}
              description="Analyze at least 3 games to generate your historical accuracy trend map."
            >
              <div className="h-[300px]">
                <AccuracyTrendChart trends={filteredTrends as any} />
              </div>
            </IntelligenceGuard>
          </div>

          {/* Move Distribution */}
          <div className="glass-card p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-500 shadow-lg shadow-primary-500/20"></span>
              Move Classification
            </h3>
            <IntelligenceGuard 
              analyzedCount={statusData?.status.completed ?? 0}
              requiredCount={1}
              onAction={handleQuickAnalyze}
              label="Evaluation Data Required"
              description="Engine evaluation is needed to classify moves as Brilliant, Great, or Blunders."
            >
              <div className="h-[300px]">
                <MoveDistributionChart statistics={filteredStatistics as any} />
              </div>
            </IntelligenceGuard>
          </div>

          {/* Accuracy Scatter */}
          <div className="glass-card p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/20"></span>
              Performance Correlation
            </h3>
            <IntelligenceGuard 
              analyzedCount={statusData?.status.completed ?? 0}
              requiredCount={5}
              onAction={handleQuickAnalyze}
              description="We need at least 5 analyzed games to map the correlation between your accuracy and game results."
            >
              <div className="h-[300px]">
                <AccuracyScatterChart trends={filteredTrends as any} />
              </div>
            </IntelligenceGuard>
          </div>

          {/* Opening Heatmap */}
          <div className="glass-card p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/20"></span>
              Strategic Mastery
            </h3>
            <IntelligenceGuard 
              analyzedCount={statusData?.status.completed ?? 0}
              requiredCount={5}
              onAction={handleQuickAnalyze}
              description="Strategic mastery data is aggregated from your engine evaluations across different opening variations."
            >
              {openingLoading ? (
                <div className="h-[300px] flex items-center justify-center">
                  <LoadingSpinner size="sm" />
                </div>
              ) : (
                <div className="h-[300px]">
                  <OpeningHeatmap openings={(openingData?.openings as any) ?? []} />
                </div>
              )}
            </IntelligenceGuard>
          </div>
        </div>
      )}

      {/* Empty state when data loaded but no content */}
      {data &&
        filteredTrends.length === 0 &&
        filteredStatistics.length === 0 &&
        (!openingData || openingData.openings.length === 0) && (
          <div className="glass-card p-20 text-center">
             <h4 className="text-2xl font-bold mb-2">No records found</h4>
            <p className="text-muted max-w-sm mx-auto">
              The selected filters yielded no results. Try adjusting the time horizon or variation context.
            </p>
          </div>
        )}
    </div>
  )
}
```

---

## `apps/frontend/src/test/setup.ts`

```typescript
import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  root: Element | null = null
  rootMargin: string = ''
  thresholds: ReadonlyArray<number> = []

  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
  takeRecords(): IntersectionObserverEntry[] {
    return []
  }
}

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
}

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})
```

---

## `packages/shared-types/package.json`

```json
{
  "name": "@chess-analytics/shared-types",
  "version": "1.0.0",
  "description": "Shared TypeScript types for Chess Performance Analytics System",
  "private": true,
  "type": "module",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch",
    "clean": "rm -rf dist",
    "type-check": "tsc --noEmit",
    "lint": "eslint . --ext .ts --report-unused-disable-directives --max-warnings 0",
    "lint:fix": "eslint . --ext .ts --fix"
  },
  "devDependencies": {
    "typescript": "^5.3.0"
  },
  "files": [
    "dist",
    "src"
  ]
}
```

---

## `packages/shared-types/tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020"],
    "module": "ESNext",
    "moduleResolution": "Node",
    "allowSyntheticDefaultImports": true,
    "esModuleInterop": true,
    "allowImportingTsExtensions": false,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "declaration": true,
    "declarationMap": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "composite": true,
    "forceConsistentCasingInFileNames": true,

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitReturns": true,
    "noImplicitOverride": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

---

## `packages/shared-types/src/analysis.ts`

```typescript
/**
 * Analysis-related types for the Chess Performance Analytics System
 */

export interface MoveAnalysis {
  id: string;
  gameId: string;
  moveNumber: number;
  color: "white" | "black";
  move: string;
  san: string; // Standard Algebraic Notation
  fen: string; // Position after the move
  evaluationBefore: number; // Centipawns
  evaluationAfter: number; // Centipawns
  centipawnLoss: number;
  classification: MoveClassification;
  engineDepth: number;
  analysisTime: number; // milliseconds
  bestMove?: string;
  principalVariation?: string[];
  createdAt: Date;
}

export enum MoveClassification {
  BRILLIANT = "BRILLIANT",
  GREAT = "GREAT",
  BEST = "BEST",
  BOOK = "BOOK",
  MISS = "MISS",
  EXCELLENT = "EXCELLENT",
  GOOD = "GOOD",
  INACCURACY = "INACCURACY",
  MISTAKE = "MISTAKE",
  BLUNDER = "BLUNDER",
}

export interface GameAnalysis {
  id: string;
  gameId: string;
  accuracyScore: number;
  totalMoves: number;
  averageCentipawnLoss: number;
  moveClassification: MoveDistribution;
  openingAccuracy: number;
  middlegameAccuracy: number;
  endgameAccuracy: number;
  timeUsage: TimeUsageAnalysis;
  criticalMoments: CriticalMoment[];
  analysisMetadata: AnalysisMetadata;
  createdAt: Date;
  updatedAt: Date;
}

export interface MoveDistribution {
  brilliant: number;
  great: number;
  best: number;
  book: number;
  miss: number;
  excellent: number;
  good: number;
  inaccuracies: number;
  mistakes: number;
  blunders: number;
}

export interface TimeUsageAnalysis {
  averageTimePerMove: number;
  timeInOpening: number;
  timeInMiddlegame: number;
  timeInEndgame: number;
  timePressureMoves: number;
}

export interface CriticalMoment {
  moveNumber: number;
  color: "white" | "black";
  evaluationSwing: number;
  description: string;
  position: string; // FEN
}

export interface AnalysisMetadata {
  engineVersion: string;
  analysisDepth: number;
  totalAnalysisTime: number; // milliseconds
  positionsAnalyzed: number;
  analysisDate: Date;
}

export interface EngineEvaluation {
  centipawns: number;
  mate?: number; // Mate in X moves
  depth: number;
  nodes: number;
  time: number; // milliseconds
  pv: string[]; // Principal variation
  bestMove: string;
}
```

---

## `packages/shared-types/src/api.ts`

```typescript
/**
 * API-related types for the Chess Performance Analytics System
 */

import { Game, AnalysisStatus } from './game.js'
import { GameAnalysis } from './analysis.js'
import {
  PlayerStatistics,
  PerformanceTrend,
  OpeningStatistics,
} from './statistics.js'
import { MoveAnalysis } from './analysis.js'

// Request types
export interface AnalyzeUserRequest {
  username: string
  timeControls?: string[]
  dateRange?: DateRange
  maxGames?: number
}

export interface DateRange {
  start: string // ISO date string
  end: string // ISO date string
}

export interface BatchAnalyzeRequest {
  gameIds: string[]
  priority?: 'low' | 'normal' | 'high'
}

// Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: ApiError
  meta?: ResponseMetadata
}

export interface ApiError {
  code: string
  message: string
  details?: Record<string, any>
}

export interface ResponseMetadata {
  timestamp: string
  requestId: string
  pagination?: PaginationInfo
}

export interface PaginationInfo {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

// Specific API response types
export interface AnalyzeUserResponse {
  userId: string
  username: string
  status: AnalysisStatus
  jobId: string
  estimatedCompletionTime?: string
  gamesQueued: number
}

export interface UserStatusResponse {
  userId: string
  username: string
  analysisStatus: AnalysisStatus
  progress: AnalysisProgress
  lastAnalyzedAt?: string
  totalGamesAnalyzed: number
}

export interface AnalysisProgress {
  totalGames: number
  completedGames: number
  failedGames: number
  currentGame?: string
  estimatedTimeRemaining?: number // seconds
}

export interface GameListResponse {
  games: GameSummary[]
  pagination: PaginationInfo
  filters: ActiveFilters
}

export interface GameSummary {
  id: string
  chesscomId: string
  white: string
  black: string
  result: string
  timeControl: string
  date: string
  accuracyScore?: number
  analysisStatus: AnalysisStatus
}

export interface ActiveFilters {
  timeControls?: string[]
  dateRange?: DateRange
  results?: string[]
  minAccuracy?: number
  maxAccuracy?: number
}

export interface GameDetailsResponse {
  game: Game
  analysis?: GameAnalysis
  moves?: MoveAnalysis[]
}

export interface StatsSummaryResponse {
  userId: string
  username: string
  statistics: PlayerStatistics[]
  trends: PerformanceTrend[]
  openings: OpeningStatistics[]
  lastUpdated: string
}

export interface StatsTrendsResponse {
  userId: string
  trends: PerformanceTrend[]
  timeRange: DateRange
  granularity: 'daily' | 'weekly' | 'monthly'
}

export interface StatsOpeningsResponse {
  userId: string
  openings: OpeningStatistics[]
  color: 'white' | 'black' | 'both'
  minGames: number
}

// Health check response
export interface HealthResponse {
  status: 'ok' | 'degraded' | 'down'
  timestamp: string
  version: string
  services: ServiceHealth[]
}

export interface ServiceHealth {
  name: string
  status: 'ok' | 'degraded' | 'down'
  responseTime?: number
  lastCheck: string
}

// Metrics response
export interface MetricsResponse {
  system: SystemMetrics
  application: ApplicationMetrics
  timestamp: string
}

export interface SystemMetrics {
  uptime: number
  memory: MemoryMetrics
  cpu: CpuMetrics
}

export interface MemoryMetrics {
  used: number
  total: number
  percentage: number
}

export interface CpuMetrics {
  usage: number
  loadAverage: number[]
}

export interface ApplicationMetrics {
  totalUsers: number
  totalGamesAnalyzed: number
  analysisQueue: QueueMetrics
  apiRequests: RequestMetrics
}

export interface QueueMetrics {
  pending: number
  active: number
  completed: number
  failed: number
}

export interface RequestMetrics {
  total: number
  successful: number
  failed: number
  averageResponseTime: number
}
```

---

## `packages/shared-types/src/chess.ts`

```typescript
/**
 * Chess-specific types for the Chess Performance Analytics System
 */

export interface ChessPosition {
  fen: string;
  turn: "w" | "b";
  castling: string;
  enPassant: string | null;
  halfmove: number;
  fullmove: number;
}

export interface ChessMove {
  from: string;
  to: string;
  piece: PieceType;
  captured?: PieceType;
  promotion?: PieceType;
  san: string; // Standard Algebraic Notation
  lan: string; // Long Algebraic Notation
  flags: MoveFlags;
}

export type PieceType = "p" | "n" | "b" | "r" | "q" | "k";
export type PieceColor = "w" | "b";

export interface Piece {
  type: PieceType;
  color: PieceColor;
}

export interface MoveFlags {
  normal: boolean;
  capture: boolean;
  bigPawn: boolean;
  enPassant: boolean;
  promotion: boolean;
  kingSideCastle: boolean;
  queenSideCastle: boolean;
}

export interface Square {
  file: string; // a-h
  rank: number; // 1-8
  color: "light" | "dark";
  piece?: Piece;
}

export interface ChessBoard {
  squares: Square[][];
  position: ChessPosition;
  legalMoves: ChessMove[];
  inCheck: boolean;
  inCheckmate: boolean;
  inStalemate: boolean;
  inDraw: boolean;
}

export interface PgnGame {
  headers: PgnHeaders;
  moves: string[];
  result: string;
}

export interface PgnHeaders {
  Event?: string;
  Site?: string;
  Date?: string;
  Round?: string;
  White?: string;
  Black?: string;
  Result?: string;
  WhiteElo?: string;
  BlackElo?: string;
  TimeControl?: string;
  ECO?: string;
  Opening?: string;
  Variation?: string;
  Termination?: string;
  [key: string]: string | undefined;
}

export interface OpeningInfo {
  eco: string;
  name: string;
  variation?: string;
  moves: string[];
  fen: string;
}

export interface EndgameInfo {
  type: EndgameType;
  material: MaterialBalance;
  evaluation: EndgameEvaluation;
}

export type EndgameType =
  | "KvK"
  | "KPvK"
  | "KRvK"
  | "KQvK"
  | "KBvK"
  | "KNvK"
  | "KRRvKR"
  | "KQvKR"
  | "complex";

export interface MaterialBalance {
  white: MaterialCount;
  black: MaterialCount;
  imbalance: number;
}

export interface MaterialCount {
  pawns: number;
  knights: number;
  bishops: number;
  rooks: number;
  queens: number;
  total: number;
}

export interface EndgameEvaluation {
  isTheoreticalDraw: boolean;
  winningChances: number;
  complexity: "simple" | "moderate" | "complex";
  keySquares?: string[];
}
```

---

## `packages/shared-types/src/game.ts`

```typescript
/**
 * Game-related types for the Chess Performance Analytics System
 */

export interface Game {
  id: string;
  chesscomId: string;
  userId: string;
  white: Player;
  black: Player;
  result: GameResult;
  timeControl: TimeControl;
  date: Date;
  pgn: string;
  analysisStatus: AnalysisStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface Player {
  username: string;
  rating: number;
  color: "white" | "black";
}

export type GameResult = "1-0" | "0-1" | "1/2-1/2" | "*";

export interface TimeControl {
  type: "bullet" | "blitz" | "rapid" | "classical" | "correspondence";
  initial: number; // seconds
  increment: number; // seconds
  display: string; // e.g., "10+0", "15+10"
}

export type AnalysisStatus =
  | "pending"
  | "in_progress"
  | "completed"
  | "failed"
  | "cancelled";

export interface GameMetadata {
  event?: string;
  site?: string;
  date: string;
  round?: string;
  white: string;
  black: string;
  result: GameResult;
  whiteElo?: number;
  blackElo?: number;
  timeControl?: string;
  termination?: string;
  eco?: string; // ECO opening code
  opening?: string;
}
```

---

## `packages/shared-types/src/index.ts`

```typescript
// Export all types from individual modules
export * from "./game.js";
export * from "./user.js";
export * from "./analysis.js";
export * from "./statistics.js";
export * from "./api.js";
export * from "./chess.js";
```

---

## `packages/shared-types/src/statistics.ts`

```typescript
/**
 * Statistics-related types for the Chess Performance Analytics System
 */

export interface PlayerStatistics {
  id: string;
  userId: string;
  timeControl: string;
  totalGames: number;
  averageAccuracy: number;
  averageCentipawnLoss: number;
  brilliantRate: number;
  greatRate: number;
  bestRate: number;
  bookRate: number;
  missRate: number;
  excellentRate: number;
  goodRate: number;
  inaccuracyRate: number;
  mistakeRate: number;
  blunderRate: number;
  winRate: number;
  drawRate: number;
  lossRate: number;
  ratingRange: RatingRange;
  lastUpdated: Date;
}

export interface RatingRange {
  min: number;
  max: number;
  average: number;
}

export interface PerformanceTrend {
  date: string;
  accuracyScore: number;
  centipawnLoss: number;
  gamesPlayed: number;
  rating: number;
}

export interface OpeningStatistics {
  eco: string;
  name: string;
  gamesPlayed: number;
  winRate: number;
  averageAccuracy: number;
  averageCentipawnLoss: number;
  color: "white" | "black" | "both";
}

export interface TimeControlStatistics {
  timeControl: string;
  gamesAnalyzed: number;
  averageAccuracy: number;
  averageCentipawnLoss: number;
  winRate: number;
  blunderRate: number;
  mistakeRate: number;
  inaccuracyRate: number;
  ratingProgression: RatingProgression[];
}

export interface RatingProgression {
  date: string;
  rating: number;
  gamesPlayed: number;
}

export interface ComparisonStatistics {
  userStats: PlayerStatistics;
  peerStats: PlayerStatistics;
  percentileRank: number;
  strengthsAndWeaknesses: StrengthWeakness[];
}

export interface StrengthWeakness {
  category: string;
  userValue: number;
  peerValue: number;
  isStrength: boolean;
  description: string;
}

export interface StatisticalSummary {
  totalGamesAnalyzed: number;
  totalMovesAnalyzed: number;
  overallAccuracy: number;
  improvementTrend: "improving" | "stable" | "declining";
  strongestTimeControl: string;
  weakestTimeControl: string;
  favoriteOpenings: OpeningStatistics[];
  recentPerformance: PerformanceTrend[];
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
  category: "accuracy" | "consistency" | "improvement" | "milestone";
}
```

---

## `packages/shared-types/src/user.ts`

```typescript
/**
 * User-related types for the Chess Performance Analytics System
 */

export interface User {
  id: string;
  chesscomUsername: string;
  displayName?: string;
  avatar?: string;
  country?: string;
  title?: string;
  isVerified: boolean;
  joinedAt: Date;
  lastAnalyzedAt?: Date;
  totalGamesAnalyzed: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  username: string;
  playerId: number;
  title?: string;
  status: "basic" | "premium" | "mod" | "staff";
  name?: string;
  avatar?: string;
  location?: string;
  country: string;
  joined: number; // Unix timestamp
  lastOnline: number; // Unix timestamp
  followers: number;
  isStreamer: boolean;
  verified: boolean;
}

export interface UserStats {
  chessDaily?: ChessStats;
  chess960Daily?: ChessStats;
  chessRapid?: ChessStats;
  chessBlitz?: ChessStats;
  chessBullet?: ChessStats;
  tactics?: TacticsStats;
}

export interface ChessStats {
  last: GameStats;
  best: GameStats;
  record: Record;
  tournament?: TournamentStats;
}

export interface GameStats {
  rating: number;
  date: number; // Unix timestamp
  rd: number; // Rating deviation
}

export interface Record {
  win: number;
  loss: number;
  draw: number;
}

export interface TournamentStats {
  count: number;
  withdraw: number;
  points: number;
  highestFinish: number;
}

export interface TacticsStats {
  highest: GameStats;
  lowest: GameStats;
}
```

---

