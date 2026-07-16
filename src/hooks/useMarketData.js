import { useCallback, useEffect, useState } from 'react'
import { ASSETS } from '../config/assets.js'
import { POLL_INTERVAL } from '../config/settings.js'
import { fetchAll } from '../api/marketData.js'
import { useInterval } from './useInterval.js'

export function useMarketData() {
  const [assets, setAssets] = useState([])
  const [status, setStatus] = useState('loading')
  const [lastUpdated, setLastUpdated] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setStatus('loading')
    try {
      const results = await fetchAll(ASSETS)
      setAssets(results)
      setLastUpdated(Date.now())
      setStatus(results.some((r) => r.ok) ? 'live' : 'error')
    } catch {
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  useInterval(load, POLL_INTERVAL)

  return { assets, status, lastUpdated, loading, refresh: load }
}
