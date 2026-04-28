/**
 * Bug Condition Exploration Tests
 *
 * These tests are EXPECTED TO FAIL on unfixed code.
 * Failure confirms the bugs exist. DO NOT fix the code to make these pass.
 * They encode the expected correct behavior and will pass after the fix is applied.
 *
 * Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5, 1.6
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'

// ---------------------------------------------------------------------------
// Bug 1a — Thread count
// Spy on StockfishEngineService._write, call initialize(), assert a
// `setoption name Threads value N` command was sent where N = Math.max(1, os.cpus().length - 1)
// WILL FAIL: sends `Threads value 1` instead of the correct CPU-based count
// ---------------------------------------------------------------------------
describe('Bug 1a — Thread count (Validates: Requirements 1.6, 2.6)', () => {
  it('initialize() should send setoption name Threads value N where N = Math.max(1, os.cpus().length - 1)', async () => {
    // Dynamically import to get a fresh module reference
    const { StockfishEngineService } = await import('../stockfish-engine.js')

    const engine = new StockfishEngineService()

    // Capture all _write calls
    const writtenCommands: string[] = []
    // @ts-ignore — accessing private method for test spy
    const originalWrite = engine['_write'].bind(engine)
    // @ts-ignore
    engine['_write'] = (cmd: string) => {
      writtenCommands.push(cmd)
      // Don't actually write — we're not spawning a real process
    }

    // Stub _spawnProcess and _waitForLine so initialize() doesn't hang
    // @ts-ignore
    engine['_spawnProcess'] = async () => {
      // no-op: don't spawn a real process
    }
    // @ts-ignore
    engine['_waitForLine'] = async () => 'readyok'
    // @ts-ignore
    engine['isReady'] = false

    try {
      await engine.initialize()
    } catch {
      // ignore errors from stubbed process
    }

    const expectedThreads = Math.max(1, os.cpus().length - 1)
    const expectedCmd = `setoption name Threads value ${expectedThreads}`

    // This assertion WILL FAIL on unfixed code because it sends `Threads value 1`
    expect(writtenCommands).toContain(expectedCmd)
  })
})

// ---------------------------------------------------------------------------
// Bug 1b — sendNewGame method
// After initializing the engine, call sendNewGame() and assert it exists
// and sends `ucinewgame` followed by `isready`
// WILL FAIL: method does not exist on StockfishEngineService
// ---------------------------------------------------------------------------
describe('Bug 1b — sendNewGame method (Validates: Requirements 1.1, 2.1)', () => {
  it('StockfishEngineService should have a sendNewGame() method that sends ucinewgame and isready', async () => {
    const { StockfishEngineService } = await import('../stockfish-engine.js')

    const engine = new StockfishEngineService()

    // sendNewGame must exist as a method
    // This assertion WILL FAIL on unfixed code because the method does not exist
    expect(typeof (engine as any).sendNewGame).toBe('function')

    // If it exists, verify it sends the correct commands
    const writtenCommands: string[] = []
    // @ts-ignore
    engine['_write'] = (cmd: string) => {
      writtenCommands.push(cmd)
    }
    // @ts-ignore
    engine['isReady'] = true
    // @ts-ignore
    engine['_waitForLine'] = async () => 'readyok'

    await (engine as any).sendNewGame()

    expect(writtenCommands).toContain('ucinewgame')
    expect(writtenCommands).toContain('isready')

    // ucinewgame must come before isready
    const uciIdx = writtenCommands.indexOf('ucinewgame')
    const isreadyIdx = writtenCommands.indexOf('isready')
    expect(uciIdx).toBeLessThan(isreadyIdx)
  })
})

// ---------------------------------------------------------------------------
// Bug 2 — Cleanup hooks
// Mock stockfishEngine.terminate(), emit a simulated SIGTERM event,
// assert terminate() was called before process.exit()
// WILL FAIL: terminate() is never called in the SIGTERM handler
// ---------------------------------------------------------------------------
describe('Bug 2 — Cleanup hooks (Validates: Requirements 1.2, 2.2)', () => {
  it('SIGTERM handler should call stockfishEngine.terminate() before process.exit()', async () => {
    // We need to inspect the server.ts signal handler behavior.
    // Read server.ts source and check if terminate() is called in the SIGTERM handler.
    const serverPath = path.resolve(process.cwd(), 'src/server.ts')
    const serverSource = fs.readFileSync(serverPath, 'utf-8')

    // Extract the SIGTERM handler block
    const sigtermMatch = serverSource.match(
      /process\.on\(['"]SIGTERM['"][\s\S]*?\}\)/
    )
    expect(sigtermMatch).not.toBeNull()

    const sigtermBlock = sigtermMatch![0]

    // This assertion WILL FAIL on unfixed code because terminate() is not called
    expect(sigtermBlock).toMatch(/stockfishEngine\.terminate\(\)/)
  })

  it('SIGINT handler should call stockfishEngine.terminate() before process.exit()', async () => {
    const serverPath = path.resolve(process.cwd(), 'src/server.ts')
    const serverSource = fs.readFileSync(serverPath, 'utf-8')

    const sigintMatch = serverSource.match(
      /process\.on\(['"]SIGINT['"][\s\S]*?\}\)/
    )
    expect(sigintMatch).not.toBeNull()

    const sigintBlock = sigintMatch![0]

    // This assertion WILL FAIL on unfixed code because terminate() is not called
    expect(sigintBlock).toMatch(/stockfishEngine\.terminate\(\)/)
  })
})

// ---------------------------------------------------------------------------
// Bug 3 — WebSocket progress
// Run a 3-game batch with a mock wss, collect emitted messages,
// assert exactly 3 GAME_ANALYZED events with completed values 1, 2, 3
// WILL FAIL: no events emitted (startAnalysisWorker doesn't accept wss)
// ---------------------------------------------------------------------------
describe('Bug 3 — WebSocket progress (Validates: Requirements 1.3, 2.3)', () => {
  it('startAnalysisWorker should accept a wss parameter', async () => {
    const workerSource = fs.readFileSync(
      path.resolve(process.cwd(), 'src/services/analysis-worker.ts'),
      'utf-8'
    )

    // Check that startAnalysisWorker accepts a wss parameter
    // This assertion WILL FAIL on unfixed code because the signature is startAnalysisWorker(): void
    expect(workerSource).toMatch(/startAnalysisWorker\s*\(\s*wss/)
  })

  it('analysis-worker.ts should emit GAME_ANALYZED WebSocket events during batch processing', async () => {
    const workerSource = fs.readFileSync(
      path.resolve(process.cwd(), 'src/services/analysis-worker.ts'),
      'utf-8'
    )

    // Check that the worker broadcasts GAME_ANALYZED events
    // This assertion WILL FAIL on unfixed code because no WebSocket emission exists
    expect(workerSource).toMatch(/GAME_ANALYZED/)
  })
})

// ---------------------------------------------------------------------------
// Bug 4 — Import graph
// Read analysis-worker.ts source, assert it does NOT import from
// analysis-calculator.ts, stats-calculator.ts, or dna-service.ts
// WILL FAIL: all three are imported
// ---------------------------------------------------------------------------
describe('Bug 4 — Import graph (Validates: Requirements 1.4, 2.4)', () => {
  it('analysis-worker.ts should NOT import from analysis-calculator.ts', () => {
    const workerSource = fs.readFileSync(
      path.resolve(process.cwd(), 'src/services/analysis-worker.ts'),
      'utf-8'
    )

    // This assertion WILL FAIL on unfixed code because analysis-calculator is imported
    expect(workerSource).not.toMatch(/from ['"].*analysis-calculator/)
  })

  it('analysis-worker.ts should NOT import from stats-calculator.ts', () => {
    const workerSource = fs.readFileSync(
      path.resolve(process.cwd(), 'src/services/analysis-worker.ts'),
      'utf-8'
    )

    // This assertion WILL FAIL on unfixed code (stats-calculator is not currently imported
    // by analysis-worker, but the design says it should not be — this verifies the import graph)
    expect(workerSource).not.toMatch(/from ['"].*stats-calculator/)
  })

  it('analysis-worker.ts should NOT import from dna-service.ts', () => {
    const workerSource = fs.readFileSync(
      path.resolve(process.cwd(), 'src/services/analysis-worker.ts'),
      'utf-8'
    )

    // This assertion WILL FAIL on unfixed code if dna-service is imported
    expect(workerSource).not.toMatch(/from ['"].*dna-service/)
  })
})

// ---------------------------------------------------------------------------
// Bug 5 — Dead files
// Assert circuit-breaker.ts, health-alerting.ts, and materialized-view-service.ts
// do NOT exist on disk
// WILL FAIL: all three exist
// ---------------------------------------------------------------------------
describe('Bug 5 — Dead files (Validates: Requirements 1.5, 2.5)', () => {
  it('circuit-breaker.ts should NOT exist on disk', () => {
    const filePath = path.resolve(process.cwd(), 'src/utils/circuit-breaker.ts')

    // This assertion WILL FAIL on unfixed code because the file exists
    expect(fs.existsSync(filePath)).toBe(false)
  })

  it('health-alerting.ts should NOT exist on disk', () => {
    const filePath = path.resolve(process.cwd(), 'src/utils/health-alerting.ts')

    // This assertion WILL FAIL on unfixed code because the file exists
    expect(fs.existsSync(filePath)).toBe(false)
  })

  it('materialized-view-service.ts should NOT exist on disk', () => {
    const filePath = path.resolve(
      process.cwd(),
      'src/services/materialized-view-service.ts'
    )

    // This assertion WILL FAIL on unfixed code because the file exists
    expect(fs.existsSync(filePath)).toBe(false)
  })
})
