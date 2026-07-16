import { describe, expect, it } from 'vitest'
import { analyze } from '../lib/signals.js'

const series = (fn, n = 30) => Array.from({ length: n }, (_, i) => ({ p: fn(i), t: i }))

describe('analyze', () => {
  it('returns a valid signal even with no history', () => {
    const r = analyze([], 0)
    expect(['buy', 'hold', 'sell']).toContain(r.signal)
    expect(r.rsi).toBeNull()
    expect(Array.isArray(r.reasons)).toBe(true)
  })

  it('produces a bullish-leaning signal on a steep downtrend (oversold)', () => {
    const history = series((i) => 100 - i * 2)
    const r = analyze(history, 0)
    expect(r.rsi).not.toBeNull()
    expect(r.rsi).toBeLessThan(35)
    expect(r.score).toBeGreaterThan(0)
    expect(r.signal).toBe('buy')
  })

  it('produces a bearish-leaning signal on a steep uptrend (overbought)', () => {
    const history = series((i) => 100 + i * 2)
    const r = analyze(history, 0)
    expect(r.rsi).toBeGreaterThan(65)
    expect(r.score).toBeLessThan(0)
    expect(r.signal).toBe('sell')
  })

  it('attaches human-readable reasons', () => {
    const history = series((i) => 100 + Math.sin(i) * 3)
    const r = analyze(history, 1)
    expect(r.reasons.length).toBeGreaterThan(0)
  })

  it('respects the 24h change contribution', () => {
    const history = series((i) => 100 + i)
    const flat = analyze(history, 0)
    const up = analyze(history, 4)
    expect(up.score).toBeGreaterThan(flat.score)
  })
})
