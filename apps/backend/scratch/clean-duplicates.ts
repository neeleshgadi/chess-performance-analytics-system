import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function cleanDuplicates() {
  console.log('Finding games with duplicated moves...');
  
  // Find all games with more moves than expected, or just group by to find duplicates
  const duplicates = await prisma.moveAnalysis.groupBy({
    by: ['gameId', 'moveNumber', 'color'],
    _count: { id: true },
    having: { id: { _count: { gt: 1 } } }
  });
  
  if (duplicates.length === 0) {
    console.log('No duplicates found.');
    return;
  }
  
  console.log(`Found ${duplicates.length} duplicated sequence(s). Cleaning...`);
  
  let deletedCount = 0;
  
  for (const dup of duplicates) {
    // Get all records for this exact combination, ordered by creation (assuming id is ksuid/cuid and roughly chronological, or we can just keep the first)
    const records = await prisma.moveAnalysis.findMany({
      where: { 
        gameId: dup.gameId, 
        moveNumber: dup.moveNumber, 
        color: dup.color 
      },
      orderBy: { id: 'asc' }
    });
    
    // Keep the first one, delete the rest
    const toDelete = records.slice(1).map(r => r.id);
    
    if (toDelete.length > 0) {
      const res = await prisma.moveAnalysis.deleteMany({
        where: { id: { in: toDelete } }
      });
      deletedCount += res.count;
    }
  }
  
  console.log(`Cleaned up ${deletedCount} duplicate move records.`);
}

cleanDuplicates()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
