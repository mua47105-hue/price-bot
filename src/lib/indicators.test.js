import { describe, expect, it } from 'vitest'
import { sma, ema, rsi, macd, volatility, trendStrength } from '../lib/indicators.js'

describe('sma', () => {
  it('returns empty when series shorter than period', () => {
    expect(sma([1, 2], 3)).toEqual([])
  })
  it('computes simple moving average', () => {
    expect(sma([1, 2, 3, 4], 2)).toEqual([1.5, 2.5, 3.5])
  })
})

describe('ema', () => {
  it('seeds with first value', () => {
    const out = ema([2, 4], 2)
    expect(out[0]).toBe(2)
    expect(out[1]).toBeGreaterThan(2)
  })
})

describe('rsi', () => {
  it('returns null when insufficient data', () => {
    expect(rsi([1, 2], 14)).toBeNull()
  })
  it('is bounded between 0 and 100', () => {
    const up = Array.from({ length: 30 }, (_, i) => 100 + i)
    const r = rsi(up, 14)
    expect(r).not.toBeNull()
    expect(r).toBeGreaterThanOrEqual(0)
    expect(r).toBeLessThanOrEqual(100)
  })
})

describe('macd', () => {
  it('returns macd/signal/hist numbers', () => {
    const vals = Array.from({ length: 40 }, (_, i) => 50 + Math.sin(i / 3) * 5)
    const m = macd(vals)
    expect(typeof m.macd).toBe('number')
    expect(typeof m.signal).toBe('number')
    expect(typeof m.hist).toBe('number')
  })
})

describe('volatility', () => {
  it('is zero for flat series', () => {
    expect(volatility([5, 5, 5])).toBe(0)
  })
  it('is positive for varying series', () => {
    expect(volatility([1, 2, 3, 4])).toBeGreaterThan(0)
  })
})

describe('trendStrength', () => {
  it('is 0 with no history', () => {
    expect(trendStrength([])).toBe(0)
  })
  it('is positive for uptrend', () => {
    const hist = Array.from({ length: 20 }, (_, i) => ({ p: 100 + i }))
    expect(trendStrength(hist)).toBeGreaterThan(0)
  })
})
