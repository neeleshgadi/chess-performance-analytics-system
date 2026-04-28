/**
 * Property-Based Tests for PGN Parsing Accuracy
 *
 * Task 7.1: Write property test for PGN parsing accuracy
 *   7.1.1 Generate valid PGN strings with property testing
 *   7.1.2 Verify parsed moves represent legal chess games
 *   7.1.3 Test metadata extraction completeness
 *   7.1.4 Validate round-trip parsing consistency
 *
 * Correctness Property 1 (design.md):
 *   For any valid PGN string, the parser must extract all moves and metadata
 *   without loss of information, and the extracted moves must represent a
 *   legal chess game.
 *
 * Validates: Requirements 2.1, 2.2, 2.3
 */

import { describe, it, expect, beforeEach } from 'vitest'
import * as fc from 'fast-check'
import { Chess } from 'chess.js'
import { PgnParserService } from '../pgn-parser.js'

// ---------------------------------------------------------------------------
// Arbitraries: generators for valid PGN inputs
// ---------------------------------------------------------------------------

/**
 * Plays a random legal game of `numMoves` half-moves from the starting
 * position and returns the SAN move list.
 *
 * We use a seeded Chess instance driven by fast-check's integer arbitrary so
 * the generator is deterministic and shrinkable.
 */
function buildGameMoves(seeds: number[]): string[] {
  const chess = new Chess()
  const sans: string[] = []

  for (const seed of seeds) {
    const legal = chess.moves()
    if (legal.length === 0) break
    const move = legal[Math.abs(seed) % legal.length]
    chess.move(move)
    sans.push(move)
    if (chess.isGameOver()) break
  }

  return sans
}

/** Arbitrary that produces a list of move-selection seeds (1–50 half-moves). */
const moveSeedsArb = fc.array(fc.integer({ min: 0, max: 999 }), {
  minLength: 2,
  maxLength: 50,
})

/** Arbitrary for a valid PGN result token. */
const resultArb = fc.constantFrom('1-0', '0-1', '1/2-1/2', '*')

/** Arbitrary for a valid PGN date string (YYYY.MM.DD). */
const pgnDateArb = fc
  .record({
    year: fc.integer({ min: 1990, max: 2030 }),
    month: fc.integer({ min: 1, max: 12 }),
    day: fc.integer({ min: 1, max: 28 }),
  })
  .map(
    ({ year, month, day }) =>
      `${year}.${String(month).padStart(2, '0')}.${String(day).padStart(2, '0')}`
  )

/** Arbitrary for a non-empty printable ASCII string (safe for PGN header values). */
const safeStringArb = fc
  .string({ minLength: 1, maxLength: 30 })
  .map(s => s.replace(/["[\]\\]/g, '_'))
  .filter(s => s.trim().length > 0)

/** Arbitrary for a valid ELO rating (100–3000). */
const eloArb = fc.integer({ min: 100, max: 3000 }).map(n => String(n))

/**
 * Builds a complete PGN string from seeds + optional header overrides.
 * The result token in the header always matches the one appended to moves.
 */
function buildPgn(
  seeds: number[],
  result: string,
  headers: Record<string, string> = {}
): string {
  const moves = buildGameMoves(seeds)
  const moveText = moves
    .map((san, i) => (i % 2 === 0 ? `${Math.floor(i / 2) + 1}. ${san}` : san))
    .join(' ')

  const allHeaders: Record<string, string> = {
    Event: 'Property Test Game',
    Site: 'Test',
    Date: '2024.01.01',
    Round: '1',
    White: 'PlayerA',
    Black: 'PlayerB',
    Result: result,
    ...headers,
  }

  const headerBlock = Object.entries(allHeaders)
    .map(([k, v]) => `[${k} "${v}"]`)
    .join('\n')

  return `${headerBlock}\n\n${moveText} ${result}`
}

// ---------------------------------------------------------------------------
// Test suite
// ---------------------------------------------------------------------------

describe('PGN Parser – Property-Based Tests (Task 7.1)', () => {
  let parser: PgnParserService

  beforeEach(() => {
    parser = new PgnParserService({ strict: false, validateMoves: true })
  })

  // -------------------------------------------------------------------------
  // 7.1.1  Generate valid PGN strings with property testing
  // -------------------------------------------------------------------------
  describe('7.1.1 Generate valid PGN strings', () => {
    it('property: parser accepts any PGN built from legal moves without throwing', async () => {
      await fc.assert(
        fc.asyncProperty(moveSeedsArb, resultArb, async (seeds, result) => {
          const pgn = buildPgn(seeds, result)
          // Must not throw – the parser should always return a result object
          const parsed = await parser.parsePgn(pgn)
          expect(parsed).toBeDefined()
          expect(typeof parsed.isValid).toBe('boolean')
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: PGN with at least 2 half-moves always yields a non-empty move list', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.array(fc.integer({ min: 0, max: 999 }), {
            minLength: 4,
            maxLength: 40,
          }),
          resultArb,
          async (seeds, result) => {
            const moves = buildGameMoves(seeds)
            if (moves.length < 2) return // skip degenerate case
            const pgn = buildPgn(seeds, result)
            const parsed = await parser.parsePgn(pgn)
            expect(parsed.moves.length).toBeGreaterThan(0)
          }
        ),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: move count in parsed output equals number of legal moves played', async () => {
      await fc.assert(
        fc.asyncProperty(moveSeedsArb, resultArb, async (seeds, result) => {
          const moves = buildGameMoves(seeds)
          if (moves.length === 0) return
          const pgn = buildPgn(seeds, result)
          const parsed = await parser.parsePgn(pgn)
          // Parsed move count must equal the number of moves we generated
          expect(parsed.moves.length).toBe(moves.length)
        }),
        { numRuns: 50, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.1.2  Verify parsed moves represent legal chess games
  // -------------------------------------------------------------------------
  describe('7.1.2 Verify parsed moves represent legal chess games', () => {
    it('property: every parsed move has required fields (san, from, to, piece, flags)', async () => {
      await fc.assert(
        fc.asyncProperty(moveSeedsArb, resultArb, async (seeds, result) => {
          const moves = buildGameMoves(seeds)
          if (moves.length === 0) return
          const pgn = buildPgn(seeds, result)
          const parsed = await parser.parsePgn(pgn)

          for (const move of parsed.moves) {
            expect(typeof move.san).toBe('string')
            expect(move.san.length).toBeGreaterThan(0)
            expect(typeof move.from).toBe('string')
            expect(move.from).toMatch(/^[a-h][1-8]$/)
            expect(typeof move.to).toBe('string')
            expect(move.to).toMatch(/^[a-h][1-8]$/)
            expect(typeof move.piece).toBe('string')
            expect(['p', 'n', 'b', 'r', 'q', 'k']).toContain(move.piece)
            expect(move.flags).toBeDefined()
          }
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: replaying parsed SANs on a fresh Chess instance never throws', async () => {
      await fc.assert(
        fc.asyncProperty(moveSeedsArb, resultArb, async (seeds, result) => {
          const moves = buildGameMoves(seeds)
          if (moves.length === 0) return
          const pgn = buildPgn(seeds, result)
          const parsed = await parser.parsePgn(pgn)

          // Replay every parsed SAN on a fresh board – all must be legal
          const chess = new Chess()
          for (const move of parsed.moves) {
            const applied = chess.move(move.san)
            expect(applied).not.toBeNull()
          }
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: from/to squares in parsed moves match chess.js move application', async () => {
      await fc.assert(
        fc.asyncProperty(moveSeedsArb, resultArb, async (seeds, result) => {
          const moves = buildGameMoves(seeds)
          if (moves.length === 0) return
          const pgn = buildPgn(seeds, result)
          const parsed = await parser.parsePgn(pgn)

          const chess = new Chess()
          for (const move of parsed.moves) {
            const applied = chess.move(move.san)
            if (!applied) break
            expect(move.from).toBe(applied.from)
            expect(move.to).toBe(applied.to)
          }
        }),
        { numRuns: 30, seed: 42 }
      )
    })

    it('property: capture flag is set iff the move captures a piece', async () => {
      await fc.assert(
        fc.asyncProperty(moveSeedsArb, resultArb, async (seeds, result) => {
          const moves = buildGameMoves(seeds)
          if (moves.length === 0) return
          const pgn = buildPgn(seeds, result)
          const parsed = await parser.parsePgn(pgn)

          const chess = new Chess()
          for (const move of parsed.moves) {
            const applied = chess.move(move.san)
            if (!applied) break
            const isCapture =
              applied.flags.includes('c') || applied.flags.includes('e') // 'e' = en passant
            expect(move.flags.capture).toBe(isCapture)
          }
        }),
        { numRuns: 30, seed: 42 }
      )
    })

    it('property: promotion flag and piece are set iff the move is a pawn promotion', async () => {
      await fc.assert(
        fc.asyncProperty(moveSeedsArb, resultArb, async (seeds, result) => {
          const moves = buildGameMoves(seeds)
          if (moves.length === 0) return
          const pgn = buildPgn(seeds, result)
          const parsed = await parser.parsePgn(pgn)

          const chess = new Chess()
          for (const move of parsed.moves) {
            const applied = chess.move(move.san)
            if (!applied) break
            const isPromotion = applied.flags.includes('p')
            expect(move.flags.promotion).toBe(isPromotion)
            if (isPromotion) {
              expect(move.promotion).toBeDefined()
              expect(['q', 'r', 'b', 'n']).toContain(move.promotion)
            }
          }
        }),
        { numRuns: 30, seed: 42 }
      )
    })

    it('property: valid PGN always produces isValid=true with no errors', async () => {
      await fc.assert(
        fc.asyncProperty(moveSeedsArb, resultArb, async (seeds, result) => {
          const moves = buildGameMoves(seeds)
          if (moves.length === 0) return
          const pgn = buildPgn(seeds, result)
          const parsed = await parser.parsePgn(pgn)
          expect(parsed.isValid).toBe(true)
          expect(parsed.errors).toHaveLength(0)
        }),
        { numRuns: 50, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.1.3  Test metadata extraction completeness
  // -------------------------------------------------------------------------
  describe('7.1.3 Test metadata extraction completeness', () => {
    it('property: all header keys present in PGN are extracted by the parser', async () => {
      await fc.assert(
        fc.asyncProperty(
          moveSeedsArb,
          resultArb,
          safeStringArb,
          safeStringArb,
          safeStringArb,
          pgnDateArb,
          async (seeds, result, event, white, black, date) => {
            const pgn = buildPgn(seeds, result, {
              Event: event,
              White: white,
              Black: black,
              Date: date,
            })
            const parsed = await parser.parsePgn(pgn)

            expect(parsed.headers.Event).toBe(event)
            expect(parsed.headers.White).toBe(white)
            expect(parsed.headers.Black).toBe(black)
            expect(parsed.headers.Date).toBe(date)
            expect(parsed.headers.Result).toBe(result)
          }
        ),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: ELO ratings present in headers are preserved exactly', async () => {
      await fc.assert(
        fc.asyncProperty(
          moveSeedsArb,
          resultArb,
          eloArb,
          eloArb,
          async (seeds, result, whiteElo, blackElo) => {
            const pgn = buildPgn(seeds, result, {
              WhiteElo: whiteElo,
              BlackElo: blackElo,
            })
            const parsed = await parser.parsePgn(pgn)

            expect(parsed.headers.WhiteElo).toBe(whiteElo)
            expect(parsed.headers.BlackElo).toBe(blackElo)
          }
        ),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: result field in parsed output matches the result token in the PGN', async () => {
      await fc.assert(
        fc.asyncProperty(moveSeedsArb, resultArb, async (seeds, result) => {
          const moves = buildGameMoves(seeds)
          if (moves.length === 0) return
          const pgn = buildPgn(seeds, result)
          const parsed = await parser.parsePgn(pgn)
          // The result extracted from the move text must match what we put in
          expect(parsed.result).toBe(result)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: additional custom headers are preserved without modification', async () => {
      await fc.assert(
        fc.asyncProperty(
          moveSeedsArb,
          resultArb,
          safeStringArb,
          async (seeds, result, customValue) => {
            const pgn = buildPgn(seeds, result, {
              ECO: 'B20',
              Opening: customValue,
            })
            const parsed = await parser.parsePgn(pgn)
            expect(parsed.headers.ECO).toBe('B20')
            expect(parsed.headers.Opening).toBe(customValue)
          }
        ),
        { numRuns: 30, seed: 42 }
      )
    })
  })

  // -------------------------------------------------------------------------
  // 7.1.4  Validate round-trip parsing consistency
  // -------------------------------------------------------------------------
  describe('7.1.4 Validate round-trip parsing consistency', () => {
    it('property: parsing the same PGN twice yields identical move lists', async () => {
      await fc.assert(
        fc.asyncProperty(moveSeedsArb, resultArb, async (seeds, result) => {
          const moves = buildGameMoves(seeds)
          if (moves.length === 0) return
          const pgn = buildPgn(seeds, result)

          const first = await parser.parsePgn(pgn)
          const second = await parser.parsePgn(pgn)

          expect(first.moves.map(m => m.san)).toEqual(
            second.moves.map(m => m.san)
          )
          expect(first.moves.length).toBe(second.moves.length)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: parsing the same PGN twice yields identical headers', async () => {
      await fc.assert(
        fc.asyncProperty(
          moveSeedsArb,
          resultArb,
          safeStringArb,
          async (seeds, result, event) => {
            const pgn = buildPgn(seeds, result, { Event: event })

            const first = await parser.parsePgn(pgn)
            const second = await parser.parsePgn(pgn)

            expect(first.headers).toEqual(second.headers)
            expect(first.result).toBe(second.result)
            expect(first.isValid).toBe(second.isValid)
          }
        ),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: move SAN list reconstructed from parsed moves replays identically', async () => {
      await fc.assert(
        fc.asyncProperty(moveSeedsArb, resultArb, async (seeds, result) => {
          const originalMoves = buildGameMoves(seeds)
          if (originalMoves.length === 0) return
          const pgn = buildPgn(seeds, result)
          const parsed = await parser.parsePgn(pgn)

          // The SAN list from the parser must equal the original move list
          expect(parsed.moves.map(m => m.san)).toEqual(originalMoves)
        }),
        { numRuns: 50, seed: 42 }
      )
    })

    it('property: adding comments/annotations does not change the extracted move list', async () => {
      await fc.assert(
        fc.asyncProperty(moveSeedsArb, resultArb, async (seeds, result) => {
          const moves = buildGameMoves(seeds)
          if (moves.length < 2) return

          const plain = buildPgn(seeds, result)
          const parsedPlain = await parser.parsePgn(plain)

          // Inject a comment after the first move
          const annotated = plain.replace(
            parsedPlain.moves[0].san,
            `${parsedPlain.moves[0].san} {A comment}`
          )
          const parsedAnnotated = await parser.parsePgn(annotated)

          expect(parsedAnnotated.moves.map(m => m.san)).toEqual(
            parsedPlain.moves.map(m => m.san)
          )
        }),
        { numRuns: 30, seed: 42 }
      )
    })

    it('property: move count is stable across multiple parses of the same input', async () => {
      await fc.assert(
        fc.asyncProperty(moveSeedsArb, resultArb, async (seeds, result) => {
          const moves = buildGameMoves(seeds)
          if (moves.length === 0) return
          const pgn = buildPgn(seeds, result)

          const counts = await Promise.all(
            [0, 1, 2].map(async () => {
              const p = await parser.parsePgn(pgn)
              return p.moves.length
            })
          )

          expect(new Set(counts).size).toBe(1) // all counts identical
        }),
        { numRuns: 30, seed: 42 }
      )
    })
  })
})
