# Chess Backend Optimization Bugfix Design

## Overview

The chess analysis backend has five distinct architectural bugs that degrade reliability and throughput. This design formalizes each bug condition, defines the expected correct behavior, hypothesizes root causes, and specifies the minimal targeted changes required to fix them without regressing existing analysis correctness.

The five bugs are:

1. A new `stockfish.exe` process is spawned per game instead of reusing a persistent UCI process
2. No process-exit cleanup hooks exist, leaving zombie Stockfish processes after crashes
3. The analysis worker does not emit per-game WebSocket progress events during batch processing
4. Three separate service files (`analysis-calculator.ts`, `stats-calculator.ts`, `dna-service.ts`) duplicate chess intelligence concerns
5. Over-engineered infrastructure files (`circuit-breaker.ts`, `materialized-view-service.ts`, `health-alerting.ts`) add dead code paths with no benefit at single-user scale

---

## Glossary

- **Bug_Condition (C)**: The set of runtime conditions that trigger one of the five defects
- **Property (P)**: The desired correct behavior when the bug condition holds
- **Preservation**: Existing analysis correctness behaviors that must remain unchanged by the fix
- **StockfishEngineService**: The class in `stockfish-engine.ts` that manages the Stockfish child process via UCI
- **UCI**: Universal Chess Interface — the text protocol used to communicate with Stockfish over stdin/stdout
- **ucinewgame**: UCI command that resets Stockfish's internal state between games without restarting the process
- **isready / readyok**: UCI handshake pair used to confirm the engine is ready before sending commands
- **analysis-worker.ts**: The Bull queue processor that orchestrates per-game analysis jobs
- **chess-intelligence.ts**: The new consolidated service that will replace `analysis-calculator.ts`, `stats-calculator.ts`, and `dna-service.ts`
- **Batch**: A set of game IDs submitted together for analysis via `ANALYZE_BATCH` job type
- **WebSocket progress event**: A server-sent message carrying `{ gameId, completed, total }` emitted after each game finishes within a batch

---

## Bug Details

### Bug 1 — Stockfish Process Spawned Per Game

The bug manifests when a batch of games is submitted for analysis. The `StockfishEngineService` is a singleton but its `initialize()` method is called inside `processAnalyzeGame`, and the current implementation sets `Threads value 1`, leaving all but one CPU core idle. More critically, the existing code does not send `ucinewgame` between games, meaning internal hash tables and search state from the previous game may bleed into the next.

**Formal Specification:**

```
FUNCTION isBugCondition_1(context)
  INPUT: context = { gamesInBatch: number, threadsConfigured: number }
  OUTPUT: boolean

  RETURN context.threadsConfigured < (os.cpus().length - 1)
         OR ucinewgameNotSentBetweenGames(context)
END FUNCTION
```

**Examples:**

- Batch of 50 games on an 8-core machine: Stockfish runs with 1 thread instead of 7, analysis is ~7x slower than it could be
- Second game in a batch: engine hash tables contain state from game 1, potentially affecting evaluation accuracy
- Expected: `setoption name Threads value 7` on an 8-core machine; `ucinewgame` sent before each game's first position

### Bug 2 — No Process-Exit Cleanup for Stockfish

The bug manifests when the Node.js server exits via `SIGINT`, `SIGTERM`, or an uncaught exception. The existing `server.ts` signal handlers call `server.close()` and `process.exit()` but never call `stockfishEngine.terminate()`, leaving the `stockfish.exe` child process running as a zombie.

**Formal Specification:**

```
FUNCTION isBugCondition_2(exitEvent)
  INPUT: exitEvent of type 'SIGINT' | 'SIGTERM' | 'uncaughtException'
  OUTPUT: boolean

  RETURN stockfishEngine.proc IS NOT null
         AND stockfishEngine.terminate() NOT called before process.exit()
END FUNCTION
```

**Examples:**

- Ctrl+C during analysis: `stockfish.exe` keeps running, consuming CPU
- Server crash via uncaught exception: zombie process persists until OS reboot
- Expected: `stockfishEngine.terminate()` awaited in all three signal handlers before `process.exit()`

### Bug 3 — No Per-Game WebSocket Progress Events

The bug manifests when a batch analysis job runs. The worker processes games sequentially but only updates the database status; it never emits a WebSocket event after each individual game completes. The frontend progress bar therefore only updates when the entire batch finishes.

**Formal Specification:**

```
FUNCTION isBugCondition_3(workerContext)
  INPUT: workerContext = { batchSize: number, gamesCompleted: number }
  OUTPUT: boolean

  RETURN workerContext.batchSize > 1
         AND noWebSocketEventEmittedAfterEachGame(workerContext)
END FUNCTION
```

**Examples:**

- Batch of 20 games: progress bar stays at 0% for the entire duration, then jumps to 100%
- Expected: after each game completes, emit `{ type: 'GAME_ANALYZED', gameId, completed: N, total: 20 }` via WebSocket

### Bug 4 — Fragmented Chess Intelligence Services

The bug manifests when analysis logic is invoked. The worker imports from three separate files (`analysis-calculator.ts`, `stats-calculator.ts`, `dna-service.ts`) that each own overlapping chess intelligence concerns. This increases import surface, makes refactoring harder, and creates maintenance overhead.

**Formal Specification:**

```
FUNCTION isBugCondition_4(importGraph)
  INPUT: importGraph = set of import paths used by analysis-worker.ts
  OUTPUT: boolean

  RETURN 'analysis-calculator.ts' IN importGraph
         AND 'stats-calculator.ts' IN importGraph
         AND 'dna-service.ts' IN importGraph
END FUNCTION
```

**Examples:**

- Adding a new move classification requires editing `analysis-calculator.ts` and potentially `stats-calculator.ts`
- Expected: a single `chess-intelligence.ts` exports all chess logic; worker imports from one file

### Bug 5 — Dead Infrastructure Code Loaded at Runtime

The bug manifests when the server runs. `circuit-breaker.ts`, `materialized-view-service.ts`, and `health-alerting.ts` are imported and executed, adding code paths that provide no correctness or reliability benefit at single-user scale. The circuit breaker in particular adds a `circuitOpen` guard inside `_evaluateLocked` that can permanently block analysis with no recovery path visible to the user.

**Formal Specification:**

```
FUNCTION isBugCondition_5(loadedModules)
  INPUT: loadedModules = set of modules loaded at server startup
  OUTPUT: boolean

  RETURN 'circuit-breaker.ts' IN loadedModules
         OR 'materialized-view-service.ts' IN loadedModules
         OR 'health-alerting.ts' IN loadedModules
END FUNCTION
```

**Examples:**

- After 3 Stockfish restarts: `circuitOpen = true` permanently blocks all analysis with no UI feedback
- `refreshMaterializedViews` called after every stats update: unnecessary DB round-trips on a single-user DB
- Expected: all three files deleted; all import references removed

---

## Expected Behavior

### Preservation Requirements

**Unchanged Behaviors:**

- A valid FEN position evaluated via `stockfishEngine.evaluatePosition(fen)` SHALL continue to return a centipawn score, depth, and best move
- Move classification via `classifyMove(deltaE, ctx)` SHALL continue to use the existing EP-band logic (BRILLIANT, GREAT, EXCELLENT, GOOD, INACCURACY, MISTAKE, BLUNDER, BOOK, MISS)
- Accuracy score calculation SHALL continue to use the exponential decay formula in `calculateAccuracyScore`
- After a game analysis job completes, player statistics SHALL continue to be updated and the user stats cache invalidated
- Book moves SHALL continue to be detected and tagged as `BOOK` without engine evaluation
- When the Stockfish binary is not found, the system SHALL continue to throw a descriptive error identifying the missing binary path
- The Bull queue job structure (`ANALYZE_GAME`, `ANALYZE_BATCH`) and retry logic SHALL remain unchanged

**Scope:**
All inputs that do NOT involve the five bug conditions above should be completely unaffected by this fix. This includes:

- FEN evaluation results and their centipawn scores
- Move classification EP-band thresholds
- PGN parsing and move replay logic
- Database persistence of `MoveAnalysis` records
- Stats aggregation and cache invalidation

---

## Hypothesized Root Cause

### Bug 1 — Threads and ucinewgame

1. **Hardcoded thread count**: `_initialize()` sends `setoption name Threads value 1` unconditionally. The fix is to replace `1` with `Math.max(1, os.cpus().length - 1)`.
2. **Missing ucinewgame**: `_evaluateLocked` sends `position fen ...` directly without a preceding `ucinewgame`. The fix is to send `ucinewgame` at the start of each game's analysis sequence (once per game, not per position).

### Bug 2 — Missing Cleanup Hooks

3. **Signal handlers don't call terminate**: `server.ts` SIGINT/SIGTERM/uncaughtException handlers call `server.close()` and `process.exit()` but never `await stockfishEngine.terminate()`. The fix is to add `await stockfishEngine.terminate()` before each `process.exit()` call.

### Bug 3 — No WebSocket Emission

4. **Worker has no WebSocket reference**: `analysis-worker.ts` has no access to the WebSocket server instance. The fix is to pass the `wss` (WebSocket.Server) instance into `startAnalysisWorker()` and emit a progress event after each game completes inside the batch loop.

### Bug 4 — Fragmented Services

5. **Organic growth without consolidation**: The three files were created independently. The fix is to create `chess-intelligence.ts` that re-exports all functions from the three files, then update all import sites to point to the new file, then delete the originals.

### Bug 5 — Dead Infrastructure

6. **Over-engineering for single-user scale**: The circuit breaker, materialized views, and health alerting were added speculatively. The fix is to delete the three files and remove all their import references, including the `circuitOpen` guard in `_evaluateLocked`.

---

## Correctness Properties

Property 1: Bug Condition — Stockfish Reuse and Thread Utilization

_For any_ batch of N games submitted for analysis, the fixed system SHALL reuse a single persistent Stockfish process across all N games, send `ucinewgame` before each game's first position evaluation, and configure Stockfish with `Threads = max(1, os.cpus().length - 1)` at initialization.

**Validates: Requirements 2.1, 2.6**

Property 2: Bug Condition — Process Exit Cleanup

_For any_ process exit event (`SIGINT`, `SIGTERM`, `uncaughtException`), the fixed system SHALL call `stockfishEngine.terminate()` before `process.exit()`, ensuring no Stockfish child processes remain running after the Node.js process exits.

**Validates: Requirements 2.2**

Property 3: Bug Condition — Per-Game WebSocket Progress

_For any_ batch of N > 1 games, the fixed analysis worker SHALL emit a WebSocket event `{ type: 'GAME_ANALYZED', gameId, completed: k, total: N }` after each of the k = 1..N games completes, so the frontend receives N incremental progress updates rather than one final update.

**Validates: Requirements 2.3**

Property 4: Bug Condition — Consolidated Chess Intelligence

_For any_ invocation of analysis, stats, or DNA logic, the fixed system SHALL resolve all three concerns through `chess-intelligence.ts` as the single import source, with `analysis-calculator.ts`, `stats-calculator.ts`, and `dna-service.ts` deleted from the repository.

**Validates: Requirements 2.4**

Property 5: Bug Condition — Dead Code Removed

_For any_ server startup, the fixed system SHALL NOT load `circuit-breaker.ts`, `materialized-view-service.ts`, or `health-alerting.ts`, and no import reference to these files SHALL exist in the codebase.

**Validates: Requirements 2.5**

Property 6: Preservation — FEN Evaluation Correctness

_For any_ valid FEN string, the fixed `stockfishEngine.evaluatePosition(fen)` SHALL return the same centipawn score, depth, and best move as the original implementation, with no regression in evaluation accuracy.

**Validates: Requirements 3.1, 3.6**

Property 7: Preservation — Move Classification Correctness

_For any_ `(deltaE, ctx)` pair, the fixed `classifyMove` function SHALL return the same `MoveClassification` as the original implementation, preserving all EP-band thresholds and special-case logic (BRILLIANT, GREAT, MISS, BOOK).

**Validates: Requirements 3.2, 3.5**

Property 8: Preservation — End-to-End Analysis Pipeline

_For any_ game analysis job, the fixed worker SHALL continue to persist `MoveAnalysis` records, update the game's accuracy score, update player statistics, and invalidate the user stats cache, producing the same database state as the original implementation.

**Validates: Requirements 3.3, 3.4**

---

## Fix Implementation

### Changes Required

#### File: `apps/backend/src/services/stockfish-engine.ts`

**Function**: `StockfishEngineService._initialize()`

**Change 1 — Thread count**:
Replace the hardcoded thread value with a dynamic calculation:

```
// Before
this._write('setoption name Threads value 1')

// After
import os from 'node:os'
const threads = Math.max(1, os.cpus().length - 1)
this._write(`setoption name Threads value ${threads}`)
```

**Change 2 — Remove circuitOpen guard**:
Delete the `circuitOpen` check at the top of `_evaluateLocked` and remove the `circuitOpen`, `consecutiveFailures`, and related circuit-breaker fields from the class. The internal `handleEngineFailure` restart logic is sufficient.

**Change 3 — Add `sendNewGame()` public method**:
Add a method that sends `ucinewgame` and waits for `readyok`, to be called by the worker before each game's analysis sequence:

```
async sendNewGame(): Promise<void>
  this._write('ucinewgame')
  this._write('isready')
  await this._waitForLine(l => l === 'readyok', 5000, 'ucinewgame readyok timeout')
```

---

#### File: `apps/backend/src/server.ts`

**Change 4 — Stockfish cleanup in signal handlers**:
In each of the three signal handlers (`SIGINT`, `SIGTERM`, `uncaughtException`), add `await stockfishEngine.terminate()` before `process.exit()`:

```
process.on('SIGTERM', async () => {
  await stockfishEngine.terminate()
  server?.close(() => process.exit(0))
})
```

Apply the same pattern to `SIGINT` and `uncaughtException`.

---

#### File: `apps/backend/src/services/chess-intelligence.ts` (new file)

**Change 5 — Consolidated service**:
Create a single flat file that re-exports everything from the three source files and adds the `calculatePlayerDna` function (currently in `dna-service.ts`). The file owns:

- All exports from `analysis-calculator.ts`: `calculateCentipawnLoss`, `calculateExpectedPoints`, `calculateExpectedPointLoss`, `calculateAccuracyScore`, `classifyMove`, `calculateMaterial`, `ClassifyContext`
- All exports from `stats-calculator.ts`: `calcAccuracy`, `calcMoveDistribution`, `getPeriodKey`, `calcComparisonMetrics`, and their types
- `calculatePlayerDna` from `dna-service.ts`

No logic changes — pure consolidation.

---

#### File: `apps/backend/src/services/analysis-worker.ts`

**Change 6 — Import from chess-intelligence.ts**:
Replace imports from `analysis-calculator.ts` with imports from `chess-intelligence.ts`.

**Change 7 — Send ucinewgame before each game**:
At the start of `processAnalyzeGame`, after confirming the engine is ready, call:

```
await stockfishEngine.sendNewGame()
```

**Change 8 — Batch-aware processing with WebSocket progress**:
Modify `startAnalysisWorker` to accept a `wss: WebSocket.Server` parameter. After each game completes inside a batch loop, broadcast:

```typescript
wss.clients.forEach(client => {
  if (client.readyState === WebSocket.OPEN) {
    client.send(
      JSON.stringify({
        type: 'GAME_ANALYZED',
        gameId,
        completed: k,
        total: N,
      })
    )
  }
})
```

---

#### Files to delete

**Change 9**:

- Delete `apps/backend/src/utils/circuit-breaker.ts`
- Delete `apps/backend/src/utils/health-alerting.ts`
- Delete `apps/backend/src/services/materialized-view-service.ts`
- Delete `apps/backend/src/services/analysis-calculator.ts`
- Delete `apps/backend/src/services/stats-calculator.ts`
- Delete `apps/backend/src/services/dna-service.ts`

**Change 10 — Remove all import references**:
Search the codebase for any remaining imports of the six deleted files and update them to point to `chess-intelligence.ts` or remove them entirely. Key sites to check:

- `apps/backend/src/routes/` — any route that imports from `stats-calculator.ts` or `dna-service.ts`
- `apps/backend/src/services/stats-aggregator.ts` — may import from `stats-calculator.ts`
- Any test files that import from the deleted utils

---

## Testing Strategy

### Validation Approach

The testing strategy follows a two-phase approach: first, surface counterexamples that demonstrate each bug on unfixed code, then verify the fix works correctly and preserves existing behavior.

### Exploratory Bug Condition Checking

**Goal**: Surface counterexamples that demonstrate each bug BEFORE implementing the fix. Confirm or refute the root cause analysis.

**Test Plan**: Write tests that inspect the Stockfish initialization sequence, signal handler behavior, worker event emission, import graph, and module load list. Run these tests on the UNFIXED code to observe failures.

**Test Cases**:

1. **Thread Count Test**: Capture the UCI commands sent during `initialize()` and assert `Threads value` equals `os.cpus().length - 1` — will fail on unfixed code (sends `Threads value 1`)
2. **ucinewgame Test**: Capture UCI commands sent before the first `position fen` of a second game in a batch and assert `ucinewgame` was sent — will fail on unfixed code
3. **Cleanup Hook Test**: Mock `stockfishEngine.terminate()`, trigger a simulated `SIGTERM`, and assert `terminate()` was called — will fail on unfixed code
4. **WebSocket Progress Test**: Run a 3-game batch with a mock WebSocket server and assert 3 `GAME_ANALYZED` events were emitted — will fail on unfixed code
5. **Import Graph Test**: Assert that `analysis-worker.ts` does not import from `analysis-calculator.ts`, `stats-calculator.ts`, or `dna-service.ts` — will fail on unfixed code
6. **Dead Module Test**: Assert that `circuit-breaker.ts`, `materialized-view-service.ts`, and `health-alerting.ts` do not exist on disk — will fail on unfixed code

**Expected Counterexamples**:

- UCI command log shows `Threads value 1` instead of the expected thread count
- No `ucinewgame` command appears between consecutive game analyses
- `terminate()` is never called when SIGTERM fires
- WebSocket receives only 1 event for a 3-game batch instead of 3

### Fix Checking

**Goal**: Verify that for all inputs where each bug condition holds, the fixed system produces the expected behavior.

**Pseudocode:**

```
FOR ALL batch WHERE isBugCondition_1(batch) DO
  result := analyzeWithFixedEngine(batch)
  ASSERT ucinewgameSentBeforeEachGame(result)
  ASSERT threadsConfigured = max(1, os.cpus().length - 1)
END FOR

FOR ALL exitEvent WHERE isBugCondition_2(exitEvent) DO
  result := simulateExit(exitEvent)
  ASSERT stockfishTerminateCalled(result)
  ASSERT noZombieProcesses(result)
END FOR

FOR ALL batch WHERE isBugCondition_3(batch) DO
  events := collectWebSocketEvents(batch)
  ASSERT length(events) = batch.size
  ASSERT events[k].completed = k + 1 FOR ALL k
END FOR
```

### Preservation Checking

**Goal**: Verify that for all inputs where the bug conditions do NOT hold, the fixed system produces the same result as the original.

**Pseudocode:**

```
FOR ALL fen WHERE NOT isBugCondition_1(fen) DO
  ASSERT evaluatePosition_original(fen) = evaluatePosition_fixed(fen)
END FOR

FOR ALL (deltaE, ctx) WHERE NOT isBugCondition_4(ctx) DO
  ASSERT classifyMove_original(deltaE, ctx) = classifyMove_fixed(deltaE, ctx)
END FOR
```

**Testing Approach**: Property-based testing is recommended for preservation checking because:

- It generates many FEN positions and `(deltaE, ctx)` pairs automatically
- It catches edge cases in EP-band thresholds that manual tests might miss
- It provides strong guarantees that evaluation and classification are unchanged

**Test Cases**:

1. **Evaluation Preservation**: Generate random valid FEN positions; assert fixed engine returns same score/depth/bestMove as original
2. **Classification Preservation**: Generate random `(deltaE, ctx)` pairs; assert fixed `classifyMove` returns same classification as original
3. **Accuracy Score Preservation**: Generate random move arrays with `deltaE` values; assert fixed `calculateAccuracyScore` returns same result
4. **Stats Calculation Preservation**: Generate random game arrays; assert fixed `calcAccuracy`, `calcMoveDistribution`, `calcComparisonMetrics` return same results

### Unit Tests

- Test `StockfishEngineService._initialize()` sends correct `Threads` value based on `os.cpus().length`
- Test `sendNewGame()` sends `ucinewgame` followed by `isready` and waits for `readyok`
- Test SIGTERM/SIGINT/uncaughtException handlers call `stockfishEngine.terminate()` before exit
- Test `processAnalyzeGame` calls `sendNewGame()` before the first position evaluation
- Test batch worker emits correct number of WebSocket events with correct `completed`/`total` fields
- Test that `chess-intelligence.ts` exports all functions previously exported by the three source files

### Property-Based Tests

- Generate random valid FEN strings; verify `evaluatePosition` returns structurally valid `PositionEvaluation` (score is number, depth >= 0, bestMove is valid UCI or undefined)
- Generate random `(deltaE: number, ctx: ClassifyContext)` pairs; verify `classifyMove` returns a valid `MoveClassification` enum value and satisfies EP-band invariants (e.g., deltaE >= 0.2 always returns BLUNDER unless BOOK/BRILLIANT/GREAT/MISS)
- Generate random arrays of `{ centipawnLoss: number | null }` moves; verify `calcAccuracy` returns null iff all centipawnLoss are null, otherwise returns value in [0, 100]
- Generate random batches of N games; verify exactly N `GAME_ANALYZED` WebSocket events are emitted with `completed` values 1..N in order

### Integration Tests

- Full analysis pipeline: submit a real PGN batch of 3 games, assert all 3 `GAME_ANALYZED` WebSocket events arrive, assert all 3 games reach `COMPLETED` status in DB, assert `MoveAnalysis` records exist for each game
- Engine reuse: submit 2 sequential games, capture UCI command log, assert only one `uci`/`uciok` handshake occurs and `ucinewgame` appears between the two games
- Graceful shutdown: start server, begin analysis, send SIGTERM, assert no `stockfish.exe` processes remain in the OS process list
