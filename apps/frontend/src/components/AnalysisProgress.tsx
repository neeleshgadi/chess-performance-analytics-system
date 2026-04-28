import { useEffect, useState } from 'react'
import { cn } from '../lib/utils'

const STEPS = [
  { label: 'Parsing PGN', detail: 'Reading moves and headers' },
  { label: 'Initializing Stockfish', detail: 'Loading chess engine' },
  {
    label: 'Evaluating positions',
    detail: 'Analyzing each move with depth 18+',
  },
  { label: 'Classifying moves', detail: 'Brilliant, Blunder, Mistake...' },
  { label: 'Computing accuracy', detail: 'Calculating WDL-based score' },
]

export function AnalysisProgress() {
  const [activeStep, setActiveStep] = useState(0)
  const [dots, setDots] = useState('')

  // Advance steps over ~30s total
  useEffect(() => {
    const durations = [1500, 2500, 20000, 3000, 2000]
    let step = 0
    const timers: ReturnType<typeof setTimeout>[] = []

    function advance() {
      step++
      if (step < STEPS.length) {
        setActiveStep(step)
        timers.push(setTimeout(advance, durations[step]))
      }
    }

    timers.push(setTimeout(advance, durations[0]))
    return () => timers.forEach(clearTimeout)
  }, [])

  // Animated dots
  useEffect(() => {
    const id = setInterval(
      () => setDots(d => (d.length >= 3 ? '' : d + '.')),
      400
    )
    return () => clearInterval(id)
  }, [])

  return (
    <div className="glass-card p-8 space-y-6">
      <div className="flex items-center gap-4">
        <div className="relative flex h-4 w-4 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-primary-500 shadow-lg shadow-primary-500/30" />
        </div>
        <p className="text-sm font-black text-main tracking-tight uppercase tracking-widest">
          Engine Evaluation{dots}
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-glass rounded-full h-2 overflow-hidden p-0.5 border border-glass">
        <div
          className="h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${Math.round(((activeStep + 1) / STEPS.length) * 100)}%`,
          }}
        />
      </div>

      {/* Steps */}
      <div className="space-y-3">
        {STEPS.map((step, i) => {
          const done = i < activeStep
          const active = i === activeStep
          return (
            <div
              key={i}
              className={cn(
                'flex items-start gap-4 transition-all duration-500',
                i > activeStep && 'opacity-20 translate-x-1'
              )}
            >
              <div className="mt-1 shrink-0">
                {done ? (
                  <div className="h-5 w-5 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                    <svg
                      className="h-3 w-3 text-green-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={4}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                ) : active ? (
                  <div className="h-5 w-5 rounded-full border-2 border-primary-500 border-t-transparent animate-spin" />
                ) : (
                  <div className="h-5 w-5 rounded-full border border-glass" />
                )}
              </div>
              <div>
                <p
                  className={cn(
                    'text-xs font-black uppercase tracking-widest transition-colors duration-300',
                    done
                      ? 'text-green-500/60'
                      : active
                        ? 'text-primary-500'
                        : 'text-muted'
                  )}
                >
                  {step.label}
                </p>
                {active && (
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted mt-1 opacity-60">{step.detail}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <p className="text-[10px] text-muted font-black text-center pt-2 uppercase tracking-[0.2em] opacity-40">
        Estimated depth 18+ — typical duration 20–40s
      </p>
    </div>
  )
}
