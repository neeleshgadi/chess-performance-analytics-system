import React from 'react'
import { Lock, Cpu, ArrowRight } from 'lucide-react'
import { cn } from '../lib/utils'

interface IntelligenceGuardProps {
  analyzedCount: number
  requiredCount?: number
  children: React.ReactNode
  label?: string
  description?: string
  className?: string
  onAction?: () => void
}

export function IntelligenceGuard({
  analyzedCount,
  requiredCount = 5,
  children,
  label = "Intelligence Locked",
  description = "Analyze more games to unlock deep behavioral insights and accuracy patterns.",
  className,
  onAction
}: IntelligenceGuardProps) {
  const isLocked = analyzedCount < requiredCount

  if (!isLocked) {
    return <>{children}</>
  }

  return (
    <div className={cn("relative group overflow-hidden rounded-2xl border border-glass", className)}>
      {/* Background Blur Overlay of the children (optional, maybe too complex for simple impl) */}
      <div className="absolute inset-0 grayscale blur-md opacity-20 pointer-events-none select-none overflow-hidden">
        {children}
      </div>

      <div className="relative z-10 p-8 flex flex-col items-center justify-center text-center min-h-[300px] bg-gradient-to-b from-transparent to-main/80">
        <div className="mb-6 relative">
          <div className="absolute -inset-4 bg-primary-500/20 rounded-full blur-xl animate-pulse"></div>
          <div className="relative w-16 h-16 bg-main border border-primary-500/30 rounded-2xl flex items-center justify-center shadow-2xl">
            <Lock className="h-8 w-8 text-primary-500" />
          </div>
        </div>

        <h4 className="text-xl font-black uppercase tracking-widest text-main mb-2">
          {label}
        </h4>
        <p className="text-xs font-medium text-muted max-w-xs mb-8 leading-relaxed">
          {description}
        </p>

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-glass border border-glass rounded-full text-[10px] font-black uppercase tracking-tighter text-muted">
            <Cpu className="h-3 w-3" />
            Progress: {analyzedCount} / {requiredCount} Evaluations
          </div>

          {onAction && (
            <button 
              onClick={onAction}
              className="group flex items-center gap-2 text-primary-500 font-black text-[10px] uppercase tracking-widest hover:text-primary-400 transition-colors"
            >
              Start Analysis Now
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
