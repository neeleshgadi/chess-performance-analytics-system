const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  const games = await prisma.game.findMany({
    where: { 
      player: { username: 'magnuscarlsen' } 
    },
    select: { id: true, status: true }
  });
  
  const stats = games.reduce((acc, g) => {
    acc[g.status] = (acc[g.status] || 0) + 1;
    return acc;
  }, {});
  
  console.log("Magnus Carlsen Stats:", stats);
  process.exit(0);
}

check();
