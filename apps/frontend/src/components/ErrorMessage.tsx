import { cn } from '../lib/utils'

interface ErrorMessageProps {
  title?: string
  message: string
  className?: string
}

export function ErrorMessage({
  title = 'Something went wrong',
  message,
  className,
}: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className={cn(
        'rounded-md border border-red-200 bg-red-50 p-4 text-sm',
        className
      )}
    >
      <p className="font-semibold text-red-800">{title}</p>
      <p className="mt-1 text-red-700">{message}</p>
    </div>
  )
}
