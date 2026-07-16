import { AnimatePresence, motion } from 'framer-motion'
import { TrendingDown, TrendingUp, X } from 'lucide-react'

export default function AlertToast({ alerts, onDismiss }) {
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 flex w-72 flex-col gap-2">
      <AnimatePresence>
        {alerts.map((a) => {
          const surge = a.kind === 'surge'
          return (
            <motion.div
              key={a.id}
              layout
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border p-3 backdrop-blur ${
                surge
                  ? 'border-nova-emerald/40 bg-nova-emerald/10'
                  : 'border-nova-rose/40 bg-nova-rose/10'
              }`}
            >
              <div className={surge ? 'text-nova-emerald' : 'text-nova-rose'}>
                {surge ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold">{a.asset}</div>
                <div className="text-xs text-nova-muted">{a.message}</div>
              </div>
              <button
                type="button"
                onClick={() => onDismiss?.(a.id)}
                className="text-nova-muted hover:text-nova-text"
                aria-label="Dismiss"
              >
                <X size={14} />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
