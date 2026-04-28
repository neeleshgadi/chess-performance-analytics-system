import {
  PrismaClient,
  GameResult,
  AnalysisStatus,
  PieceColor,
  MoveClassification,
} from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create sample users
  const user1 = await prisma.user.upsert({
    where: { username: 'magnus_carlsen' },
    update: {},
    create: {
      username: 'magnus_carlsen',
    },
  })

  const user2 = await prisma.user.upsert({
    where: { username: 'hikaru' },
    update: {},
    create: {
      username: 'hikaru',
    },
  })

  const user3 = await prisma.user.upsert({
    where: { username: 'test_player' },
    update: {},
    create: {
      username: 'test_player',
    },
  })

  console.log('✅ Created sample users')

  // Create sample games
  const game1 = await prisma.game.upsert({
    where: { chesscomId: 'sample_game_1' },
    update: {},
    create: {
      chesscomId: 'sample_game_1',
      userId: user1.id,
      white: 'magnus_carlsen',
      black: 'hikaru',
      whiteRating: 2830,
      blackRating: 2800,
      result: GameResult.WHITE_WIN,
      timeControl: 'blitz',
      date: new Date('2024-01-15T10:30:00Z'),
      pgn: `[Event "Live Chess"]
[Site "Chess.com"]
[Date "2024.01.15"]
[Round "-"]
[White "magnus_carlsen"]
[Black "hikaru"]
[Result "1-0"]
[WhiteElo "2830"]
[BlackElo "2800"]
[TimeControl "300"]
[EndTime "10:35:42 PST"]
[Termination "magnus_carlsen won by checkmate"]

1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7 11. c4 c6 12. cxb5 axb5 13. Nc3 Bb7 14. Bg5 b4 15. Nb1 h6 16. Bh4 c5 17. dxe5 Nxe5 18. Nxe5 dxe5 19. Bxf6 Bxf6 20. Nd2 Re8 21. Qf3 Be7 22. Rad1 Qc7 23. Ne4 Rad8 24. Rxd8 Rxd8 25. Nf6+ Bxf6 26. Qxf6 Rd1 27. Rxd1 Qc1+ 28. Rxc1 1-0`,
      status: AnalysisStatus.COMPLETED,
    },
  })

  const game2 = await prisma.game.upsert({
    where: { chesscomId: 'sample_game_2' },
    update: {},
    create: {
      chesscomId: 'sample_game_2',
      userId: user2.id,
      white: 'hikaru',
      black: 'test_player',
      whiteRating: 2800,
      blackRating: 1500,
      result: GameResult.WHITE_WIN,
      timeControl: 'rapid',
      date: new Date('2024-01-16T14:20:00Z'),
      pgn: `[Event "Live Chess"]
[Site "Chess.com"]
[Date "2024.01.16"]
[Round "-"]
[White "hikaru"]
[Black "test_player"]
[Result "1-0"]
[WhiteElo "2800"]
[BlackElo "1500"]
[TimeControl "600"]
[EndTime "14:35:12 PST"]
[Termination "hikaru won by resignation"]

1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 c6 7. Bd3 Nbd7 8. Qc2 h6 9. Bh4 O-O 10. Nf3 Re8 11. O-O Nf8 12. Rae1 Ng6 13. Bg3 Bd6 14. Ne5 Bxe5 15. dxe5 Nd7 16. f4 Nc5 17. Bc2 Ne4 18. Nxe4 dxe4 19. Qxe4 Qd5 20. Qxd5 cxd5 21. Rd1 Be6 22. Rxd5 Bxa2 23. Rfd1 Be6 24. R5d4 a5 25. Rd8 Rxd8 26. Rxd8+ Kh7 27. Ra8 1-0`,
      status: AnalysisStatus.PENDING,
    },
  })

  const game3 = await prisma.game.upsert({
    where: { chesscomId: 'sample_game_3' },
    update: {},
    create: {
      chesscomId: 'sample_game_3',
      userId: user3.id,
      white: 'test_player',
      black: 'random_opponent',
      whiteRating: 1500,
      blackRating: 1480,
      result: GameResult.DRAW,
      timeControl: 'classical',
      date: new Date('2024-01-17T09:15:00Z'),
      pgn: `[Event "Live Chess"]
[Site "Chess.com"]
[Date "2024.01.17"]
[Round "-"]
[White "test_player"]
[Black "random_opponent"]
[Result "1/2-1/2"]
[WhiteElo "1500"]
[BlackElo "1480"]
[TimeControl "1800"]
[EndTime "10:45:30 PST"]
[Termination "Game drawn by agreement"]

1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Be3 Qf6 6. c3 Nge7 7. Bc4 Ne5 8. Be2 Qg6 9. O-O d6 10. f4 Ng4 11. Bxg4 Bxg4 12. Qd3 O-O-O 13. Nd2 f5 14. exf5 Nxf5 15. Nxf5 Bxf5 16. Qf3 Rhe8 17. Rae1 Re7 18. Rxe7 Qxe7 19. Re1 Qf7 20. h3 Re8 21. Rxe8+ Qxe8 22. Qd5 Qe1+ 23. Kh2 Qe7 24. Qf3 Be6 25. Ne4 Bd4 26. Bxd4 1/2-1/2`,
      status: AnalysisStatus.FAILED,
    },
  })

  console.log('✅ Created sample games')

  // Create sample move analyses for game1
  const sampleMoves = [
    {
      gameId: game1.id,
      moveNumber: 1,
      color: PieceColor.WHITE,
      move: 'e4',
      fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1',
      evaluationBefore: 0.15,
      evaluationAfter: 0.2,
      centipawnLoss: 5,
      classification: MoveClassification.EXCELLENT,
      engineDepth: 15,
      analysisTime: 1000,
    },
    {
      gameId: game1.id,
      moveNumber: 1,
      color: PieceColor.BLACK,
      move: 'e5',
      fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2',
      evaluationBefore: -0.2,
      evaluationAfter: -0.15,
      centipawnLoss: 8,
      classification: MoveClassification.EXCELLENT,
      engineDepth: 15,
      analysisTime: 1000,
    },
    {
      gameId: game1.id,
      moveNumber: 2,
      color: PieceColor.WHITE,
      move: 'Nf3',
      fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
      evaluationBefore: 0.15,
      evaluationAfter: 0.25,
      centipawnLoss: 10,
      classification: MoveClassification.EXCELLENT,
      engineDepth: 15,
      analysisTime: 1000,
    },
    {
      gameId: game1.id,
      moveNumber: 10,
      color: PieceColor.BLACK,
      move: 'Nbd7',
      fen: 'r1bqk2r/pppn1ppp/3p1n2/8/1bPP4/2N2N2/PP2PPPP/R1BQKB1R w KQkq - 2 11',
      evaluationBefore: -0.45,
      evaluationAfter: -0.15,
      centipawnLoss: 120,
      classification: MoveClassification.MISTAKE,
      engineDepth: 15,
      analysisTime: 1000,
    },
    {
      gameId: game1.id,
      moveNumber: 15,
      color: PieceColor.WHITE,
      move: 'Nb1',
      fen: 'r2qk2r/1bp2ppp/p1np1n2/1p2p1B1/1bPP4/5N1P/PP2PPP1/RN1QKB1R b KQkq - 3 15',
      evaluationBefore: 0.85,
      evaluationAfter: 0.25,
      centipawnLoss: 350,
      classification: MoveClassification.BLUNDER,
      engineDepth: 15,
      analysisTime: 1000,
    },
  ]

  for (const moveData of sampleMoves) {
    await prisma.moveAnalysis.create({
      data: moveData,
    })
  }

  console.log('✅ Created sample move analyses')

  // Create sample player statistics
  await prisma.playerStatistics.upsert({
    where: {
      userId_timeControl: {
        userId: user1.id,
        timeControl: 'blitz',
      },
    },
    update: {},
    create: {
      userId: user1.id,
      timeControl: 'blitz',
      totalGames: 150,
      averageAccuracy: 92.5,
      averageCentipawnLoss: 45.2,
      blunderRate: 2.1,
      mistakeRate: 8.5,
      inaccuracyRate: 15.3,
      winRate: 78.5,
    },
  })

  await prisma.playerStatistics.upsert({
    where: {
      userId_timeControl: {
        userId: user1.id,
        timeControl: 'rapid',
      },
    },
    update: {},
    create: {
      userId: user1.id,
      timeControl: 'rapid',
      totalGames: 85,
      averageAccuracy: 94.8,
      averageCentipawnLoss: 38.7,
      blunderRate: 1.2,
      mistakeRate: 6.8,
      inaccuracyRate: 12.4,
      winRate: 82.3,
    },
  })

  await prisma.playerStatistics.upsert({
    where: {
      userId_timeControl: {
        userId: user2.id,
        timeControl: 'blitz',
      },
    },
    update: {},
    create: {
      userId: user2.id,
      timeControl: 'blitz',
      totalGames: 200,
      averageAccuracy: 91.2,
      averageCentipawnLoss: 48.5,
      blunderRate: 2.8,
      mistakeRate: 9.2,
      inaccuracyRate: 16.1,
      winRate: 75.5,
    },
  })

  await prisma.playerStatistics.upsert({
    where: {
      userId_timeControl: {
        userId: user3.id,
        timeControl: 'rapid',
      },
    },
    update: {},
    create: {
      userId: user3.id,
      timeControl: 'rapid',
      totalGames: 25,
      averageAccuracy: 78.3,
      averageCentipawnLoss: 125.8,
      blunderRate: 12.5,
      mistakeRate: 18.7,
      inaccuracyRate: 25.2,
      winRate: 48.0,
    },
  })

  console.log('✅ Created sample player statistics')

  console.log('🎉 Database seeding completed successfully!')
  console.log(`
📊 Seeded data summary:
- Users: 3 (magnus_carlsen, hikaru, test_player)
- Games: 3 (various time controls and results)
- Move Analyses: 5 (demonstrating different classifications)
- Player Statistics: 4 (across different users and time controls)
  `)
}

main()
  .catch(e => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
