import { PrismaClient } from '@prisma/client'

/**
 * Shared PrismaClient singleton instance to prevent connection exhaustion.
 * Import this instance everywhere instead of calling new PrismaClient().
 */
export const prisma = new PrismaClient()
