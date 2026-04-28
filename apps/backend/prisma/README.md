# Database Management

This directory contains the Prisma schema, migrations, and seeding scripts for the Chess Performance Analytics system.

## Quick Start

1. **Start the database services:**

   ```bash
   # From project root
   docker-compose -f docker-compose.dev.yml up -d
   ```

2. **Set up the database:**
   ```bash
   # From apps/backend directory
   npm run db:setup
   ```

## Available Commands

### Database Setup

- `npm run db:setup` - Complete database setup (generate client, migrate, seed)
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with sample data
- `npm run db:reset` - Reset database and reseed (⚠️ destructive)
- `npm run db:studio` - Open Prisma Studio for database inspection

### Advanced Commands

- `npm run db:push` - Push schema changes without migrations (development only)
- `tsx scripts/db-setup.ts [command]` - Run database setup script directly

## Database Schema

The database consists of four main entities:

### Users

- Stores Chess.com usernames and metadata
- Primary key for all user-related data

### Games

- Stores individual chess games with PGN data
- Links to users and contains game metadata (ratings, time control, result)
- Tracks analysis status (PENDING, IN_PROGRESS, COMPLETED, FAILED)

### Move Analyses

- Detailed move-by-move analysis data
- Contains engine evaluations, centipawn loss, and move classifications
- Links to specific games

### Player Statistics

- Aggregated performance statistics by user and time control
- Includes accuracy scores, error rates, and win rates
- Updated after game analysis completion

## Seeded Data

The seed script creates sample data for development and testing:

- **3 Users**: magnus_carlsen, hikaru, test_player
- **3 Games**: Various time controls and results
- **5 Move Analyses**: Demonstrating different move classifications
- **4 Player Statistics**: Performance data across users and time controls

## Migration Management

### Creating New Migrations

```bash
npx prisma migrate dev --name descriptive_name
```

### Applying Migrations in Production

```bash
npx prisma migrate deploy
```

### Resetting Development Database

```bash
npm run db:reset
```

## Environment Variables

Required environment variables in `.env`:

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/chess_analytics
```

## Troubleshooting

### Database Connection Issues

1. Ensure Docker services are running: `docker-compose -f docker-compose.dev.yml ps`
2. Check database URL in `.env` file
3. Verify PostgreSQL container is healthy

### Migration Issues

1. Check migration files in `prisma/migrations/`
2. Ensure database schema matches Prisma schema
3. Use `npx prisma db push` for development schema sync

### Seeding Issues

1. Ensure database is migrated first
2. Check for unique constraint violations
3. Reset database if needed: `npm run db:reset`

## Development Workflow

1. **Schema Changes**: Modify `schema.prisma`
2. **Create Migration**: `npm run db:migrate`
3. **Update Seed Data**: Modify `seed.ts` if needed
4. **Test Changes**: `npm run db:reset` to test with fresh data
5. **Generate Client**: Automatic with migrations, or `npm run db:generate`

## Production Considerations

- Use `prisma migrate deploy` for production deployments
- Never use `db:reset` in production
- Consider database backups before major migrations
- Monitor migration performance for large datasets
