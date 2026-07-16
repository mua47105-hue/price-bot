import { motion } from 'framer-motion'
import { Brain } from 'lucide-react'
import TrendChart from './TrendChart.jsx'
import { formatPrice, formatPct } from '../lib/format.js'

const SIGNAL_LABEL = {
  buy: 'Bullish Bias',
  sell: 'Bearish Bias',
  hold: 'Neutral',
}

export default function Intelligence({ asset, signal }) {
  if (!asset) return null
  const { label, price, changePct, color, history } = asset
  const s = signal ?? {}

  return (
    <motion.section
      key={asset.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl border border-nova-border bg-nova-panel/70 p-5 backdrop-blur"
    >
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="text-nova-cyan" size={18} />
          <h2 className="font-display text-lg font-semibold">
            {label} <span className="text-nova-muted">Intelligence</span>
          </h2>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold tabular-nums">{formatPrice(price)}</div>
          <div
            className={`text-sm font-medium ${
              changePct >= 0 ? 'text-nova-emerald' : 'text-nova-rose'
            }`}
          >
            {formatPct(changePct)}
          </div>
        </div>
      </header>

      <div className="mt-4">
        <TrendChart data={history} color={color} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Metric label="RSI (14)" value={s.rsi != null ? s.rsi.toFixed(1) : '—'} />
        <Metric label="MACD" value={s.macd != null ? s.macd.toFixed(2) : '—'} />
        <Metric
          label="Volatility"
          value={s.volatility != null ? `${(s.volatility * 100).toFixed(2)}%` : '—'}
        />
        <Metric
          label="Trend"
          value={s.trendStrength != null ? s.trendStrength.toFixed(2) : '—'}
        />
      </div>

      <div className="mt-4 rounded-xl border border-nova-border bg-nova-panel-2/60 p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-wider text-nova-muted">
            Signal
          </span>
          <span className="text-sm font-semibold text-nova-text">
            {SIGNAL_LABEL[s.signal] ?? '—'}
          </span>
        </div>
        <ul className="mt-2 space-y-1 text-sm text-nova-muted">
          {(s.reasons ?? []).map((r, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-nova-cyan" />
              {r}
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  )
}

function Metric({ label, value }) {
  return (
    <div className="rounded-xl border border-nova-border bg-nova-panel-2/60 p-3">
      <div className="text-[10px] uppercase tracking-wider text-nova-muted">
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold tabular-nums">{value}</div>
    </div>
  )
}
