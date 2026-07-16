# NOVA · Market Intelligence Dashboard — Build Plan

## Context

The workspace currently contains **only config** for a React + Vite app (`package.json`,
`vite.config.js`, `eslint.config.js`, `index.html`, `README.md`). `index.html` references
`/src/main.jsx` and a stale `lint_output.txt` references `src/App.jsx` plus
`src/components/{Intelligence,MarketCard,SplashScreen,TrendChart}.jsx` — but **there is no
`src/` directory**. The project does not build or run today.

This plan is therefore a **greenfield build** of the NOVA dashboard described in
`index.html` ("Real-time Market Intelligence Dashboard tracking Bitcoin and Gold with
AI-powered analysis"), expanded to a multi-asset, cinematic, fully-free-stack app.

### Confirmed decisions
- **Data:** Live free public APIs, no backend (browser-side polling).
- **Assets:** Multi-asset — BTC, Gold, ETH, plus S&P 500 + EUR/USD (config-driven list).
- **"AI intelligence":** On-device technical indicators computed from real price data
  (RSI, MACD, SMA/EMA, volatility, trend strength) + rule-based signal scoring. No LLM.
- **Architecture:** Feature-modular (`api/`, `lib/`, `hooks/`, `components/`, `App.jsx`).
- **UX:** Cinematic — animated SplashScreen, neon/glow dark theme, live auto-refresh,
  sparklines + full charts, watchlist, threshold-alert toasts, responsive.

## Free-stack constraints & API choices
- No paid keys, no server. All calls are client-side `fetch` with CORS-friendly free endpoints.
- **Crypto (BTC, ETH):** CoinGecko free API — `simple/price` (spot) and
  `coins/{id}/market_chart` (historical for charts/indicators). No key required; respect
  ~10–30 req/min public rate limit via polling interval + in-memory cache.
- **Gold + FX (XAU/USD, EUR/USD) and S&P 500:** free-tier endpoints without keys where
  possible (e.g. a free metals/forex API or `exchangerate.host` style feed). Degrade
  gracefully to the last good value + a "stale" badge if a request fails/rate-limits.
- Implement a **single `api/client.js`** with: per-symbol fetch, retry/backoff, cache TTL,
  and a unified `normalize()` so all assets map to `{ symbol, price, change24h, history[] }`.
- All network failures MUST be handled (try/catch, stale-data fallback, non-blocking toast).
  Never let one failed symbol crash the dashboard.

## Target file structure
```
index.html                      (exists; keep, maybe add favicon.svg)
package.json                    (exists; add deps already present; no new paid deps)
vite.config.js                  (exists; ok)
src/
  main.jsx                      entry; React 19 createRoot; mount <App/>
  App.jsx                       layout, splash gate, routes/sections, alert orchestration
  index.css                     Tailwind v4 import + theme tokens (neon palette, fonts)
  config/
    assets.js                   ASSETS list: {id, symbol, label, type, api, color}
    settings.js                 POLL_INTERVAL, ALERT_THRESHOLDS, CACHE_TTL
  api/
    client.js                   fetch + cache + retry/backoff + normalize
    coingecko.js                crypto spot + market_chart
    marketData.js               gold/fx/index feeds (free) + unified loader
  lib/
    indicators.js               pure fns: sma, ema, rsi, macd, volatility, trendStrength
    signals.js                  rule-based score -> {signal:'buy'|'hold'|'sell', reasons[]}
    format.js                   currency/percent/compact formatters
    id.js                       stable gradient id generator (NO Math.random in render)
  hooks/
    useMarketData.js            orchestrates polling all assets, returns {assets, status}
    useInterval.js              safe setInterval (clears on unmount)
    useAlerts.js                threshold detection -> toast queue
  components/
    SplashScreen.jsx            framer-motion intro; NO ref mutation during render
    Header.jsx                  title, live clock, global status, refresh control
    MarketCard.jsx              price, change, sparkline, signal badge; uses symbol prop
    Sparkline.jsx               tiny inline SVG trend line
    TrendChart.jsx              recharts area/line; stable gradientId via useId()
    Intelligence.jsx            per-asset + aggregate AI-insight panel (indicators+signals)
    Watchlist.jsx               toggle/pin assets, quick stats
    AlertToast.jsx              framer-motion toast for threshold breaches
    StatusBar.jsx               connection/last-updated/stale indicators
```

## Lint / correctness requirements (fix original anti-patterns)
- **`SplashScreen.jsx`:** do NOT assign a ref during render. Use `useEffect` to sync
  `onCompleteRef.current = onComplete`, or pass the callback directly into the effect.
- **`TrendChart.jsx`:** remove `Math.random()` during render. Use React `useId()` for the
  SVG gradient `id` (stable across renders, SSR-safe).
- **Unused `motion` imports** in App/Intelligence/MarketCard/SplashScreen: import `motion`
  only where actually used, or use it.
- **Unused `symbol` prop** in MarketCard: use it (label/badge) or remove it.
- Target: `npm run lint` exits 0. Keep `no-unused-vars` strict rule.

## Implementation order (task list)
1. **Scaffold:** create `src/main.jsx`, `src/index.css` (Tailwind v4 `@import "tailwindcss";`
   + neon theme tokens, Inter/Playfair fonts already linked in `index.html`), `src/App.jsx`
   minimal shell that renders without crashing.
2. **Config:** `config/assets.js` (BTC, ETH, Gold, S&P 500, EUR/USD), `config/settings.js`.
3. **API layer:** `api/client.js` (cache + retry + normalize), `api/coingecko.js`,
   `api/marketData.js`. Verify with a quick `node`/browser fetch smoke test per symbol.
4. **Lib:** `indicators.js` (pure, unit-testable), `signals.js`, `format.js`, `id.js`.
5. **Hooks:** `useInterval.js`, `useMarketData.js` (polls all assets, exposes loading/
   error/stale per asset), `useAlerts.js`.
6. **Components:** build SplashScreen, Header, MarketCard+Sparkline, TrendChart,
   Intelligence, Watchlist, AlertToast, StatusBar — matching the cinematic neon design.
7. **Wire App:** splash gate -> dashboard grid -> intelligence panel -> alerts/toasts.
8. **Lint & build:** `npm run lint` clean, `npm run build` succeeds.

## Risks / edge cases
- **CORS / rate limits:** public free APIs may block or throttle. Mitigation: cache TTL,
  exponential backoff, stale fallback, per-asset status, and a clearly documented free
  endpoint list that the user can swap in `config/assets.js`.
- **Gold/S&P/EUR free feeds without keys are the weakest link.** Pick the most reliable
  keyless feed; if none is reliably keyless, fall back that symbol to a clearly-labeled
  simulated series rather than breaking the app.
- **React 19 + recharts/framer-motion compatibility:** pin to versions already in
  `package.json` (recharts ^3.8.1, framer-motion ^12.38.0). Verify build.
- **No secrets:** never hardcode keys; if a keyed free tier is needed it must come from
  `import.meta.env` and remain optional.

## Validation plan
- `npm install` then `npm run lint` → 0 errors.
- `npm run build` → succeeds, emits `dist/`.
- `npm run dev` → dashboard loads: splash plays, cards populate from live APIs (or stale
  badge if offline), charts render, indicators/signals compute, threshold alert fires on a
  simulated breach (temporarily lower threshold to test), no console errors.
- Manual check each original lint error is gone (no ref-during-render, no Math.random in
  render, no unused imports/props).

## Open questions / out of scope
- Exact free endpoint for Gold/S&P/EUR/USD will be finalized at implementation time against
  currently-available keyless APIs; design assumes a swappable `api/` module either way.
- No backend, no auth, no persistence beyond in-memory cache (refresh resets). Out of scope.
- No real LLM. Out of scope per decision.
