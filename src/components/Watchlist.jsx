import { Star } from 'lucide-react'
import { formatPrice } from '../lib/format.js'

export default function Watchlist({ assets, visible, onToggle, onSelect, active }) {
  return (
    <section className="rounded-2xl border border-nova-border bg-nova-panel/70 p-4 backdrop-blur">
      <h2 className="mb-3 text-xs uppercase tracking-wider text-nova-muted">
        Watchlist
      </h2>
      <ul className="space-y-1">
        {assets.map((a) => {
          const isVisible = visible.includes(a.id)
          return (
            <li key={a.id}>
              <div
                className={`flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 transition-colors ${
                  active === a.id ? 'bg-nova-panel-2' : 'hover:bg-nova-panel-2/50'
                }`}
                onClick={() => onSelect?.(a.id)}
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onToggle?.(a.id)
                    }}
                    className={`transition-colors ${
                      isVisible ? 'text-nova-gold' : 'text-nova-border hover:text-nova-muted'
                    }`}
                    aria-label={isVisible ? 'Hide asset' : 'Show asset'}
                  >
                    <Star size={14} fill={isVisible ? 'currentColor' : 'none'} />
                  </button>
                  <span className="font-semibold">{a.symbol}</span>
                </div>
                <span className="tabular-nums text-sm text-nova-muted">
                  {a.ok ? formatPrice(a.price) : '—'}
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
