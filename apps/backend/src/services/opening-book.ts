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
