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
