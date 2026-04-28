#!/usr/bin/env tsx

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

interface IndexUsage {
  schemaname: string
  tablename: string
  indexname: string
  idx_scan: number
  idx_tup_read: number
  idx_tup_fetch: number
}

interface TableStats {
  schemaname: string
  tablename: string
  seq_scan: number
  seq_tup_read: number
  idx_scan: number
  idx_tup_fetch: number
  n_tup_ins: number
  n_tup_upd: number
  n_tup_del: number
}

async function analyzeIndexUsage() {
  console.log('📊 Analyzing Index Usage')
  console.log('========================')

  try {
    const indexStats = await prisma.$queryRaw<IndexUsage[]>`
      SELECT 
        schemaname,
        tablename,
        indexname,
        idx_scan,
        idx_tup_read,
        idx_tup_fetch
      FROM pg_stat_user_indexes 
      WHERE schemaname = 'public'
      ORDER BY idx_scan DESC;
    `

    console.log('\n🔍 Index Usage Statistics:')
    console.table(
      indexStats.map(stat => ({
        Table: stat.tablename,
        Index: stat.indexname,
        Scans: stat.idx_scan,
        'Tuples Read': stat.idx_tup_read,
        'Tuples Fetched': stat.idx_tup_fetch,
        'Usage Score': stat.idx_scan > 0 ? 'Active' : 'Unused',
      }))
    )

    // Find unused indexes
    const unusedIndexes = indexStats.filter(stat => stat.idx_scan === 0)
    if (unusedIndexes.length > 0) {
      console.log('\n⚠️  Potentially Unused Indexes:')
      unusedIndexes.forEach(index => {
        console.log(`  - ${index.tablename}.${index.indexname}`)
      })
    }
  } catch (error) {
    console.error('❌ Error analyzing index usage:', error)
  }
}

async function analyzeTableStats() {
  console.log('\n📈 Analyzing Table Statistics')
  console.log('=============================')

  try {
    const tableStats = await prisma.$queryRaw<TableStats[]>`
      SELECT 
        schemaname,
        tablename,
        seq_scan,
        seq_tup_read,
        idx_scan,
        idx_tup_fetch,
        n_tup_ins,
        n_tup_upd,
        n_tup_del
      FROM pg_stat_user_tables 
      WHERE schemaname = 'public'
      ORDER BY seq_scan DESC;
    `

    console.log('\n📋 Table Access Patterns:')
    console.table(
      tableStats.map(stat => ({
        Table: stat.tablename,
        'Sequential Scans': stat.seq_scan,
        'Seq Tuples Read': stat.seq_tup_read,
        'Index Scans': stat.idx_scan,
        'Index Tuples': stat.idx_tup_fetch,
        Inserts: stat.n_tup_ins,
        Updates: stat.n_tup_upd,
        Deletes: stat.n_tup_del,
        'Scan Ratio':
          stat.seq_scan > 0 && stat.idx_scan > 0
            ? `${Math.round((stat.idx_scan / (stat.seq_scan + stat.idx_scan)) * 100)}% index`
            : stat.idx_scan > 0
              ? '100% index'
              : '100% sequential',
      }))
    )

    // Identify tables with high sequential scan ratios
    const highSeqScanTables = tableStats.filter(
      stat => stat.seq_scan > stat.idx_scan && stat.seq_scan > 100
    )

    if (highSeqScanTables.length > 0) {
      console.log('\n⚠️  Tables with High Sequential Scan Usage:')
      highSeqScanTables.forEach(table => {
        console.log(
          `  - ${table.tablename}: ${table.seq_scan} sequential scans vs ${table.idx_scan} index scans`
        )
      })
      console.log('💡 Consider adding indexes for frequently queried columns')
    }
  } catch (error) {
    console.error('❌ Error analyzing table statistics:', error)
  }
}

async function analyzeSlowestQueries() {
  console.log('\n🐌 Analyzing Slow Queries')
  console.log('=========================')

  try {
    // Enable pg_stat_statements if available
    await prisma.$queryRaw`SELECT pg_stat_statements_reset();`.catch(() => {
      console.log('ℹ️  pg_stat_statements extension not available')
    })

    console.log('💡 To enable query performance monitoring:')
    console.log(
      '   1. Add "shared_preload_libraries = \'pg_stat_statements\'" to postgresql.conf'
    )
    console.log('   2. Restart PostgreSQL')
    console.log(
      '   3. Run "CREATE EXTENSION pg_stat_statements;" in your database'
    )
  } catch (error) {
    console.error('❌ Error analyzing slow queries:', error)
  }
}

async function suggestOptimizations() {
  console.log('\n💡 Performance Optimization Suggestions')
  console.log('=======================================')

  try {
    // Check table sizes
    const tableSizes = await prisma.$queryRaw<
      { tablename: string; size: string }[]
    >`
      SELECT 
        tablename,
        pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
      FROM pg_tables 
      WHERE schemaname = 'public'
      ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
    `

    console.log('\n📏 Table Sizes:')
    console.table(tableSizes)

    console.log('\n🎯 Optimization Recommendations:')
    console.log('1. Monitor index usage regularly and drop unused indexes')
    console.log(
      '2. Consider partitioning large tables (games, move_analyses) by date'
    )
    console.log(
      '3. Use EXPLAIN ANALYZE for slow queries to identify bottlenecks'
    )
    console.log('4. Consider read replicas for analytical queries')
    console.log(
      '5. Implement connection pooling for high-concurrency scenarios'
    )
    console.log(
      '6. Regular VACUUM and ANALYZE operations for optimal performance'
    )
  } catch (error) {
    console.error('❌ Error generating optimization suggestions:', error)
  }
}

async function runPerformanceAnalysis() {
  console.log('🚀 Chess Analytics Database Performance Analysis')
  console.log('===============================================')

  await analyzeIndexUsage()
  await analyzeTableStats()
  await analyzeSlowestQueries()
  await suggestOptimizations()

  console.log('\n✅ Performance analysis completed!')
  console.log('\n📖 Usage: npm run db:analyze')
}

async function main() {
  const args = process.argv.slice(2)
  const command = args[0] || 'analyze'

  switch (command) {
    case 'analyze':
      await runPerformanceAnalysis()
      break
    case 'indexes':
      await analyzeIndexUsage()
      break
    case 'tables':
      await analyzeTableStats()
      break
    case 'queries':
      await analyzeSlowestQueries()
      break
    default:
      console.log(`
📖 Available commands:
  analyze  - Full performance analysis (default)
  indexes  - Analyze index usage
  tables   - Analyze table statistics
  queries  - Analyze slow queries

Usage: npm run db:analyze [command]
      `)
  }
}

main()
  .catch(error => {
    console.error('❌ Performance analysis failed:', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
