# Bugfix Requirements Document

## Introduction

The chess analysis backend has several architectural correctness and performance bugs that degrade reliability and throughput for a single-user tool. The core issues are: (1) a new `stockfish.exe` process is spawned for every game analysis job instead of reusing a persistent process via UCI, causing resource exhaustion and slow startup overhead; (2) three separate services (`analysis-calculator.ts`, `stats-calculator.ts`, `dna-service.ts`) duplicate concerns and add unnecessary indirection; (3) over-engineered infrastructure utilities (`circuit-breaker.ts`, `materialized-view-service.ts`, `health-alerting.ts`) add complexity with no benefit at single-user scale; (4) the analysis worker does not emit real-time WebSocket progress events per game, making the frontend progress bar non-reactive; and (5) there is no `process.exit` cleanup hook, leaving zombie `stockfish.exe` processes behind if the server crashes.

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN a batch of games is submitted for analysis THEN the system spawns a new `stockfish.exe` child process for each game, exhausting OS process handles and incurring repeated UCI handshake overhead

1.2 WHEN the Node.js server process exits unexpectedly (crash or SIGTERM) THEN the system leaves orphaned `stockfish.exe` processes running in the background with no cleanup

1.3 WHEN a game finishes analysis inside the Bull worker THEN the system does not emit a WebSocket event, so the frontend progress bar only updates when the entire batch completes

1.4 WHEN analysis logic is invoked THEN the system routes through three separate service files (`analysis-calculator.ts`, `stats-calculator.ts`, `dna-service.ts`) that each own overlapping chess intelligence concerns, increasing import surface and maintenance cost

1.5 WHEN the server runs THEN `circuit-breaker.ts`, `materialized-view-service.ts`, and `health-alerting.ts` are loaded and executed, adding code paths that provide no correctness or reliability benefit at single-user scale

1.6 WHEN Stockfish is initialized THEN the system sets `Threads value 1`, leaving all but one CPU core idle during analysis

### Expected Behavior (Correct)

2.1 WHEN a batch of games is submitted for analysis THEN the system SHALL reuse a single persistent `stockfish.exe` process (or a bounded pool) across all games, sending `ucinewgame` between games via the UCI protocol

2.2 WHEN the Node.js server process exits (graceful or crash via `SIGINT`, `SIGTERM`, or `uncaughtException`) THEN the system SHALL terminate all active Stockfish child processes before the Node.js process exits, leaving no zombie processes

2.3 WHEN a single game finishes analysis inside the Bull worker THEN the system SHALL emit a WebSocket event with the completed game's ID and current batch progress so the frontend progress bar updates in real time

2.4 WHEN analysis, stats, and DNA logic is invoked THEN the system SHALL resolve all three concerns through a single consolidated `chess-intelligence.ts` service, eliminating the three separate files

2.5 WHEN the server runs THEN `circuit-breaker.ts`, `materialized-view-service.ts`, and `health-alerting.ts` SHALL be deleted and all their import references removed

2.6 WHEN Stockfish is initialized THEN the system SHALL set `Threads` to `(os.cpus().length - 1)`, using at least 1 thread, to fully utilize available hardware

### Unchanged Behavior (Regression Prevention)

3.1 WHEN a valid FEN position is evaluated THEN the system SHALL CONTINUE TO return a centipawn score, depth, and best move via the UCI `go depth` command

3.2 WHEN a move's centipawn loss and context are provided THEN the system SHALL CONTINUE TO classify the move as BRILLIANT, GREAT, EXCELLENT, GOOD, INACCURACY, MISTAKE, BLUNDER, BOOK, or MISS using the existing EP-band logic

3.3 WHEN a game's moves are analyzed THEN the system SHALL CONTINUE TO calculate and persist an accuracy score for the game

3.4 WHEN a game analysis job completes THEN the system SHALL CONTINUE TO update player statistics and invalidate the user stats cache

3.5 WHEN a PGN contains book moves THEN the system SHALL CONTINUE TO skip engine evaluation for those moves and tag them as BOOK

3.6 WHEN the Stockfish binary is not found THEN the system SHALL CONTINUE TO throw a descriptive error identifying the missing binary path
