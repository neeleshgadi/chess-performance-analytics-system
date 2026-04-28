#!/usr/bin/env tsx

import { execSync } from 'child_process'
import { existsSync } from 'fs'
import path from 'path'

const PRISMA_DIR = path.join(__dirname, '..', 'prisma')
const MIGRATIONS_DIR = path.join(PRISMA_DIR, 'migrations')

function runCommand(command: string, description: string) {
  console.log(`🔄 ${description}...`)
  try {
    execSync(command, { stdio: 'inherit', cwd: path.join(__dirname, '..') })
    console.log(`✅ ${description} completed successfully`)
  } catch (error) {
    console.error(`❌ ${description} failed:`, error)
    process.exit(1)
  }
}

function checkDatabaseConnection() {
  console.log('🔍 Checking database connection...')
  try {
    execSync('npx prisma db push --accept-data-loss', {
      stdio: 'pipe',
      cwd: path.join(__dirname, '..'),
    })
    console.log('✅ Database connection successful')
    return true
  } catch (error) {
    console.log('⚠️  Database not accessible, will create migration files only')
    return false
  }
}

async function main() {
  console.log('🚀 Starting Chess Analytics Database Setup')
  console.log('==========================================')

  const args = process.argv.slice(2)
  const command = args[0] || 'setup'

  switch (command) {
    case 'setup':
      console.log('📋 Running full database setup...')

      // Check if database is accessible
      const dbConnected = checkDatabaseConnection()

      if (dbConnected) {
        // Generate Prisma client
        runCommand('npx prisma generate', 'Generating Prisma client')

        // Run migrations
        if (existsSync(MIGRATIONS_DIR)) {
          runCommand(
            'npx prisma migrate deploy',
            'Applying database migrations'
          )
        } else {
          runCommand(
            'npx prisma migrate dev --name init',
            'Creating initial migration'
          )
        }

        // Run seeding
        runCommand(
          'npx tsx prisma/seed.ts',
          'Seeding database with sample data'
        )
      } else {
        // Just generate client and create migration files
        runCommand('npx prisma generate', 'Generating Prisma client')
        console.log(
          '⚠️  Database not accessible. Migration files created but not applied.'
        )
        console.log(
          '💡 Start your database and run "npm run db:migrate" to apply migrations.'
        )
      }
      break

    case 'migrate':
      runCommand('npx prisma migrate dev', 'Running database migrations')
      break

    case 'seed':
      runCommand('npx tsx prisma/seed.ts', 'Seeding database')
      break

    case 'reset':
      console.log('⚠️  This will reset your database and lose all data!')
      runCommand('npx prisma migrate reset --force', 'Resetting database')
      runCommand('npx tsx prisma/seed.ts', 'Seeding database with fresh data')
      break

    case 'studio':
      console.log('🎨 Opening Prisma Studio...')
      runCommand('npx prisma studio', 'Starting Prisma Studio')
      break

    case 'generate':
      runCommand('npx prisma generate', 'Generating Prisma client')
      break

    default:
      console.log(`
📖 Available commands:
  setup    - Full database setup (generate, migrate, seed)
  migrate  - Run database migrations
  seed     - Seed database with sample data
  reset    - Reset database and reseed (⚠️  destructive)
  studio   - Open Prisma Studio
  generate - Generate Prisma client

Usage: npm run db:setup [command]
      `)
  }

  console.log('🎉 Database setup completed!')
}

main().catch(error => {
  console.error('❌ Database setup failed:', error)
  process.exit(1)
})
