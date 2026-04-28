const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const games = await prisma.game.findMany({
    take: 5,
    orderBy: { date: 'desc' }
  });

  games.forEach(game => {
    console.log(`\n--- Game ID: ${game.id} ---`);
    console.log('PGN Snippet:');
    console.log(game.pgn.substring(0, 500));
    
    // Simple regex check
    const opening = game.pgn.match(/\[Opening \"(.*?)\"\]/);
    const eco = game.pgn.match(/\[ECO \"(.*?)\"\]/);
    console.log('Regex Match - Opening:', opening ? opening[1] : 'NOT FOUND');
    console.log('Regex Match - ECO:', eco ? eco[1] : 'NOT FOUND');
  });
}

main().catch(console.error).finally(() => prisma.$disconnect());
