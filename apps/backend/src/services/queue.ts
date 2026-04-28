import Bull from 'bull'
import { config } from '@/config/index.js'
import { logger } from '@/utils/logger.js'
import { metricsStore } from '@/utils/metrics-store.js'

// Job type constants
export const JOB_TYPES = {
  ANALYZE_GAME: 'ANALYZE_GAME',
  ANALYZE_BATCH: 'ANALYZE_BATCH',
} as const

export type JobType = (typeof JOB_TYPES)[keyof typeof JOB_TYPES]

// Job data interfaces
export interface AnalyzeGameJobData {
  gameId: string
  pgn: string
  userId: string
}

export interface AnalyzeBatchJobData {
  gameIds: string[]
  userId: string
}

// Queue configuration with retry logic
const queueOptions: Bull.QueueOptions = {
  redis: config.redis.url,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000, // 2s, 4s, 8s
    },
    removeOnComplete: 100,
    removeOnFail: 50,
  },
}

/**
 * Create a new Bull queue instance for chess analysis jobs
 */
function createAnalysisQueue(): Bull.Queue {
  const queue = new Bull('chess-analysis', queueOptions)

  queue.on('error', error => {
    logger.error('Analysis queue error', { error: error.message })
  })

  queue.on('failed', (job, error) => {
    metricsStore.recordQueueJobFailed()
    logger.error('Analysis job failed', {
      service: 'queue',
      jobId: job.id,
      jobType: job.name,
      attempt: job.attemptsMade,
      error: error.message,
    })
  })

  queue.on('completed', job => {
    metricsStore.recordQueueJobCompleted()
    logger.info('Analysis job completed', {
      service: 'queue',
      jobId: job.id,
      jobType: job.name,
    })
  })

  return queue
}

// Default singleton queue instance
export const analysisQueue = createAnalysisQueue()

// Periodically snapshot queue depth into metrics
setInterval(async () => {
  try {
    const counts = await analysisQueue.getJobCounts()
    metricsStore.setQueueDepth(counts.waiting + counts.active)
  } catch {
    // non-critical — ignore
  }
}, 15_000)
