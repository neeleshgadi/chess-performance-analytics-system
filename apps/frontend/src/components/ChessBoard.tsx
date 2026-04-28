import { Chessboard } from 'react-chessboard'

interface ChessBoardProps {
  fen: string
  lastMove?: string                                        // UCI: "e2e4"
  orientation?: 'white' | 'black'
  boardWidth?: number
  onMove?: (sourceSquare: string, targetSquare: string, piece: string) => boolean
  onSquareClick?: (square: string) => void
  onPieceDragBegin?: (piece: string, sourceSquare: string) => void
  onPieceDragEnd?: (piece: string, sourceSquare: string) => void
  isDraggable?: boolean
  customSquareStyles?: Record<string, React.CSSProperties>
  customArrows?: [string, string, string?][]
}

const LAST_MOVE_LIGHT = 'rgba(155, 199, 0, 0.41)'
const LAST_MOVE_DARK  = 'rgba(155, 199, 0, 0.41)'

export function ChessBoard({
  fen,
  lastMove,
  orientation = 'white',
  boardWidth = 480,
  onMove,
  onSquareClick,
  onPieceDragBegin,
  onPieceDragEnd,
  isDraggable = false,
  customSquareStyles = {},
  customArrows = [],
}: ChessBoardProps) {
  const finalStyles: Record<string, React.CSSProperties> = { ...customSquareStyles }

  if (lastMove && /^[a-h][1-8][a-h][1-8]/.test(lastMove)) {
    const from = lastMove.slice(0, 2)
    const to   = lastMove.slice(2, 4)
    // Don't overwrite option-square highlights (selection takes priority)
    if (!finalStyles[from]) finalStyles[from] = { backgroundColor: LAST_MOVE_LIGHT }
    if (!finalStyles[to])   finalStyles[to]   = { backgroundColor: LAST_MOVE_DARK }
  }

  return (
    <Chessboard
      position={fen}
      boardOrientation={orientation}
      boardWidth={boardWidth}
      arePiecesDraggable={isDraggable}
      customArrows={customArrows as any}
      customSquareStyles={finalStyles}
      onPieceDragBegin={onPieceDragBegin}
      onPieceDragEnd={onPieceDragEnd}
      onPieceDrop={(source, target, piece) => {
        if (onMove) return onMove(source, target, piece)
        return false
      }}
      onSquareClick={onSquareClick}
      customBoardStyle={{
        borderRadius: '4px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.35)',
      }}
      customDarkSquareStyle={{ backgroundColor: '#b58863' }}
      customLightSquareStyle={{ backgroundColor: '#f0d9b5' }}
    />
  )
}
