import { clsx, type ClassValue } from 'clsx'
import { MoveClassification } from '@chess-analytics/shared-types'

/** Merge class names, filtering falsy values */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

/** Format an ISO date string to a human-readable date */
export function formatDate(dateStr: string | Date): string {
  const date = typeof dateStr === 'string' ? new Date(dateStr) : dateStr
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/** Format an accuracy number (0-100) to a display string */
export function formatAccuracy(accuracy: number | undefined | null): string {
  if (accuracy == null) return '--'
  return `${Math.round(accuracy)}%`
}

/** Return a Tailwind text-color class for a move classification */
export function getMoveClassificationColor(
  classification: MoveClassification
): string {
  const map: Record<MoveClassification, string> = {
    [MoveClassification.BRILLIANT]: 'text-cyan-400',
    [MoveClassification.GREAT]: 'text-indigo-400',
    [MoveClassification.BEST]: 'text-emerald-400',
    [MoveClassification.BOOK]: 'text-orange-300',
    [MoveClassification.MISS]: 'text-rose-400',
    [MoveClassification.EXCELLENT]: 'text-green-400',
    [MoveClassification.GOOD]: 'text-slate-400',
    [MoveClassification.INACCURACY]: 'text-yellow-400',
    [MoveClassification.MISTAKE]: 'text-orange-400',
    [MoveClassification.BLUNDER]: 'text-red-400',
  }
  return map[classification] ?? 'text-slate-500'
}

/** Return the display label/icon for a move classification */
export function getMoveClassificationLabel(
  classification: MoveClassification
): string {
  const map: Record<MoveClassification, string> = {
    [MoveClassification.BRILLIANT]: '!!',
    [MoveClassification.GREAT]: '!',
    [MoveClassification.BEST]: '⭐',
    [MoveClassification.BOOK]: '📖',
    [MoveClassification.MISS]: '❌',
    [MoveClassification.EXCELLENT]: '👍',
    [MoveClassification.GOOD]: '✅',
    [MoveClassification.INACCURACY]: '?!',
    [MoveClassification.MISTAKE]: '?',
    [MoveClassification.BLUNDER]: '??',
  }
  return map[classification] ?? ''
}

/** Format a chess.com time control string like "180+2" into "3 Min + 2 Sec" */
export function formatTimeControl(tc: string | undefined): string {
  if (!tc) return 'Unknown Time Control'
  
  // Handle formats like "180+2"
  if (tc.includes('+')) {
    const [secondsStr, incrementStr] = tc.split('+')
    const seconds = parseInt(secondsStr, 10)
    const increment = parseInt(incrementStr, 10)
    
    if (!isNaN(seconds) && !isNaN(increment)) {
      const minutes = Math.floor(seconds / 60)
      const remainingSeconds = seconds % 60
      
      let baseStr = ''
      if (minutes > 0) baseStr += `${minutes} Min`
      if (remainingSeconds > 0) baseStr += ` ${remainingSeconds} Sec`
      
      if (increment > 0) {
        return `${baseStr.trim()} + ${increment} Sec`
      }
      return baseStr.trim()
    }
  }
  
  // Handle single seconds value like "60" or "180" without increment
  const singleSeconds = parseInt(tc, 10)
  if (!isNaN(singleSeconds) && tc === singleSeconds.toString()) {
     const minutes = Math.floor(singleSeconds / 60)
     const remainingSeconds = singleSeconds % 60
     let baseStr = ''
     if (minutes > 0) baseStr += `${minutes} Min`
     if (remainingSeconds > 0) baseStr += ` ${remainingSeconds} Sec`
     return baseStr.trim()
  }

  // Handle standard names like "rapid", "blitz" etc if they somehow come through
  const lowerTc = tc.toLowerCase()
  if (['daily', 'rapid', 'blitz', 'bullet'].includes(lowerTc)) {
    return tc.charAt(0).toUpperCase() + tc.slice(1)
  }

  // Fallback
  return tc
}

/** 
 * Convert a centipawn score to an Expected Score (E) in [0, 1].
 * Uses the standard Elo probability curve: E = 1 / (1 + 10^(-cp/400)).
 */
export function calculateExpectedPoints(cp: number): number {
  return 1 / (1 + Math.pow(10, -cp / 400))
}

/**
 * Advanced move classification using the WDL (Expected Points) model.
 * Consistent with backend analysis-calculator.ts.
 */
export function classifyMoveSophisticated({
  currentEval,
  prevEval,
  secondBestEval,
  isSacrifice = false,
  elo = 1500,
}: {
  currentEval: number
  prevEval: number
  secondBestEval?: number
  isSacrifice?: boolean
  elo?: number
}): MoveClassification {
  const eBefore = calculateExpectedPoints(prevEval)
  const eAfter = calculateExpectedPoints(currentEval)
  const loss = Math.max(0, eBefore - eAfter)

  // 1. BRILLIANT (!!)
  if (isSacrifice) {
    const threshold = elo < 1200 ? 0.05 : 0.02
    if (loss <= threshold) return MoveClassification.BRILLIANT
  }

  // 2. GREAT (!)
  if (secondBestEval !== undefined) {
    const eSecondBest = calculateExpectedPoints(secondBestEval)
    const secondBestDeltaE = Math.max(0, eBefore - eSecondBest)
    // Only winning move / significantly better
    if (loss < 0.005 && secondBestDeltaE > 0.2) {
      return MoveClassification.GREAT
    }
  }

  // 3. WDL Thresholds
  if (loss < 0.005) return MoveClassification.BEST
  if (loss < 0.02) return MoveClassification.EXCELLENT
  if (loss < 0.05) return MoveClassification.GOOD
  if (loss < 0.1) return MoveClassification.INACCURACY
  if (loss < 0.2) return MoveClassification.MISTAKE
  
  return MoveClassification.BLUNDER
}
