const CURRENCY_SYMBOLS = {
  usd: '$',
  eur: '€',
  gbp: '£',
}

export function formatPrice(value, currency = 'usd') {
  if (value == null || Number.isNaN(value)) return '—'
  const sym = CURRENCY_SYMBOLS[currency] ?? ''
  if (value >= 1000) {
    return sym + value.toLocaleString('en-US', { maximumFractionDigits: 0 })
  }
  if (value >= 1) {
    return sym + value.toLocaleString('en-US', { maximumFractionDigits: 2 })
  }
  return sym + value.toLocaleString('en-US', { maximumFractionDigits: 4 })
}

export function formatPct(value) {
  if (value == null || Number.isNaN(value)) return '—'
  const sign = value > 0 ? '+' : ''
  return `${sign}${value.toFixed(2)}%`
}

export function formatCompact(value) {
  if (value == null || Number.isNaN(value)) return '—'
  return Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)
}

export function formatTime(ts) {
  if (!ts) return '—'
  return new Date(ts).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}
