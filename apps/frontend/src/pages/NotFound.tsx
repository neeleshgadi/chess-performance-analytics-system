import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
      <div className="relative group">
        <div className="absolute inset-0 bg-primary-500/10 blur-3xl opacity-30 group-hover:opacity-60 transition-opacity"></div>
        <h1 className="relative text-8xl font-black text-main opacity-20">
          404
        </h1>
      </div>
      <h2 className="mt-8 text-3xl font-extrabold tracking-tight">
        Coordinate Mismatch
      </h2>
      <p className="mt-3 text-muted max-w-sm mx-auto">
        The square you're looking for doesn't exist on this board.
      </p>
      <Link to="/" className="btn-primary mt-10 px-8 py-3 shadow-xl">
        Return to Dashboard
      </Link>
    </div>
  )
}
