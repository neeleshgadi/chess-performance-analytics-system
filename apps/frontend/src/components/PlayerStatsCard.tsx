import { memo, useMemo } from 'react'
import {
  User,
  Users,
  Globe,
  Calendar,
  Zap,
  Target,
  Clock,
  RefreshCcw,
  Shield,
  Swords,
  Activity,
  Cpu,
} from 'lucide-react'
import { cn } from '../lib/utils'
import type { PlayerProfileResult } from '../hooks/usePlayerProfile'
import type { PlayerDna } from '../hooks/useAnalysisData'

interface PlayerStatsCardProps {
  data?: PlayerProfileResult
  dnaData?: PlayerDna
  analyzedCount?: number
  onAnalyze?: () => void
  isLoading?: boolean
}

export const PlayerStatsCard = memo(function PlayerStatsCard({
  data,
  dnaData,
  analyzedCount = 0,
  onAnalyze,
  isLoading,
}: PlayerStatsCardProps) {
  if (isLoading || !data) {
    return (
      <div className="glass-card animate-pulse border-glass p-0 overflow-hidden relative">
        <div className="p-8 flex flex-col sm:flex-row items-center gap-8">
          <div className="h-28 w-28 rounded-full skeleton" />
          <div className="flex-1 space-y-4">
            <div className="h-10 w-64 skeleton" />
            <div className="flex gap-4">
              <div className="h-4 w-24 skeleton" />
              <div className="h-4 w-32 skeleton" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 border-t border-glass bg-main/20">
          {[1, 2, 3].map(i => (
            <div
              key={i}
              className="p-6 flex flex-col items-center gap-3 border-r border-glass last:border-r-0"
            >
              <div className="h-3 w-16 skeleton opacity-50" />
              <div className="h-8 w-20 skeleton" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  const { profile, normalizedStats } = data

  const traitBadges = useMemo(() => {
    if (!dnaData) return []
    const traits = []

    // Lowered threshold from 70 to 60 for better visibility
    const THRESHOLD = 60

    if (dnaData.attack > THRESHOLD)
      traits.push({
        label: 'Sharpshooter',
        icon: Swords,
        color: 'text-rose-500',
        bg: 'bg-rose-500/10',
        border: 'border-rose-500/20',
      })
    if (dnaData.defense > THRESHOLD)
      traits.push({
        label: 'Iron Wall',
        icon: Shield,
        color: 'text-blue-500',
        bg: 'bg-blue-500/10',
        border: 'border-blue-500/20',
      })
    if (dnaData.consistency > THRESHOLD)
      traits.push({
        label: 'Precision Engine',
        icon: Cpu,
        color: 'text-emerald-500',
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-500/20',
      })
    if (dnaData.stamina > THRESHOLD)
      traits.push({
        label: 'Endgame Specialist',
        icon: Activity,
        color: 'text-amber-500',
        bg: 'bg-amber-500/10',
        border: 'border-amber-500/20',
      })

    // Fallback trait if no dominance detected
    if (traits.length === 0) {
      traits.push({
        label: 'Developing Style',
        icon: Target,
        color: 'text-primary-500',
        bg: 'bg-primary-500/10',
        border: 'border-primary-500/20',
      })
    }

    return traits.slice(0, 2)
  }, [dnaData])

  const stats = [
    {
      label: 'Blitz',
      value: normalizedStats.blitz?.last?.rating,
      best: normalizedStats.blitz?.best?.rating,
      icon: Zap,
      color: 'text-blue-500',
    },
    {
      label: 'Rapid',
      value: normalizedStats.rapid?.last?.rating,
      best: normalizedStats.rapid?.best?.rating,
      icon: Clock,
      color: 'text-emerald-500',
    },
    {
      label: 'Bullet',
      value: normalizedStats.bullet?.last?.rating,
      best: normalizedStats.bullet?.best?.rating,
      icon: Target,
      color: 'text-amber-500',
    },
  ]

  const joinDate = profile.joined
    ? new Date(profile.joined * 1000).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
      })
    : 'Unknown'

  const isTitled = !!profile.title

  return (
    <div className="glass-card overflow-hidden animate-slide-up border-glass p-0 relative group">
      {/* Immersive Mesh Background */}
      <div className="absolute inset-0 opacity-[0.07] dark:opacity-[0.12] pointer-events-none overflow-hidden">
        <div className="absolute -inset-[100%] animate-mesh bg-gradient-to-tr from-primary-600 via-cyan-500 to-indigo-600 blur-[100px]"></div>
      </div>

      {/* Header Area */}
      <div className="relative p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
        {/* Elite Avatar with Double Ring Glow */}
        <div className="relative shrink-0">
          <div
            className={cn(
              'absolute -inset-2 rounded-full blur-md opacity-20 animate-pulse transition-all duration-1000',
              isTitled ? 'bg-amber-500' : 'bg-primary-500'
            )}
          ></div>
          <div
            className={cn(
              'relative h-28 w-28 rounded-full border-2 overflow-hidden bg-main flex items-center justify-center p-1 group-hover:scale-105 transition-transform duration-500 shadow-2xl',
              isTitled
                ? 'border-amber-500/50 glow-ring-gold'
                : 'border-primary-500/30 glow-ring'
            )}
          >
            <div className="h-full w-full rounded-full overflow-hidden border border-glass">
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt={profile.username}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center bg-glass">
                  <User className="h-12 w-12 text-muted" />
                </div>
              )}
            </div>
          </div>
          {profile.title && (
            <div className="absolute -top-1 -right-1 bg-gradient-to-br from-amber-400 to-amber-600 text-white text-[10px] font-black px-2 py-0.5 rounded-lg shadow-xl border border-white/20 transform rotate-12 group-hover:rotate-0 transition-transform">
              {profile.title}
            </div>
          )}
        </div>

        {/* Identity & Traits */}
        <div className="flex-1 min-w-0 flex flex-col items-center sm:items-start gap-4 w-full text-center sm:text-left">
          <div className="w-full">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-3">
              <h3 className="text-4xl font-black tracking-tighter text-glow-primary leading-tight break-words">
                {profile.username}
              </h3>
              {profile.status === 'premium' && (
                <span className="inline-flex self-center sm:self-auto items-center px-2.5 py-1 rounded-md text-[8px] font-black bg-primary-500/10 text-primary-500 border border-primary-500/20 uppercase tracking-[0.2em]">
                  Prime Operator
                </span>
              )}
            </div>

            <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2 text-[10px] text-muted font-black uppercase tracking-widest mb-4">
              <div className="flex items-center gap-2 whitespace-nowrap group-hover:text-main transition-colors">
                <Globe className="h-3.5 w-3.5 shrink-0 text-primary-500/70" />
                {profile.location || 'Unknown'}
              </div>
              <div className="flex items-center gap-2 whitespace-nowrap group-hover:text-main transition-colors">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-primary-500/70" />
                {joinDate}
              </div>
              <div className="flex items-center gap-2 whitespace-nowrap group-hover:text-main transition-colors">
                <Users className="h-3.5 w-3.5 shrink-0 text-primary-500/70" />
                {profile.followers?.toLocaleString() || 0} Followers
              </div>
            </div>

            {/* Behavioral Traits - Neon Badges */}
            {traitBadges.length > 0 && (
              <div className="flex flex-wrap justify-center sm:justify-start gap-2.5 animate-in fade-in slide-in-from-left-4 duration-700">
                {traitBadges.map(trait => (
                  <div
                    key={trait.label}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-xl border text-[9px] font-black uppercase tracking-[0.2em] shadow-sm hover:scale-105 transition-all cursor-default whitespace-nowrap',
                      trait.color,
                      trait.bg,
                      trait.border
                    )}
                  >
                    <trait.icon className="h-3.5 w-3.5" />
                    {trait.label}
                  </div>
                ))}
              </div>
            )}
          </div>

          {onAnalyze && (
            <div className="shrink-0">
              <button
                type="button"
                onClick={onAnalyze}
                className="group/btn relative overflow-hidden btn-primary px-8 py-3.5 rounded-2xl shadow-2xl shadow-primary-500/20 hover:scale-105 transition-all active:scale-95"
              >
                <div className="relative flex items-center gap-3 font-black uppercase tracking-widest text-[10px]">
                  <RefreshCcw className="h-4 w-4 group-hover/btn:rotate-180 transition-transform duration-500" />
                  Sync Intel
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Ratings Deep-Dive Grid */}
      <div className="grid grid-cols-3 border-t border-glass bg-main/10 backdrop-blur-xl">
        {stats.map(stat => (
          <div
            key={stat.label}
            className="group/stat p-6 flex flex-col items-center justify-center border-r border-glass last:border-r-0 hover:bg-glass transition-all duration-300 relative overflow-hidden"
          >
            <div
              className={cn(
                'absolute inset-0 opacity-0 group-hover/stat:opacity-5 transition-opacity',
                stat.color.replace('text', 'bg')
              )}
            ></div>

            <div className="flex items-center gap-2 mb-2 relative z-10 transition-transform group-hover/stat:-translate-y-1">
              <stat.icon className={cn('h-4 w-4', stat.color)} />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted group-hover/stat:text-main">
                {stat.label}
              </span>
            </div>

            <div className="flex flex-col items-center relative z-10">
              <div className="text-3xl font-black text-main tabular-nums tracking-tighter mb-1">
                {stat.value || '—'}
              </div>
              {stat.best && (
                <div className="flex items-center gap-1 text-[8px] font-black uppercase tracking-widest text-muted">
                  <span className="opacity-50">Peak:</span>
                  <span className={stat.color}>{stat.best}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
})
