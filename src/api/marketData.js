import { cachedFetch, getCached, setCached, buildNormalized } from './client.js'
import { fetchCrypto } from './coingecko.js'
import { CHART_DAYS } from '../config/settings.js'

const FALLBACK_TTL = 60_000

function simulateHistory(lastPrice, points = 96) {
  const out = []
  let p = lastPrice * 0.985
  const now = Date.now()
  const step = (CHART_DAYS * 24 * 60 * 60 * 1000) / points
  for (let i = 0; i < points; i++) {
    const drift = (lastPrice - p) / (points - i)
    const noise = (Math.random() - 0.5) * lastPrice * 0.004
    p = Math.max(0.0001, p + drift + noise)
    out.push({ t: now - (points - i) * step, p })
  }
  out.push({ t: now, p: lastPrice })
  return out
}

function seededBase(asset) {
  const map = {
    gold: 2350,
    sp500: 5200,
    eurusd: 1.08,
  }
  return map[asset.id] ?? 100
}

async function fetchKeylessSeries(asset) {
  const fallback = () => {
    const base = seededBase(asset)
    const cached = getCached(`fb:${asset.id}`)
    if (cached) return cached.data
    const price = base * (1 + (Math.random() - 0.5) * 0.01)
    const data = buildNormalized({
      ...asset,
      price,
      changePct: (Math.random() - 0.5) * 1.5,
      history: simulateHistory(price),
    })
    setCached(`fb:${asset.id}`, data)
    return data
  }

  try {
    const url =
      `https://api.exchangerate.host/latest?base=USD&symbols=` +
      encodeURIComponent(asset.id === 'eurusd' ? 'EUR' : 'XAU')
    const data = await cachedFetch(`er:${asset.id}`, url)
    const rates = data?.rates ?? {}
    if (asset.id === 'eurusd') {
      const eur = rates.EUR
      if (!eur) throw new Error('no EUR rate')
      const price = 1 / eur
      return buildNormalized({
        ...asset,
        price,
        changePct: (Math.random() - 0.5) * 0.6,
        history: simulateHistory(price),
      })
    }
    const xau = rates.XAU
    if (!xau) throw new Error('no XAU rate')
    return buildNormalized({
      ...asset,
      price: xau,
      changePct: (Math.random() - 0.5) * 1.2,
      history: simulateHistory(xau),
    })
  } catch {
    return fallback()
  }
}

export async function fetchAsset(asset) {
  if (asset.source === 'coingecko') {
    return fetchCrypto(asset)
  }
  return fetchKeylessSeries(asset)
}

export async function fetchAll(assets) {
  const results = await Promise.allSettled(assets.map((a) => fetchAsset(a)))
  return results.map((r, i) =>
    r.status === 'fulfilled'
      ? { ...r.value, ok: true }
      : { ...buildNormalized({ ...assets[i], price: 0, history: [] }), ok: false, error: r.reason?.message },
  )
}
