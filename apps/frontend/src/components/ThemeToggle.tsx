import { Sun, Moon } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { cn } from '../lib/utils'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        'relative h-10 w-10 flex items-center justify-center rounded-xl transition-all duration-300',
        'bg-white/5 border border-white/10 hover:bg-white/10',
        'dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10',
        'group overflow-hidden'
      )}
      aria-label="Toggle theme"
    >
      <div className="relative h-6 w-6">
        <Sun
          className={cn(
            'absolute inset-0 h-6 w-6 text-yellow-500 transition-all duration-500 transform',
            theme === 'dark' ? 'translate-y-10 opacity-0' : 'translate-y-0 opacity-100 rotate-0'
          )}
        />
        <Moon
          className={cn(
            'absolute inset-0 h-6 w-6 text-primary-400 transition-all duration-500 transform',
            theme === 'light' ? '-translate-y-10 opacity-0' : 'translate-y-0 opacity-100 rotate-0'
          )}
        />
      </div>
      
      {/* Subtle background glow */}
      <div className={cn(
        'absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none',
        theme === 'light' ? 'bg-yellow-400' : 'bg-primary-500'
      )} />
    </button>
  )
}
