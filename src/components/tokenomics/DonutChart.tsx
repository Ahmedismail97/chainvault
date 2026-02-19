import type { TokenomicsSlice } from '@/types'

interface DonutChartProps {
  slices: TokenomicsSlice[]
  activeSlice: number | null
  onSliceHover: (index: number | null) => void
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const angle = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: cx + r * Math.cos(angle),
    y: cy + r * Math.sin(angle),
  }
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle)
  const end = polarToCartesian(cx, cy, r, startAngle)
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1'
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`
}

export default function DonutChart({ slices, activeSlice, onSliceHover }: DonutChartProps) {
  const cx = 160
  const cy = 160
  const outerR = 130
  const innerR = 80
  const gap = 2

  let cumAngle = 0
  const segments = slices.map((slice, i) => {
    const angle = (slice.percentage / 100) * 360
    const startAngle = cumAngle + gap / 2
    const endAngle = cumAngle + angle - gap / 2
    cumAngle += angle

    const outerPath = describeArc(cx, cy, outerR, startAngle, endAngle)
    const innerStart = polarToCartesian(cx, cy, innerR, endAngle)
    const innerEnd = polarToCartesian(cx, cy, innerR, startAngle)
    const largeArc = angle - gap <= 180 ? '0' : '1'

    const fullPath =
      outerPath +
      ` L ${innerStart.x} ${innerStart.y}` +
      ` A ${innerR} ${innerR} 0 ${largeArc} 1 ${innerEnd.x} ${innerEnd.y}` +
      ' Z'

    return { ...slice, path: fullPath, index: i }
  })

  const active = activeSlice !== null ? slices[activeSlice] : null

  return (
    <div className="relative">
      <svg
        width="320"
        height="320"
        viewBox="0 0 320 320"
        className="overflow-visible"
      >
        {segments.map((seg) => (
          <path
            key={seg.label}
            d={seg.path}
            fill={seg.color}
            opacity={activeSlice === null || activeSlice === seg.index ? 1 : 0.3}
            className="cursor-pointer transition-opacity duration-200"
            onMouseEnter={() => onSliceHover(seg.index)}
            onMouseLeave={() => onSliceHover(null)}
            style={{
              filter:
                activeSlice === seg.index
                  ? `drop-shadow(0 0 8px ${seg.color})`
                  : 'none',
              transform: activeSlice === seg.index ? 'scale(1.03)' : 'scale(1)',
              transformOrigin: `${cx}px ${cy}px`,
              transition: 'all 0.2s ease',
            }}
          />
        ))}

        {/* Center content */}
        <text
          x={cx}
          y={cy - 12}
          textAnchor="middle"
          className="fill-white font-black"
          fontSize="22"
          fontWeight="900"
          fontFamily="system-ui"
        >
          {active ? `${active.percentage}%` : 'CVT'}
        </text>
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          fill="#71717a"
          fontSize="11"
          fontFamily="system-ui"
        >
          {active ? active.label : 'Token Allocation'}
        </text>

        {/* Center ring */}
        <circle
          cx={cx}
          cy={cy}
          r={innerR - 6}
          fill="none"
          stroke="rgba(6,182,212,0.1)"
          strokeWidth="1"
        />
      </svg>
    </div>
  )
}
