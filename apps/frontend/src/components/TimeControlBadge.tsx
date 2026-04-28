import { Zap, Target, Clock, Activity } from 'lucide-react'
import { cn } from '../lib/utils'

export type TimeControlCategory = 'bullet' | 'blitz' | 'rapid' | 'classical' | 'daily' | 'other'

interface TimeControlBadgeProps {
  type: string
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const config: Record<TimeControlCategory, { label: string; icon: any; color: string; bg: string }> = {
  bullet: { 
    label: 'Bullet', 
    icon: Target, 
    color: 'text-amber-500', 
    bg: 'bg-amber-500/10 border-amber-500/20' 
  },
  blitz: { 
    label: 'Blitz', 
    icon: Zap, 
    color: 'text-blue-500', 
    bg: 'bg-blue-500/10 border-blue-500/20' 
  },
  rapid: { 
    label: 'Rapid', 
    icon: Clock, 
    color: 'text-emerald-500', 
    bg: 'bg-emerald-500/10 border-emerald-500/20' 
  },
  classical: { 
    label: 'Classical', 
    icon: Activity, 
    color: 'text-indigo-500', 
    bg: 'bg-indigo-500/10 border-indigo-500/20' 
  },
  daily: { 
    label: 'Daily', 
    icon: Calendar, 
    color: 'text-slate-500', 
    bg: 'bg-slate-500/10 border-slate-500/20' 
  },
  other: { 
    label: 'Other', 
    icon: Activity, 
    color: 'text-slate-500', 
    bg: 'bg-slate-500/10 border-slate-500/20' 
  }
}

import { Calendar } from 'lucide-react'

export function TimeControlBadge({ type, className, size = 'md' }: TimeControlBadgeProps) {
  const normalized = type.toLowerCase()
  let category: TimeControlCategory = 'other'
  
  if (normalized.includes('bullet') || normalized === '60' || normalized === '30' || normalized === '60+1') {
    category = 'bullet'
  } else if (normalized.includes('blitz') || normalized === '180' || normalized === '180+2' || normalized === '300' || normalized === '300+5') {
    category = 'blitz'
  } else if (normalized.includes('rapid') || normalized === '600' || normalized === '900' || normalized === '1200' || normalized === '1800') {
    category = 'rapid'
  } else if (normalized.includes('classical') || normalized.includes('daily')) {
    category = normalized.includes('classical') ? 'classical' : 'daily'
  }

  const { label, icon: Icon, color, bg } = config[category]

  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 font-black uppercase tracking-widest border rounded-lg',
      bg,
      color,
      size === 'sm' ? 'px-1.5 py-0.5 text-[8px]' : 
      size === 'md' ? 'px-2.5 py-1 text-[10px]' : 
      'px-4 py-2 text-xs',
      className
    )}>
      <Icon className={cn(
        size === 'sm' ? 'h-2 w-2' : 
        size === 'md' ? 'h-3 w-3' : 
        'h-4 w-4'
      )} />
      {label}
    </span>
  )
}
