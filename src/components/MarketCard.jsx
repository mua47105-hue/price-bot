import { motion } from 'framer-motion'
import Sparkline from './Sparkline.jsx'
import { formatPrice, formatPct } from '../lib/format.js'

const SIGNAL_STYLES = {
  buy: 'bg-nova-emerald/15 text-nova-emerald border-nova-emerald/30',
  sell: 'bg-nova-rose/15 text-nova-rose border-nova-rose/30',
  hold: 'bg-nova-muted/15 text-nova-muted border-nova-border',
}

export default function MarketCard({ asset, signal, onSelect, active }) {
  const { symbol, label, type, price, changePct, history, color, ok } = asset
  const up = changePct >= 0
  const signalKey = signal?.signal ?? 'hold'

  return (
    <motion.button
      type="button"
      onClick={() => onSelect?.(asset.id)}
      whileHover={{ y: -3 }}
      className={`group relative flex flex-col gap-3 rounded-2xl border bg-nova-panel/70 p-4 text-left backdrop-blur transition-colors ${
        active ? 'border-nova-cyan/50 nova-glow' : 'border-nova-border hover:border-nova-cyan/30'
      } ${ok ? '' : 'opacity-60'}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: color }}
            />
            <span className="font-semibold tracking-wide">{symbol}</span>
          </div>
          <div className="mt-0.5 text-xs text-nova-muted">{label}</div>
        </div>
        <span
          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
            SIGNAL_STYLES[signalKey]
          }`}
        >
          {signalKey}
        </span>
      </div>

      <div className="flex items-end justify-between gap-2">
        <div>
          <div className="text-2xl font-bold tabular-nums">
            {formatPrice(price)}
          </div>
          <div
            className={`text-sm font-medium tabular-nums ${
              up ? 'text-nova-emerald' : 'text-nova-rose'
            }`}
          >
            {formatPct(changePct)}
          </div>
        </div>
        <Sparkline data={history} color={up ? '#34e7a0' : '#ff4d6d'} />
      </div>

      <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-nova-muted">
        <span>{type}</span>
        {!ok && <span className="text-nova-rose">offline</span>}
      </div>
    </motion.button>
  )
}
