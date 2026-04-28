import { Router } from 'express'
import { usersRouter } from './users.js'
import { gamesRouter } from './games.js'
import { statsRouter } from './stats.js'
import { monitoringRouter } from './monitoring.js'

const router = Router()

// User management routes
router.use('/users', usersRouter)

// Game analysis routes
router.use('/games', gamesRouter)

// Statistics routes
router.use('/stats', statsRouter)

// Monitoring routes (health, metrics, docs)
router.use('/', monitoringRouter)

export { router as apiRoutes }
