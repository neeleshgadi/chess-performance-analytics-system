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
