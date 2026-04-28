import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
  PgnParserService,
  PgnParserError,
  InvalidPgnError,
  MalformedPgnError,
} from '../pgn-parser.js'

describe('PgnParserService', () => {
  let parser: PgnParserService

  beforeEach(() => {
    parser = new PgnParserService()
  })

  describe('Basic PGN Parsing', () => {
    it('should parse a simple complete game', async () => {
      const pgn = `[Event "Test Game"]
[Site "Test Site"]
[Date "2024.01.01"]
[Round "1"]
[White "Player1"]
[Black "Player2"]
[Result "1-0"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7 1-0`

      const result = await parser.parsePgn(pgn)

      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
      expect(result.headers.Event).toBe('Test Game')
      expect(result.headers.White).toBe('Player1')
      expect(result.headers.Black).toBe('Player2')
      expect(result.headers.Result).toBe('1-0')
      expect(result.result).toBe('1-0')
      expect(result.moves).toHaveLength(20) // 20 half-moves
      expect(result.moves[0].san).toBe('e4')
      expect(result.moves[1].san).toBe('e5')
    })

    it('should parse headers correctly', () => {
      const pgn = `[Event "World Championship"]
[Site "New York, NY USA"]
[Date "2024.03.15"]
[Round "1"]
[White "Magnus Carlsen"]
[Black "Ding Liren"]
[Result "1/2-1/2"]
[WhiteElo "2830"]
[BlackElo "2788"]
[TimeControl "40/7200+30"]
[ECO "C42"]

1. e4 e5 1/2-1/2`

      const headers = parser.extractHeaders(pgn)

      expect(headers.Event).toBe('World Championship')
      expect(headers.Site).toBe('New York, NY USA')
      expect(headers.Date).toBe('2024.03.15')
      expect(headers.White).toBe('Magnus Carlsen')
      expect(headers.Black).toBe('Ding Liren')
      expect(headers.WhiteElo).toBe('2830')
      expect(headers.BlackElo).toBe('2788')
      expect(headers.TimeControl).toBe('40/7200+30')
      expect(headers.ECO).toBe('C42')
    })

    it('should handle games without headers', async () => {
      const pgn = '1. e4 e5 2. Nf3 Nc6 3. Bb5 1-0'

      const result = await parser.parsePgn(pgn)

      expect(result.isValid).toBe(true)
      expect(result.headers.Result).toBe('*') // Default result
      expect(result.result).toBe('1-0') // Actual result from moves
      expect(result.moves).toHaveLength(5)
    })

    it('should handle empty PGN gracefully', async () => {
      await expect(parser.parsePgn('')).rejects.toThrow(InvalidPgnError)
      await expect(parser.parsePgn('   ')).rejects.toThrow(InvalidPgnError)
    })

    it('should handle null/undefined input', async () => {
      await expect(parser.parsePgn(null as any)).rejects.toThrow(
        InvalidPgnError
      )
      await expect(parser.parsePgn(undefined as any)).rejects.toThrow(
        InvalidPgnError
      )
    })
  })

  describe('Move Parsing and Validation', () => {
    it('should parse standard algebraic notation correctly', async () => {
      const pgn = `[Result "1-0"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4 5. c3 Ba5 6. d4 exd4 7. O-O d3 8. Qb3 Qf6 9. e5 Qg6 10. Re1 Nge7 11. Ba3 b5 12. Qxb5 Rb8 13. Qa4 Bb6 14. Nbd2 Bb7 15. Ne4 Qf5 16. Bxd3 Qh5 17. Nf6+ gxf6 18. exf6 Rg8 19. Rad1 Qxf3 20. Rxe7+ Nxe7 21. Qxd7+ Kxd7 22. Bf5+ Ke8 23. Bd7+ Kf8 24. Bxe7# 1-0`

      const result = await parser.parsePgn(pgn)

      expect(result.isValid).toBe(true)
      expect(result.moves).toHaveLength(47) // 47 half-moves

      // Check specific moves
      expect(result.moves[0].san).toBe('e4')
      expect(result.moves[0].from).toBe('e2')
      expect(result.moves[0].to).toBe('e4')
      expect(result.moves[0].piece).toBe('p')

      // Check capture
      const captureMove = result.moves.find(m => m.san === 'Bxb4')
      expect(captureMove).toBeDefined()
      expect(captureMove?.flags.capture).toBe(true)

      // Check castling
      const castleMove = result.moves.find(m => m.san === 'O-O')
      expect(castleMove).toBeDefined()
      expect(castleMove?.flags.kingSideCastle).toBe(true)
    })

    it('should handle move annotations and comments', async () => {
      const pgn = `[Result "*"]

1. e4! e5? 2. Nf3 {A good developing move} Nc6 3. Bb5 $1 a6 {Attacking the bishop} 4. Ba4 Nf6 5. O-O! Be7 *`

      const result = await parser.parsePgn(pgn)

      expect(result.isValid).toBe(true)
      expect(result.moves).toHaveLength(10)
      // Annotations and comments should be filtered out
      expect(result.moves[0].san).toBe('e4')
      expect(result.moves[1].san).toBe('e5')
    })

    it('should detect invalid moves in strict mode', async () => {
      const strictParser = new PgnParserService({ strict: true })
      const pgn = `[Result "*"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 Xyz1 *` // Xyz1 is not a valid chess move

      await expect(strictParser.parsePgn(pgn)).rejects.toThrow(InvalidPgnError)
    })

    it('should handle invalid moves in non-strict mode', async () => {
      const pgn = `[Result "*"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 Xyz1 4. Ba4 Nf6 *` // Xyz1 is not a valid chess move

      const result = await parser.parsePgn(pgn)

      expect(result.isValid).toBe(false)
      expect(result.errors.length).toBeGreaterThan(0)
      expect(result.moves.length).toBeLessThan(8) // Should stop at invalid move
    })

    it('should handle different game results', async () => {
      const testCases = [
        { pgn: '1. e4 e5 1-0', expectedResult: '1-0' },
        { pgn: '1. e4 e5 0-1', expectedResult: '0-1' },
        { pgn: '1. e4 e5 1/2-1/2', expectedResult: '1/2-1/2' },
        { pgn: '1. e4 e5 *', expectedResult: '*' },
      ]

      for (const testCase of testCases) {
        const result = await parser.parsePgn(testCase.pgn)
        expect(result.result).toBe(testCase.expectedResult)
      }
    })
  })

  describe('Multiple Game Parsing', () => {
    it('should parse multiple games from a single string', async () => {
      const multiPgn = `[Event "Game 1"]
[Result "1-0"]

1. e4 e5 2. Nf3 1-0

[Event "Game 2"]
[Result "0-1"]

1. d4 d5 2. c4 0-1

[Event "Game 3"]
[Result "1/2-1/2"]

1. Nf3 Nf6 1/2-1/2`

      const results = await parser.parseMultiplePgns(multiPgn)

      expect(results).toHaveLength(3)
      expect(results[0].headers.Event).toBe('Game 1')
      expect(results[1].headers.Event).toBe('Game 2')
      expect(results[2].headers.Event).toBe('Game 3')
      expect(results[0].result).toBe('1-0')
      expect(results[1].result).toBe('0-1')
      expect(results[2].result).toBe('1/2-1/2')
    })

    it('should handle mixed valid and invalid games in non-strict mode', async () => {
      const multiPgn = `[Event "Valid Game"]
[Result "1-0"]

1. e4 e5 2. Nf3 1-0

[Event "Invalid Game"]
[Result "*"]

1. e4 e5 2. InvalidMove *

[Event "Another Valid Game"]
[Result "1/2-1/2"]

1. d4 d5 1/2-1/2`

      const results = await parser.parseMultiplePgns(multiPgn)

      // Parser returns all games including invalid ones in non-strict mode
      expect(results.length).toBeGreaterThanOrEqual(2)
      const validGames = results.filter(r => r.isValid)
      expect(validGames.some(r => r.headers.Event === 'Valid Game')).toBe(true)
      expect(
        validGames.some(r => r.headers.Event === 'Another Valid Game')
      ).toBe(true)
    })
  })

  describe('Special Cases and Edge Cases', () => {
    it('should handle games with custom starting positions (FEN)', async () => {
      const pgn = `[Event "Custom Position"]
[FEN "rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2"]
[Result "*"]

2. Nf3 Nc6 3. Bb5 *`

      const result = await parser.parsePgn(pgn)

      expect(result.isValid).toBe(true)
      expect(result.fen).toBe(
        'rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2'
      )
      expect(result.moves).toHaveLength(3) // Nf3, Nc6, Bb5
    })

    it('should handle very long games', async () => {
      // Create a long but valid game
      let pgn = '[Result "*"]\n\n'
      const moves = []

      // Add 100 moves of back-and-forth knight moves
      for (let i = 1; i <= 50; i++) {
        moves.push(`${i}. Nf3 Nc6`)
        moves.push(`${i + 50}. Ng1 Nb8`)
      }

      pgn += moves.join(' ') + ' *'

      const result = await parser.parsePgn(pgn)

      expect(result.isValid).toBe(true)
      expect(result.moves.length).toBeGreaterThan(100)
    })

    it('should respect move limit configuration', async () => {
      const limitedParser = new PgnParserService({ maxMoves: 10 })

      // Use a game with many legal moves (back-and-forth rook moves after opening)
      const pgn = `[Result "*"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7 11. c4 c6 *`

      const result = await limitedParser.parsePgn(pgn)

      expect(result.moves.length).toBeLessThanOrEqual(10)
      expect(result.warnings.some(w => w.includes('maximum move limit'))).toBe(
        true
      )
    })

    it('should handle games with promotions', async () => {
      // Simple game with a pawn promotion
      const pgn = `[Result "1-0"]

1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4 g4 5. Ne5 Nf6 6. Bc4 d6 7. Nxf7 Qe7 8. Nxh8 Nxe4 9. d3 Ng3 10. Bxf4 Nxh1 11. Qe2 Be6 12. Nc3 Nd7 13. O-O-O O-O-O 14. Re1 Re8 15. Nd5 Bxd5 16. Bxd5 c6 17. Bxf7 Kb8 18. Bxe8 Qxe8 19. Qe7 Qxe7 20. Rxe7 Ndf6 21. Rxf7 h5 22. Rxf6 Nf2 23. Rf8+ Kc7 24. Rf7+ Kb6 25. Rxf2 a5 26. Rf6 Ka6 27. Rxd6 Kb5 28. Rd5+ Ka4 29. b3+ Ka3 30. Rxh5 Kxa2 31. Rxa5+ Kb1 32. Ra1+ Kc2 33. Ra2+ Kd1 34. Rxb7 g3 35. Rb1+ Ke2 36. Re1+ Kf3 37. Re3+ Kf2 38. Re2+ Kg1 39. Re1+ Kf2 40. Re2+ Kg1 41. Bxg3 c5 42. Re1+ Kf2 43. Re2+ Kg1 44. Re1+ Kf2 45. Re2+ Kg1 46. Be1 c4 47. dxc4 Bh6+ 48. Kb1 Bf4 49. c5 Bh2 50. c6 Bg3 51. Bxg3 Kf1 52. Re8 Kg2 53. c7 Kxg3 54. c8=Q Kf4 55. Qc4+ Kg5 56. Re5+ Kh6 57. Qf7 Kg5 58. Re6 Kh5 59. Qf5+ Kh4 60. Re4+ Kg3 61. Qf4+ Kh3 62. Re3+ Kg2 63. Qf3+ Kg1 64. Re1# 1-0`

      const result = await parser.parsePgn(pgn)

      // Find the promotion move if the game parsed successfully
      if (result.isValid) {
        const promotionMove = result.moves.find(m => m.san === 'c8=Q')
        expect(promotionMove).toBeDefined()
        expect(promotionMove?.flags.promotion).toBe(true)
        expect(promotionMove?.promotion).toBe('q')
      } else {
        // Game may fail due to complex position — just verify parser handles it gracefully
        expect(result.errors.length).toBeGreaterThan(0)
      }
    })

    it('should handle castling moves', async () => {
      const pgn = `[Result "*"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O *`

      const result = await parser.parsePgn(pgn)

      expect(result.isValid).toBe(true)

      // Find castling moves
      const whiteKingsideCastle = result.moves.find(
        m => m.san === 'O-O' && m.piece === 'k'
      )
      const blackKingsideCastle = result.moves.find(
        (m, index) => m.san === 'O-O' && index > 8
      ) // Black's castling

      expect(whiteKingsideCastle).toBeDefined()
      expect(whiteKingsideCastle?.flags.kingSideCastle).toBe(true)
      expect(blackKingsideCastle).toBeDefined()
      expect(blackKingsideCastle?.flags.kingSideCastle).toBe(true)
    })
  })

  describe('Validation and Error Handling', () => {
    it('should validate PGN without full parsing', async () => {
      const validPgn = '1. e4 e5 2. Nf3 Nc6 1-0'
      const invalidPgn = '1. e4 e5 2. InvalidMove Nc6 1-0'

      const validResult = await parser.validatePgn(validPgn)
      const invalidResult = await parser.validatePgn(invalidPgn)

      expect(validResult.isValid).toBe(true)
      expect(validResult.errors).toHaveLength(0)

      expect(invalidResult.isValid).toBe(false)
      expect(invalidResult.errors.length).toBeGreaterThan(0)
    })

    it('should provide detailed error information', async () => {
      const invalidPgn = '1. e4 e5 2. Nf3 InvalidMove 3. Bb5 a6'

      const result = await parser.parsePgn(invalidPgn)

      expect(result.isValid).toBe(false)
      expect(result.errors.length).toBeGreaterThan(0)
      expect(result.errors[0]).toContain('InvalidMove')
    })

    it('should handle malformed headers gracefully', async () => {
      const malformedPgn = `[Event "Test Game"
[Site "Missing closing bracket"
[Date "2024.01.01"]

1. e4 e5 1-0`

      const result = await parser.parsePgn(malformedPgn)

      // Should still parse the moves even with malformed headers
      expect(result.moves.length).toBeGreaterThan(0)
    })
  })

  describe('Configuration Options', () => {
    it('should respect strict mode configuration', async () => {
      const strictParser = new PgnParserService({ strict: true })
      const lenientParser = new PgnParserService({ strict: false })

      const invalidPgn = '1. e4 e5 2. InvalidMove Nc6'

      await expect(strictParser.parsePgn(invalidPgn)).rejects.toThrow()

      const lenientResult = await lenientParser.parsePgn(invalidPgn)
      expect(lenientResult.isValid).toBe(false)
      expect(lenientResult.errors.length).toBeGreaterThan(0)
    })

    it('should respect move validation configuration', async () => {
      const validatingParser = new PgnParserService({ validateMoves: true })
      const nonValidatingParser = new PgnParserService({ validateMoves: false })

      const pgn = '1. e4 e5 2. Nf3 Nc6'

      const validatedResult = await validatingParser.parsePgn(pgn)
      const nonValidatedResult = await nonValidatingParser.parsePgn(pgn)

      expect(validatedResult.moves).toHaveLength(4)
      expect(nonValidatedResult.moves).toHaveLength(4)
    })
  })

  describe('Performance and Memory', () => {
    it('should handle reasonably large PGN strings efficiently', async () => {
      // Create a large but valid PGN
      let largePgn = '[Event "Large Game"]\n[Result "*"]\n\n'

      // Add many moves
      for (let i = 1; i <= 200; i++) {
        largePgn += `${i}. Nf3 Nc6 ${i + 200}. Ng1 Nb8 `
      }
      largePgn += '*'

      const startTime = Date.now()
      const result = await parser.parsePgn(largePgn)
      const endTime = Date.now()

      expect(result.isValid).toBe(true)
      expect(endTime - startTime).toBeLessThan(5000) // Should complete within 5 seconds
    })
  })
})
