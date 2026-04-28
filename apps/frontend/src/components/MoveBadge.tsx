import { Check, Star, BookOpen, X } from 'lucide-react'
import { cn } from '../lib/utils'
import { MoveClassification } from '@chess-analytics/shared-types'

interface MoveBadgeProps {
  classification: MoveClassification | string | null | undefined
  className?: string
}

export function MoveBadge({ classification, className }: MoveBadgeProps) {
  if (!classification) return null

  const config = {
    [MoveClassification.BRILLIANT]: {
      bg: 'bg-[#1baca6]',
      content: <span className="text-[11px] font-black leading-none -mb-0.5">!!</span>,
      label: 'Brilliant',
    },
    [MoveClassification.GREAT]: {
      bg: 'bg-[#5c8bb0]',
      content: <span className="text-[11px] font-black leading-none -mb-0.5">!</span>,
      label: 'Great Move',
    },
    [MoveClassification.BEST]: {
      bg: 'bg-[#95bb4a]',
      content: <Star className="h-3 w-3 fill-current" />,
      label: 'Best Move',
    },
    [MoveClassification.BOOK]: {
      bg: 'bg-[#a88865]',
      content: <BookOpen className="h-3 w-3 fill-current" />,
      label: 'Book',
    },
    [MoveClassification.MISS]: {
      bg: 'bg-[#eb615e]',
      content: <X className="h-3.5 w-3.5 stroke-[4]" />,
      label: 'Miss',
    },
    [MoveClassification.EXCELLENT]: {
      bg: 'bg-[#96bc4b]',
      content: <Check className="h-3.5 w-3.5 stroke-[4]" />,
      label: 'Excellent',
    },
    [MoveClassification.GOOD]: {
      bg: 'bg-[#96bc4b]',
      content: <Check className="h-3.5 w-3.5 stroke-[4]" />,
      label: 'Good',
    },
    [MoveClassification.INACCURACY]: {
      bg: 'bg-[#f4bf44]',
      content: <span className="text-[11px] font-black leading-none -mb-0.5">?!</span>,
      label: 'Inaccuracy',
    },
    [MoveClassification.MISTAKE]: {
      bg: 'bg-[#e58f2a]',
      content: <span className="text-[11px] font-black leading-none -mb-0.5">?</span>,
      label: 'Mistake',
    },
    [MoveClassification.BLUNDER]: {
      bg: 'bg-[#b43d3b]',
      content: <span className="text-[11px] font-black leading-none -mb-0.5">??</span>,
      label: 'Blunder',
    },
  }

  // Handle plural / string aliases
  const normalizedKey = typeof classification === 'string' 
    ? classification.toLowerCase() 
    : classification

  const aliasMap: Record<string, MoveClassification> = {
    'inaccuracies': MoveClassification.INACCURACY,
    'mistakes': MoveClassification.MISTAKE,
    'blunders': MoveClassification.BLUNDER,
  }

  const lookupKey = (aliasMap[normalizedKey as string] || normalizedKey) as MoveClassification
  const item = config[lookupKey]
  if (!item) return null

  return (
    <div
      className={cn(
        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white shadow-lg',
        item.bg,
        className
      )}
      title={item.label}
    >
      {item.content}
    </div>
  )
}
