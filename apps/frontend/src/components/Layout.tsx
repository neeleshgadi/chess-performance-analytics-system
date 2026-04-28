import { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Crown, BarChart3, GamepadIcon, User } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation()

  const storedUsername = localStorage.getItem('chess_analytics_username')

  const navigation = [
    { name: 'Dashboard', href: '/', icon: BarChart3 },
    { name: 'Games', href: '/games', icon: GamepadIcon },
  ]

  return (
    <div className="min-h-screen bg-grid transition-colors duration-300">
      {/* Header */}
      <header className="glass-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link
              to="/"
              className="flex items-center group transition-transform hover:scale-105 active:scale-95"
            >
              <div className="p-2 bg-glass border border-glass rounded-xl group-hover:bg-primary-500/10 shadow-lg shadow-primary-500/5 transition-all">
                <Crown className="h-7 w-7 text-primary-500" />
              </div>
              <h1 className="ml-3 text-xl font-black tracking-tighter text-main">
                Chess<span className="text-primary-500">Analytics</span>
              </h1>
            </Link>

            <nav className="hidden md:flex space-x-1 p-1 bg-glass rounded-2xl border border-glass">
              {navigation.map(item => {
                const Icon = item.icon
                const isActive = location.pathname === item.href

                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`inline-flex items-center px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-primary-500 text-white shadow-xl shadow-primary-500/20 translate-y-[-1px]'
                        : 'text-muted hover:text-main hover:bg-glass'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 mr-2" />
                    {item.name}
                  </Link>
                )
              })}
            </nav>

            {/* Theme Toggle & User profile area */}
            <div className="flex items-center gap-4">
              <ThemeToggle />

              {storedUsername ? (
                <Link
                  to="/"
                  className="flex items-center gap-3 px-4 py-2 rounded-xl bg-glass border border-glass hover:bg-primary-500/5 transition-all group"
                >
                  <div className="h-8 w-8 rounded-lg bg-glass border border-glass flex items-center justify-center group-hover:scale-110 group-hover:border-primary-500/30 transition-all">
                    <User className="h-4 w-4 text-primary-500" />
                  </div>
                  <div className="flex flex-col items-start leading-none">
                    <span className="text-[10px] font-black uppercase tracking-widest text-muted opacity-40 whitespace-nowrap mb-0.5">
                      Analyst
                    </span>
                    <span className="text-sm font-black text-main">
                      {storedUsername}
                    </span>
                  </div>
                </Link>
              ) : (
                <div className="flex items-center gap-3 px-4 py-2 text-muted bg-glass rounded-xl border border-glass">
                  <div className="h-8 w-8 rounded-lg bg-glass border border-glass flex items-center justify-center">
                    <User className="h-4 w-4 text-muted/40" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                    Guest Mode
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
        {children}
      </main>
    </div>
  )
}
