import { useEffect, useRef, useState } from 'react'
import { ALERT_THRESHOLDS } from '../config/settings.js'

let alertSeq = 0

export function useAlerts(assets) {
  const [alerts, setAlerts] = useState([])
  const seen = useRef(new Set())

  useEffect(() => {
    if (!assets?.length) return
    const fired = []
    for (const a of assets) {
      if (!a.ok) continue
      const key = a.id
      const absChange = Math.abs(a.changePct)
      if (absChange >= ALERT_THRESHOLDS.changeAbsPct) {
        const id = `${key}:change`
        if (!seen.current.has(id)) {
          seen.current.add(id)
          fired.push({
            id: `alert-${alertSeq++}`,
            asset: a.symbol,
            kind: a.changePct > 0 ? 'surge' : 'drop',
            message: `${a.label} moved ${a.changePct > 0 ? '+' : ''}${a.changePct.toFixed(2)}% in 24h`,
          })
        }
      }
    }
    if (fired.length) {
      setAlerts((prev) => [...fired, ...prev].slice(0, 5))
    }
  }, [assets])

  const dismiss = (id) => setAlerts((prev) => prev.filter((a) => a.id !== id))

  return { alerts, dismiss }
}
