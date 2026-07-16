import { RefreshCw, Wifi, WifiOff } from 'lucide-react'
import { formatTime } from '../lib/format.js'

export default function Header({ status, lastUpdated, onRefresh, loading }) {
  const live = status === 'live'
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-nova-border pb-4">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          NO<span className="text-nova-cyan">VA</span>
        </h1>
        <p className="text-xs uppercase tracking-[0.3em] text-nova-muted">
          Market Intelligence
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-full border border-nova-border bg-nova-panel/70 px-3 py-1.5 text-xs">
          {live ? (
            <Wifi size={14} className="text-nova-emerald" />
          ) : (
            <WifiOff size={14} className="text-nova-rose" />
          )}
          <span className={live ? 'text-nova-emerald' : 'text-nova-rose'}>
            {status === 'loading' ? 'Connecting…' : live ? 'Live' : 'Degraded'}
          </span>
          <span className="text-nova-muted">
            · {formatTime(lastUpdated)}
          </span>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="flex items-center gap-2 rounded-full border border-nova-border bg-nova-panel/70 px-3 py-1.5 text-xs text-nova-text transition-colors hover:border-nova-cyan/40 disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>
    </header>
  )
}
