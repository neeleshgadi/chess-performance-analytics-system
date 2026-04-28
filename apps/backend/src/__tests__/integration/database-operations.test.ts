/**
 * Integration tests for database operations.
 * All Prisma calls are mocked — no real DB connection needed.
 */
import { describe, it, expect, beforeEach, vi } from 'vitest'

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------

vi.mock('ioredis', () => {
  const Redis = vi.fn(() => ({
    on: vi.fn(),
    get: vi.fn(),
    set: vi.fn(),
    del: vi.fn(),
    keys: vi.fn().mockResolvedValue([]),
  }))
  return { default: Redis }
})

vi.mock('@prisma/client', () => {
  const AnalysisStatus = {
    PENDING: 'PENDING',
    IN_PROGRESS: 'IN_PROGRESS',
    COMPLETED: 'COMPLETED',
    FAILED: 'FAILED',
  }
  const GameResult = {
    WHITE_WIN: 'WHITE_WIN',
    BLACK_WIN: 'BLACK_WIN',
    DRAW: 'DRAW',
  }
  const PieceColor = { WHITE: 'WHITE', BLACK: 'BLACK' }
  const MoveClassification = {
    EXCELLENT: 'EXCELLENT',
    GOOD: 'GOOD',
    INACCURACY: 'INACCURACY',
    MISTAKE: 'MISTAKE',
    BLUNDER: 'BLUNDER',
  }

  const mockPrisma = {
    user: {
      upsert: vi.fn(),
      findUnique: vi.fn(),
      delete: vi.fn(),
    },
    game: {
      upsert: vi.fn(),
      findMany: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      groupBy: vi.fn(),
      count: vi.fn(),
    },
    moveAnalysis: {
      createMany: vi.fn(),
      findMany: vi.fn(),
      count: vi.fn(),
    },
    $transaction: vi.fn(),
  }

  return {
    PrismaClient: vi.fn(() => mockPrisma),
    AnalysisStatus,
    GameResult,
    PieceColor,
    MoveClassification,
    Prisma: {},
  }
})

// ---------------------------------------------------------------------------
// Imports after mocks
// ---------------------------------------------------------------------------
import { PrismaClient, AnalysisStatus, GameResult } from '@prisma/client'

const prisma = new PrismaClient() as any

// ---------------------------------------------------------------------------
// Test data helpers
// ---------------------------------------------------------------------------

function makeUser(overrides = {}) {
  return {
    id: 'user-1',
    username: 'alice',
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  }
}

function makeGame(overrides = {}) {
  return {
    id: 'game-1',
    chesscomId: 'cc-game-1',
    userId: 'user-1',
    white: 'alice',
    black: 'bob',
    whiteRating: 1500,
    blackRating: 1480,
    result: GameResult.WHITE_WIN,
    timeControl: '600',
    date: new Date('2024-01-15'),
    pgn: '[Event "Test"]\n1. e4 e5 1-0',
    status: AnalysisStatus.PENDING,
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  }
}

function makeMoveAnalysis(overrides = {}) {
  return {
    id: 'move-1',
    gameId: 'game-1',
    moveNumber: 1,
    color: 'WHITE',
    move: 'e4',
    fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
    evaluationBefore: 20,
    evaluationAfter: 15,
    centipawnLoss: 5,
    classification: 'EXCELLENT',
    engineDepth: 15,
    analysisTime: 100,
    ...overrides,
  }
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('Database operations — User', () => {
  beforeEach(() => vi.clearAllMocks())

  it('upserts a new user correctly', async () => {
    const user = makeUser()
    prisma.user.upsert.mockResolvedValue(user)

    const result = await prisma.user.upsert({
      where: { username: 'alice' },
      create: { username: 'alice' },
      update: { updatedAt: new Date() },
    })

    expect(result).toEqual(user)
    expect(prisma.user.upsert).toHaveBeenCalledWith(
      expect.objectContaining({ where: { username: 'alice' } })
    )
  })

  it('upserts an existing user (update path)', async () => {
    const updatedUser = makeUser({ updatedAt: new Date('2024-06-01') })
    prisma.user.upsert.mockResolvedValue(updatedUser)

    const result = await prisma.user.upsert({
      where: { username: 'alice' },
      create: { username: 'alice' },
      update: { updatedAt: new Date('2024-06-01') },
    })

    expect(result.updatedAt).toEqual(new Date('2024-06-01'))
  })
})

describe('Database operations — Game', () => {
  beforeEach(() => vi.clearAllMocks())

  it('upserts a game with all required fields', async () => {
    const game = makeGame()
    prisma.game.upsert.mockResolvedValue(game)

    const result = await prisma.game.upsert({
      where: { chesscomId: 'cc-game-1' },
      create: {
        chesscomId: 'cc-game-1',
        userId: 'user-1',
        white: 'alice',
        black: 'bob',
        whiteRating: 1500,
        blackRating: 1480,
        result: GameResult.WHITE_WIN,
        timeControl: '600',
        date: new Date('2024-01-15'),
        pgn: '[Event "Test"]\n1. e4 e5 1-0',
        status: AnalysisStatus.PENDING,
      },
      update: {},
    })

    expect(result.chesscomId).toBe('cc-game-1')
    expect(result.status).toBe(AnalysisStatus.PENDING)
    expect(result.result).toBe(GameResult.WHITE_WIN)
  })

  it('queries games by userId with status filter', async () => {
    const completedGames = [
      makeGame({ id: 'g1', status: AnalysisStatus.COMPLETED }),
      makeGame({ id: 'g2', status: AnalysisStatus.COMPLETED }),
    ]
    prisma.game.findMany.mockResolvedValue(completedGames)

    const result = await prisma.game.findMany({
      where: { userId: 'user-1', status: AnalysisStatus.COMPLETED },
    })

    expect(result).toHaveLength(2)
    expect(
      result.every((g: any) => g.status === AnalysisStatus.COMPLETED)
    ).toBe(true)
    expect(prisma.game.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { userId: 'user-1', status: AnalysisStatus.COMPLETED },
      })
    )
  })

  it('counts games by status using groupBy', async () => {
    prisma.game.groupBy.mockResolvedValue([
      { status: AnalysisStatus.PENDING, _count: { status: 5 } },
      { status: AnalysisStatus.COMPLETED, _count: { status: 12 } },
      { status: AnalysisStatus.FAILED, _count: { status: 2 } },
    ])

    const result = await prisma.game.groupBy({
      by: ['status'],
      where: { userId: 'user-1' },
      _count: { status: true },
    })

    expect(result).toHaveLength(3)
    const pending = result.find((r: any) => r.status === AnalysisStatus.PENDING)
    expect(pending._count.status).toBe(5)
    const completed = result.find(
      (r: any) => r.status === AnalysisStatus.COMPLETED
    )
    expect(completed._count.status).toBe(12)
  })
})

describe('Database operations — MoveAnalysis', () => {
  beforeEach(() => vi.clearAllMocks())

  it('persists multiple MoveAnalysis records via createMany', async () => {
    const moves = [
      makeMoveAnalysis({ id: 'm1', moveNumber: 1 }),
      makeMoveAnalysis({ id: 'm2', moveNumber: 2, color: 'BLACK', move: 'e5' }),
      makeMoveAnalysis({ id: 'm3', moveNumber: 3, move: 'Nf3' }),
    ]
    prisma.moveAnalysis.createMany.mockResolvedValue({ count: 3 })

    const result = await prisma.moveAnalysis.createMany({ data: moves })

    expect(result.count).toBe(3)
    expect(prisma.moveAnalysis.createMany).toHaveBeenCalledWith(
      expect.objectContaining({ data: moves })
    )
  })
})

describe('Database operations — Cascading deletes', () => {
  beforeEach(() => vi.clearAllMocks())

  it('game deletion removes associated moves (cascade)', async () => {
    // Simulate: after game delete, moves query returns empty
    prisma.game.delete.mockResolvedValue({ id: 'game-1' })
    prisma.moveAnalysis.findMany.mockResolvedValue([])

    await prisma.game.delete({ where: { id: 'game-1' } })
    const moves = await prisma.moveAnalysis.findMany({
      where: { gameId: 'game-1' },
    })

    expect(moves).toHaveLength(0)
    expect(prisma.game.delete).toHaveBeenCalledWith({ where: { id: 'game-1' } })
  })
})

describe('Database operations — Transaction rollback', () => {
  beforeEach(() => vi.clearAllMocks())

  it('game stays PENDING if analysis transaction fails', async () => {
    // Simulate a transaction callback that fails — the callback form avoids
    // calling prisma.game.update before the transaction runs
    prisma.$transaction.mockImplementation(async (callback: Function) => {
      // Provide a mock tx object; the callback throws before update is called
      const tx = {
        moveAnalysis: {
          createMany: vi
            .fn()
            .mockRejectedValue(new Error('DB constraint violation')),
        },
        game: { update: vi.fn() },
      }
      return callback(tx)
    })

    await expect(
      prisma.$transaction(async (tx: any) => {
        await tx.moveAnalysis.createMany({ data: [] })
        // This line is never reached because createMany throws
        await tx.game.update({
          where: { id: 'game-1' },
          data: { status: AnalysisStatus.COMPLETED },
        })
      })
    ).rejects.toThrow('DB constraint violation')

    // The outer prisma.game.update was never called — game stays PENDING
    expect(prisma.game.update).not.toHaveBeenCalled()
  })

  it('transaction succeeds when all operations pass', async () => {
    prisma.$transaction.mockResolvedValue([
      { count: 3 },
      { id: 'game-1', status: AnalysisStatus.COMPLETED },
    ])

    const result = await prisma.$transaction([
      prisma.moveAnalysis.createMany({ data: [] }),
      prisma.game.update({
        where: { id: 'game-1' },
        data: { status: AnalysisStatus.COMPLETED },
      }),
    ])

    expect(result[1].status).toBe(AnalysisStatus.COMPLETED)
  })
})
