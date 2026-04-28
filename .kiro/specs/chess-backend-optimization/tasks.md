# Implementation Plan

- [x] 1. Write bug condition exploration tests
  - **Property 1: Bug Condition** - Stockfish Config, Cleanup, Progress, Consolidation, Dead Code
  - **CRITICAL**: These tests MUST FAIL on unfixed code — failure confirms the bugs exist
  - **DO NOT attempt to fix the tests or the code when they fail**
  - **NOTE**: These tests encode the expected behavior — they will validate the fix when they pass after implementation
  - **GOAL**: Surface counterexamples that demonstrate each bug exists
  - Create `apps/backend/src/services/__tests__/bugfix-exploration.test.ts`
  - **Bug 1a — Thread count**: Spy on `StockfishEngineService._write`, call `initialize()`, assert a `setoption name Threads value N` command was sent where N = `Math.max(1, os.cpus().length - 1)` — will FAIL (sends `Threads value 1`)
  - **Bug 1b — ucinewgame**: After initializing the engine, call `sendNewGame()` and assert it exists and sends `ucinewgame` followed by `isready` — will FAIL (method does not exist)
  - **Bug 2 — Cleanup hooks**: Mock `stockfishEngine.terminate()`, emit a simulated `SIGTERM` event, assert `terminate()` was called before `process.exit()` — will FAIL (terminate not called)
  - **Bug 3 — WebSocket progress**: Run a 3-game batch with a mock `wss`, collect emitted messages, assert exactly 3 `GAME_ANALYZED` events with `completed` values 1, 2, 3 — will FAIL (no events emitted)
  - **Bug 4 — Import graph**: Read `analysis-worker.ts` source, assert it does NOT import from `analysis-calculator.ts`, `stats-calculator.ts`, or `dna-service.ts` — will FAIL (all three are imported)
  - **Bug 5 — Dead files**: Assert `circuit-breaker.ts`, `health-alerting.ts`, and `materialized-view-service.ts` do NOT exist on disk — will FAIL (all three exist)
  - Run tests on UNFIXED code
  - **EXPECTED OUTCOME**: All six assertions FAIL (this is correct — it proves the bugs exist)
  - Document counterexamples found (e.g., "Threads value 1 sent instead of 7", "sendNewGame is not a function", "terminate never called on SIGTERM")
  - Mark task complete when tests are written, run, and failures are documented
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

- [x] 2. Write preservation property tests (BEFORE implementing fix)
  - **Property 2: Preservation** - FEN Evaluation, Move Classification, Accuracy Scoring
  - **IMPORTANT**: Follow observation-first methodology — observe behavior on UNFIXED code first
  - Create `apps/backend/src/services/__tests__/bugfix-preservation.test.ts`
  - **Preservation 1 — classifyMove EP bands**: Use fast-check to generate `(deltaE: number in [0,1], ctx: ClassifyContext)` pairs; assert `classifyMove` returns a valid `MoveClassification` and satisfies band invariants: deltaE >= 0.2 → BLUNDER (unless BOOK/BRILLIANT/GREAT/MISS), deltaE < 0.02 and isBest → BEST or EXCELLENT
  - **Preservation 2 — calculateAccuracyScore**: Use fast-check to generate arrays of `{ deltaE: number in [0,1] }`; assert result is always in [0, 100]
  - **Preservation 3 — calcAccuracy**: Use fast-check to generate arrays of `{ centipawnLoss: number | null }`; assert result is null iff all centipawnLoss are null, otherwise in [0, 100]
  - **Preservation 4 — calcMoveDistribution**: Use fast-check to generate move arrays with random classifications; assert percentages sum to 100 (within floating point tolerance) when total > 0
  - Observe: all four functions behave correctly on unfixed code (these are pure functions, unaffected by the bugs)
  - Run tests on UNFIXED code
  - **EXPECTED OUTCOME**: All preservation tests PASS (confirms baseline behavior to preserve)
  - Mark task complete when tests are written, run, and passing on unfixed code
  - _Requirements: 3.1, 3.2, 3.3_

- [x] 3. Fix stockfish-engine.ts
  - [x] 3.1 Replace hardcoded thread count with dynamic CPU count
    - Add `import os from 'node:os'` at the top of `stockfish-engine.ts`
    - In `_initialize()`, replace `this._write('setoption name Threads value 1')` with `this._write(\`setoption name Threads value ${Math.max(1, os.cpus().length - 1)}\`)`
    - _Bug_Condition: isBugCondition_1 — threadsConfigured < (os.cpus().length - 1)_
    - _Expected_Behavior: Threads = max(1, os.cpus().length - 1) sent during UCI init_
    - _Requirements: 2.1, 2.6_

  - [x] 3.2 Add `sendNewGame()` public method
    - Add the following method to `StockfishEngineService` after `ping()`:
      ```ts
      async sendNewGame(): Promise<void> {
        if (!this.isReady) await this.initialize()
        this._write('ucinewgame')
        this._write('isready')
        await this._waitForLine(l => l === 'readyok', 5000, 'ucinewgame readyok timeout')
      }
      ```
    - _Bug_Condition: isBugCondition_1 — ucinewgameNotSentBetweenGames_
    - _Expected_Behavior: ucinewgame + isready sent; readyok awaited before each game_
    - _Requirements: 2.1_

  - [x] 3.3 Remove circuitOpen guard from `_evaluateLocked`
    - Delete the `if (this.circuitOpen)` block at the top of `_evaluateLocked` (lines that throw "Engine circuit breaker is open")
    - Remove the `circuitOpen` field check from `processAnalyzeGame` in `analysis-worker.ts` (the `engineHealth.circuitOpen` guard)
    - The `circuitOpen`, `consecutiveFailures` fields and `handleEngineFailure` restart logic may remain; only the hard-blocking guard is removed
    - _Bug_Condition: isBugCondition_5 — circuit-breaker dead code path permanently blocks analysis_
    - _Expected_Behavior: evaluatePosition proceeds without circuit-breaker gate_
    - _Requirements: 2.5_

- [x] 4. Fix server.ts — add Stockfish cleanup to process exit handlers
  - Import `stockfishEngine` in `server.ts`: `import { stockfishEngine } from './services/stockfish-engine.js'`
  - Update `SIGTERM` handler to `async`: await `stockfishEngine.terminate()` before `server?.close(() => process.exit(0))`
  - Update `SIGINT` handler to `async`: await `stockfishEngine.terminate()` before `server?.close(() => process.exit(0))`
  - Update `uncaughtException` handler to `async`: await `stockfishEngine.terminate()` before `process.exit(1)`
  - _Bug_Condition: isBugCondition_2 — terminate() not called before process.exit()_
  - _Expected_Behavior: stockfishEngine.terminate() awaited in all three exit handlers_
  - _Preservation: server.close() and process.exit() calls remain; only terminate() is added_
  - _Requirements: 2.2_

- [x] 5. Create chess-intelligence.ts (consolidated service)
  - Create `apps/backend/src/services/chess-intelligence.ts`
  - Re-export everything from `analysis-calculator.ts`: `calculateCentipawnLoss`, `calculateExpectedPoints`, `calculateExpectedPointLoss`, `calculateAccuracyScore`, `classifyMove`, `calculateMaterial`, `ClassifyContext`
  - Re-export everything from `stats-calculator.ts`: `calcAccuracy`, `calcMoveDistribution`, `getPeriodKey`, `calcComparisonMetrics`, and all types (`MoveDistribution`, `ComparisonGame`, `ColorMetrics`, `TimeControlMetrics`, `ComparisonMetrics`, `Period`)
  - Re-export `calculatePlayerDna` and `PlayerDna` from `dna-service.ts`
  - No logic changes — pure re-export consolidation
  - _Bug_Condition: isBugCondition_4 — three separate files own overlapping chess intelligence concerns_
  - _Expected_Behavior: single chess-intelligence.ts is the sole import source for all chess logic_
  - _Requirements: 2.4_

- [x] 6. Update analysis-worker.ts
  - [x] 6.1 Switch imports to chess-intelligence.ts
    - Replace `from './analysis-calculator.js'` with `from './chess-intelligence.js'`
    - Remove the `circuitOpen` guard block: delete `const engineHealth = stockfishEngine.getHealthStatus()` and the `if (engineHealth.circuitOpen)` throw
    - _Bug_Condition: isBugCondition_4 — worker imports from three separate files_
    - _Requirements: 2.4_

  - [x] 6.2 Call `sendNewGame()` before each game's analysis
    - In `processAnalyzeGame`, after the `if (!stockfishEngine.isEngineReady())` block, add: `await stockfishEngine.sendNewGame()`
    - _Bug_Condition: isBugCondition_1 — ucinewgame not sent between games_
    - _Expected_Behavior: ucinewgame sent once per game before first position evaluation_
    - _Requirements: 2.1_

  - [x] 6.3 Accept `wss: WebSocket.Server` parameter and emit per-game progress events
    - Add `import WebSocket from 'ws'` to `analysis-worker.ts`
    - Change `startAnalysisWorker()` signature to `startAnalysisWorker(wss: WebSocket.Server): void`
    - Add a `broadcastProgress` helper inside `startAnalysisWorker` that iterates `wss.clients` and sends to `OPEN` clients
    - In the `ANALYZE_BATCH` job handler (or add one if missing), after each `processAnalyzeGame(gameId)` call completes, broadcast: `{ type: 'GAME_ANALYZED', gameId, completed: k, total: N }`
    - Update `server.ts` call site: pass the `wss` instance to `startAnalysisWorker(wss)`
    - _Bug_Condition: isBugCondition_3 — no WebSocket event emitted after each game_
    - _Expected_Behavior: N GAME_ANALYZED events emitted for a batch of N games_
    - _Requirements: 2.3_

- [x] 7. Update all import references to deleted files
  - `apps/backend/src/routes/stats.ts`: replace `from '@/services/stats-calculator.js'` with `from '@/services/chess-intelligence.js'`
  - `apps/backend/src/routes/users.ts`: replace `from '@/services/dna-service.js'` with `from '@/services/chess-intelligence.js'`
  - `apps/backend/src/routes/monitoring.ts`: remove `import { evaluateHealthAlerts } from '@/utils/health-alerting.js'` and remove the `evaluateHealthAlerts(...)` call site
  - `apps/backend/src/services/stats-aggregator.ts`: replace `from '@/services/stats-calculator.js'` with `from '@/services/chess-intelligence.js'`; remove `import { refreshMaterializedViews } from '@/services/materialized-view-service.js'` and remove the `refreshMaterializedViews(...)` call site
  - `apps/backend/src/services/chesscom-api.ts`: remove `import { CircuitBreaker, CircuitOpenError } from '../utils/circuit-breaker.js'` and replace the circuit-breaker usage with direct calls (or remove the wrapper)
  - `apps/backend/src/services/__tests__/analysis-calculator.test.ts`: update import to `from '../chess-intelligence.js'`
  - `apps/backend/src/services/__tests__/move-classification-property.test.ts`: update import to `from '../chess-intelligence.js'`
  - `apps/backend/src/services/__tests__/stats-aggregation-property.test.ts`: update import to `from '../chess-intelligence.js'`
  - `apps/backend/src/__tests__/performance/performance.test.ts`: update both imports to `from '../../services/chess-intelligence.js'`
  - `apps/backend/src/routes/__tests__/stats.test.ts`: update import to `from '@/services/chess-intelligence.js'`
  - `apps/backend/analyze-evergreen.ts`: update import to `from './src/services/chess-intelligence.js'`
  - `apps/backend/test-intel.ts`: update import to `from './src/services/chess-intelligence.js'`
  - _Requirements: 2.4, 2.5_

- [x] 8. Delete dead files
  - Delete `apps/backend/src/utils/circuit-breaker.ts`
  - Delete `apps/backend/src/utils/health-alerting.ts`
  - Delete `apps/backend/src/services/materialized-view-service.ts`
  - Delete `apps/backend/src/services/analysis-calculator.ts`
  - Delete `apps/backend/src/services/stats-calculator.ts`
  - Delete `apps/backend/src/services/dna-service.ts`
  - Delete `apps/backend/src/utils/__tests__/circuit-breaker.test.ts` (tests a deleted file)
  - Verify no remaining imports reference any of the six deleted files (`grep -r "circuit-breaker\|health-alerting\|materialized-view\|analysis-calculator\|stats-calculator\|dna-service" apps/backend/src`)
  - _Bug_Condition: isBugCondition_5 — dead modules loaded at server startup_
  - _Expected_Behavior: files do not exist on disk; no import references remain_
  - _Requirements: 2.5_

- [-] 9. Verify bug condition exploration tests now pass
  - **Property 1: Expected Behavior** - Stockfish Config, Cleanup, Progress, Consolidation, Dead Code
  - **IMPORTANT**: Re-run the SAME tests from task 1 — do NOT write new tests
  - Re-run `apps/backend/src/services/__tests__/bugfix-exploration.test.ts`
  - **EXPECTED OUTCOME**: All six assertions PASS (confirms all five bugs are fixed)
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6_

- [ ] 10. Verify preservation tests still pass
  - **Property 2: Preservation** - FEN Evaluation, Move Classification, Accuracy Scoring
  - **IMPORTANT**: Re-run the SAME tests from task 2 — do NOT write new tests
  - Re-run `apps/backend/src/services/__tests__/bugfix-preservation.test.ts`
  - **EXPECTED OUTCOME**: All preservation tests PASS (confirms no regressions)
  - _Requirements: 3.1, 3.2, 3.3_

- [ ] 11. Checkpoint — Ensure all tests pass
  - Run the full test suite: `cd apps/backend && npx vitest --run`
  - Confirm zero failures across all test files
  - Confirm TypeScript compiles cleanly: `npx tsc --noEmit`
  - Ask the user if any questions arise
