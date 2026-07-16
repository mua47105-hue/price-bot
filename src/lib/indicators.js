export function sma(values, period) {
  if (values.length < period) return []
  const out = []
  let sum = 0
  for (let i = 0; i < values.length; i++) {
    sum += values[i]
    if (i >= period) sum -= values[i - period]
    if (i >= period - 1) out.push(sum / period)
  }
  return out
}

export function ema(values, period) {
  if (values.length === 0) return []
  const k = 2 / (period + 1)
  const out = [values[0]]
  for (let i = 1; i < values.length; i++) {
    out.push(values[i] * k + out[i - 1] * (1 - k))
  }
  return out
}

export function rsi(values, period = 14) {
  if (values.length < period + 1) return null
  let gain = 0
  let loss = 0
  for (let i = 1; i <= period; i++) {
    const diff = values[i] - values[i - 1]
    if (diff >= 0) gain += diff
    else loss -= diff
  }
  let avgGain = gain / period
  let avgLoss = loss / period
  const rsis = []
  for (let i = period + 1; i < values.length; i++) {
    const diff = values[i] - values[i - 1]
    const g = diff > 0 ? diff : 0
    const l = diff < 0 ? -diff : 0
    avgGain = (avgGain * (period - 1) + g) / period
    avgLoss = (avgLoss * (period - 1) + l) / period
    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss
    rsis.push(100 - 100 / (1 + rs))
  }
  return rsis.length ? rsis[rsis.length - 1] : null
}

export function macd(values, fast = 12, slow = 26, signal = 9) {
  const emaFast = ema(values, fast)
  const emaSlow = ema(values, slow)
  const macdLine = emaFast.map((v, i) => v - emaSlow[i])
  const signalLine = ema(macdLine, signal)
  const hist = macdLine.map((v, i) => v - (signalLine[i] ?? 0))
  return {
    macd: macdLine[macdLine.length - 1] ?? 0,
    signal: signalLine[signalLine.length - 1] ?? 0,
    hist: hist[hist.length - 1] ?? 0,
  }
}

export function volatility(values) {
  if (values.length < 2) return 0
  const mean = values.reduce((a, b) => a + b, 0) / values.length
  const variance =
    values.reduce((a, b) => a + (b - mean) ** 2, 0) / values.length
  return Math.sqrt(variance) / (mean || 1)
}

export function trendStrength(history) {
  if (!history || history.length < 2) return 0
  const prices = history.map((h) => h.p)
  const first = prices[0]
  const last = prices[prices.length - 1]
  const change = first ? (last - first) / first : 0
  const up = prices.filter((p, i) => i > 0 && p >= prices[i - 1]).length
  const direction = up / (prices.length - 1)
  return Math.max(-1, Math.min(1, change * 20 + (direction - 0.5) * 0.5))
}
