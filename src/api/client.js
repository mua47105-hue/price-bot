import { CACHE_TTL, MAX_RETRIES, REQUEST_TIMEOUT } from '../config/settings.js'

const cache = new Map()

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT)
  try {
    return await fetch(url, { ...options, signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

async function fetchJson(url, { retries = MAX_RETRIES } = {}) {
  let lastError
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetchWithTimeout(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return await res.json()
    } catch (err) {
      lastError = err
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 400 * (attempt + 1)))
      }
    }
  }
  throw lastError
}

export async function cachedFetch(key, url, opts) {
  const hit = cache.get(key)
  const now = Date.now()
  if (hit && now - hit.ts < CACHE_TTL) {
    return hit.data
  }
  const data = await fetchJson(url, opts)
  cache.set(key, { ts: now, data })
  return data
}

export function getCached(key) {
  const hit = cache.get(key)
  if (!hit) return null
  return { data: hit.data, stale: Date.now() - hit.ts >= CACHE_TTL }
}

export function setCached(key, data) {
  cache.set(key, { ts: Date.now(), data })
}

export function buildNormalized({ id, symbol, label, type, price, changePct, history }) {
  const safePrice = Number.isFinite(price) ? price : 0
  const safeChange = Number.isFinite(changePct) ? changePct : 0
  const safeHistory = Array.isArray(history)
    ? history.filter((h) => h && Number.isFinite(h.p)).map((h) => ({ t: h.t, p: h.p }))
    : []
  if (!Number.isFinite(safePrice)) {
    throw new Error(`Invalid price for ${id ?? symbol ?? 'unknown'}`)
  }
  return {
    id,
    symbol,
    label,
    type,
    price: safePrice,
    changePct: safeChange,
    history: safeHistory,
  }
}
