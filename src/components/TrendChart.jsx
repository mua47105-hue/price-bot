import { useId } from 'react'
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatPrice, formatTime } from '../lib/format.js'

export default function TrendChart({ data = [], color = '#2dd4ff' }) {
  const gradientId = useId()

  if (!data.length) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-nova-muted">
        No chart data
      </div>
    )
  }

  const chartData = data.map((d) => ({ t: d.t, p: d.p }))

  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.45} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="t"
          hide
          tickFormatter={(t) => formatTime(t)}
        />
        <YAxis domain={['auto', 'auto']} hide />
        <Tooltip
          contentStyle={{
            background: '#0b0e16',
            border: '1px solid #1c2230',
            borderRadius: 10,
            fontSize: 12,
          }}
          labelStyle={{ color: '#8a93a6' }}
          itemStyle={{ color }}
          labelFormatter={(t) => formatTime(t)}
          formatter={(v) => [formatPrice(v), 'Price']}
        />
        <Area
          type="monotone"
          dataKey="p"
          stroke={color}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
