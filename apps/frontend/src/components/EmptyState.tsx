import { cn } from '../lib/utils'

interface EmptyStateProps {
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-3xl border border-dashed border-glass p-12 text-center bg-glass backdrop-blur-md',
        className
      )}
    >
      <h3 className="text-xl font-black text-main tracking-tight uppercase tracking-[0.1em]">{title}</h3>
      {description && (
        <p className="mt-3 text-[11px] font-black uppercase tracking-[0.2em] text-muted max-w-[280px] mx-auto opacity-60 leading-relaxed">{description}</p>
      )}
      {action && <div className="mt-8">{action}</div>}
    </div>
  )
}
