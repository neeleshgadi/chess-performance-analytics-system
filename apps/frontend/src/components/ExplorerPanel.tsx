import { useLichessExplorer } from '../../hooks/useLichessExplorer'
import { BookOpen, Database, Target, TrendingUp } from 'lucide-react'

export function ExplorerPanel({ fen }: { fen: string }) {
  const { data: explorer, isLoading } = useLichessExplorer(fen)

  if (isLoading) {
    return (
      <div className="glass-card p-4 rounded-xl flex items-center justify-center space-x-2 text-muted min-h-[140px]">
        <span className="w-4 h-4 rounded-full border-2 border-primary-500 border-t-transparent animate-spin"></span>
        <span className="text-xs font-black uppercase tracking-widest">Querying Masters Database...</span>
      </div>
    )
  }

  if (!explorer || explorer.moves.length === 0) {
    return (
      <div className="glass-card p-5 rounded-xl border border-glass flex flex-col items-center justify-center text-center opacity-70 min-h-[140px]">
        <Database className="w-5 h-5 text-muted mb-2 opacity-50" />
        <p className="text-[10px] uppercase font-black tracking-widest text-muted">No Database Match</p>
        <p className="text-[9px] text-muted/60 mt-1">Novelty or non-standard position reached.</p>
      </div>
    )
  }

  const isSyzygy = explorer.source === 'syzygy'

  return (
    <div className="glass-card p-4 rounded-xl border border-glass">
      <div className="flex items-center gap-2 mb-4 px-2">
        {isSyzygy ? (
          <Target className="w-4 h-4 text-primary-400" />
        ) : (
          <BookOpen className="w-4 h-4 text-emerald-400" />
        )}
        <h4 className="text-[10px] font-black uppercase tracking-widest text-muted">
          {isSyzygy ? 'Syzygy Tablebase 7-Piece' : 'Masters Database'}
        </h4>
      </div>

      <div className="space-y-2">
        {explorer.moves.slice(0, 4).map((move: any, i: number) => {
          if (isSyzygy) {
            // Syzygy formatting WDL
            const wdl = move.wdl
            let status = 'Draw'
            let color = 'text-slate-400'
            if (wdl < 0) { status = 'Loss'; color = 'text-rose-400' }
            else if (wdl > 0) { status = 'Win'; color = 'text-emerald-400' }

            return (
              <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-glass/30 hover:bg-glass/60 transition-colors border border-glass/50">
                <span className="font-mono text-sm font-bold text-main min-w-[3rem]">{move.san}</span>
                <div className="flex items-center gap-4 text-xs font-bold">
                  <span className={color}>{status}</span>
                  <span className="text-muted/60 text-[10px]">DTZ: {move.dtz}</span>
                </div>
              </div>
            )
          }

          // Masters formatting win-rates
          const whitePct = Math.round((move.white / move.total) * 100) || 0
          const drawPct = Math.round((move.draws / move.total) * 100) || 0
          const blackPct = Math.round((move.black / move.total) * 100) || 0

          return (
            <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-glass/30 hover:bg-glass/60 transition-colors border border-glass/50 group">
              <span className="font-mono text-sm font-bold text-main min-w-[3.5rem] group-hover:text-primary-400 transition-colors">{move.san}</span>
              
              <div className="flex-1 h-1.5 flex rounded-full overflow-hidden bg-slate-800">
                <div style={{ width: `${whitePct}%` }} className="bg-slate-200 h-full" />
                <div style={{ width: `${drawPct}%` }} className="bg-slate-500 h-full" />
                <div style={{ width: `${blackPct}%` }} className="bg-slate-800 h-full" />
              </div>
              
              <div className="flex flex-col text-[9px] font-black w-8 text-right font-mono">
                <span className="text-muted">{(move.total).toLocaleString()}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
