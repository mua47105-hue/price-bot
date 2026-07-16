export default function Sparkline({ data = [], color = '#2dd4ff', width = 120, height = 36 }) {
  if (!data.length) {
    return <svg width={width} height={height} />
  }
  const prices = data.map((d) => d.p)
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  const range = max - min || 1
  const stepX = width / (data.length - 1 || 1)
  const points = data
    .map((d, i) => {
      const x = i * stepX
      const y = height - ((d.p - min) / range) * (height - 4) - 2
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <svg width={width} height={height} className="overflow-visible">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}
