import { rsi, macd, sma, volatility, trendStrength } from './indicators.js'

export function analyze(history, changePct = 0) {
  const prices = (history ?? []).map((h) => h.p)
  const r = rsi(prices, 14)
  const m = macd(prices)
  const sma20 = sma(prices, Math.min(20, prices.length || 1))
  const lastSma = sma20[sma20.length - 1]
  const lastPrice = prices[prices.length - 1]
  const vol = volatility(prices)
  const trend = trendStrength(history)

  const reasons = []
  let score = 0

  if (r != null) {
    if (r < 30) {
      score += 1.5
      reasons.push(`RSI ${r.toFixed(1)} — oversold`)
    } else if (r > 70) {
      score -= 1.5
      reasons.push(`RSI ${r.toFixed(1)} — overbought`)
    } else {
      reasons.push(`RSI ${r.toFixed(1)} — neutral`)
    }
  }

  if (m.macd > m.signal) {
    score += 0.5
    reasons.push('MACD above signal — momentum up')
  } else if (m.macd < m.signal) {
    score -= 0.5
    reasons.push('MACD below signal — momentum down')
  }

  if (lastPrice && lastSma) {
    if (lastPrice > lastSma) {
      score += 0.25
      reasons.push('Price above SMA20')
    } else {
      score -= 0.25
      reasons.push('Price below SMA20')
    }
  }

  if (changePct > 1.5) {
    score += 0.5
    reasons.push(`+${changePct.toFixed(1)}% 24h`)
  } else if (changePct < -1.5) {
    score -= 0.5
    reasons.push(`${changePct.toFixed(1)}% 24h`)
  }

  const signal =
    score >= 0.5 ? 'buy' : score <= -0.5 ? 'sell' : 'hold'

  return {
    rsi: r,
    macd: m,
    volatility: vol,
    trendStrength: trend,
    score,
    signal,
    reasons,
  }
}
