import { cachedFetch } from './client.js'
import { ASSET_MAP } from '../config/assets.js'
import { CHART_DAYS } from '../config/settings.js'

const BASE = 'https://api.coingecko.com/api/v3'

async function fetchSpot(ids) {
  const url =
    `${BASE}/simple/price?ids=${ids.join(',')}` +
    `&vs_currencies=usd&include_24hr_change=true`
  const data = await cachedFetch(`cg:spot:${ids.join(',')}`, url)
  return data
}

async function fetchHistory(id, days = CHART_DAYS) {
  const url =
    `${BASE}/coins/${id}/market_chart?vs_currency=usd&days=${days}`
  const data = await cachedFetch(`cg:hist:${id}:${days}`, url)
  const prices = Array.isArray(data?.prices) ? data.prices : []
  return prices.map(([t, p]) => ({ t, p }))
}

export async function fetchCrypto(asset) {
  const spot = await fetchSpot([asset.id])
  const node = spot?.[asset.id]
  if (!node) throw new Error(`No spot data for ${asset.id}`)
  const history = await fetchHistory(asset.id)
  const first = history[0]?.p ?? node.usd
  const last = history[history.length - 1]?.p ?? node.usd
  const rawChange =
    typeof node.usd_24h_change === 'number'
      ? node.usd_24h_change
      : first
        ? ((last - first) / first) * 100
        : 0
  const price = Number.isFinite(node.usd) ? node.usd : 0
  const changePct = Number.isFinite(rawChange) ? rawChange : 0
  if (!Number.isFinite(price)) throw new Error(`Invalid price for ${asset.id}`)
  return {
    id: asset.id,
    symbol: asset.symbol,
    label: asset.label,
    type: asset.type,
    price,
    changePct,
    history,
  }
}

export function isCryptoSource(asset) {
  return asset.source === 'coingecko' || ASSET_MAP[asset.id]?.source === 'coingecko'
}
