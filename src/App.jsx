import { useMemo, useState } from 'react'
import SplashScreen from './components/SplashScreen.jsx'
import Header from './components/Header.jsx'
import MarketCard from './components/MarketCard.jsx'
import Intelligence from './components/Intelligence.jsx'
import Watchlist from './components/Watchlist.jsx'
import AlertToast from './components/AlertToast.jsx'
import StatusBar from './components/StatusBar.jsx'
import { useMarketData } from './hooks/useMarketData.js'
import { useAlerts } from './hooks/useAlerts.js'
import { analyze } from './lib/signals.js'
import { DEFAULT_VISIBLE } from './config/settings.js'

export default function App() {
  const [booted, setBooted] = useState(false)
  const [activeId, setActiveId] = useState(null)
  const [visible, setVisible] = useState(DEFAULT_VISIBLE)

  const { assets, status, lastUpdated, loading, refresh } = useMarketData()
  const { alerts, dismiss } = useAlerts(assets)

  const signals = useMemo(() => {
    const map = {}
    for (const a of assets) {
      map[a.id] = analyze(a.history, a.changePct)
    }
    return map
  }, [assets])

  const shown = useMemo(
    () => assets.filter((a) => visible.includes(a.id)),
    [assets, visible],
  )

  const active = useMemo(() => {
    if (activeId) return assets.find((a) => a.id === activeId) ?? null
    return shown[0] ?? null
  }, [activeId, assets, shown])

  const toggleVisible = (id) =>
    setVisible((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )

  return (
    <div className="min-h-screen nova-grid">
      {!booted && <SplashScreen onComplete={() => setBooted(true)} />}

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <Header
          status={status}
          lastUpdated={lastUpdated}
          onRefresh={refresh}
          loading={loading}
        />

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
          <div className="space-y-6">
            <section>
              <h2 className="mb-3 text-xs uppercase tracking-wider text-nova-muted">
                Markets
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {shown.map((a) => (
                  <MarketCard
                    key={a.id}
                    asset={a}
                    signal={signals[a.id]}
                    active={active?.id === a.id}
                    onSelect={setActiveId}
                  />
                ))}
                {shown.length === 0 && (
                  <p className="col-span-full text-sm text-nova-muted">
                    No assets selected. Enable some from the watchlist.
                  </p>
                )}
              </div>
            </section>

            <Intelligence asset={active} signal={active ? signals[active.id] : null} />
          </div>

          <aside className="space-y-6">
            <Watchlist
              assets={assets}
              visible={visible}
              onToggle={toggleVisible}
              onSelect={setActiveId}
              active={active?.id}
            />
          </aside>
        </div>

        <StatusBar assets={assets} />
      </div>

      <AlertToast alerts={alerts} onDismiss={dismiss} />
    </div>
  )
}
