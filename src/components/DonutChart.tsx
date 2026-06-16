import { useState, useMemo } from 'react'
import { type Category, CATEGORY_COLORS } from '@/types/bill'

interface Props {
  data: { category: Category; amount: number }[]
  total: number
}

export default function DonutChart({ data, total }: Props) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const { segments } = useMemo(() => {
    if (data.length === 0) return { segments: [] }
    const segments: { category: Category; amount: number; percentage: number; startAngle: number; endAngle: number }[] = []
    let currentAngle = -90

    for (const item of data) {
      const percentage = total > 0 ? (item.amount / total) * 100 : 0
      const angle = total > 0 ? (item.amount / total) * 360 : 0
      segments.push({
        category: item.category,
        amount: item.amount,
        percentage,
        startAngle: currentAngle,
        endAngle: currentAngle + angle,
      })
      currentAngle += angle
    }
    return { segments }
  }, [data, total])

  const describeArc = (startAngle: number, endAngle: number, radius: number) => {
    const start = polarToCartesian(startAngle, radius)
    const end = polarToCartesian(endAngle, radius)
    const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0
    return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`
  }

  const polarToCartesian = (angle: number, radius: number) => {
    const rad = (angle * Math.PI) / 180
    return {
      x: 100 + radius * Math.cos(rad),
      y: 100 + radius * Math.sin(rad),
    }
  }

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-gray-400">
        <div className="text-3xl mb-2">📊</div>
        <div className="text-xs">暂无支出数据</div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <svg viewBox="0 0 200 200" className="w-48 h-48">
          {segments.map((seg, i) => {
            const isHovered = hoveredIndex === i
            const outerR = isHovered ? 85 : 80
            const innerR = 52
            const gap = 1.5
            const adjustedStart = seg.startAngle + gap
            const adjustedEnd = seg.endAngle - gap
            if (adjustedEnd <= adjustedStart) return null

            return (
              <path
                key={seg.category}
                d={`${describeArc(adjustedStart, adjustedEnd, outerR)} L ${polarToCartesian(adjustedEnd, innerR).x} ${polarToCartesian(adjustedEnd, innerR).y} A ${innerR} ${innerR} 0 ${adjustedEnd - adjustedStart > 180 ? 1 : 0} 0 ${polarToCartesian(adjustedStart, innerR).x} ${polarToCartesian(adjustedStart, innerR).y} Z`}
                fill={CATEGORY_COLORS[seg.category]}
                opacity={hoveredIndex !== null && !isHovered ? 0.4 : 1}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="transition-all duration-200 cursor-pointer"
              />
            )
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-xs text-gray-400">总支出</div>
          <div className="text-lg font-bold text-[#2C2C2C]">¥{total.toFixed(0)}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 mt-4">
        {data.map((item, i) => (
          <div
            key={item.category}
            className="flex items-center gap-2 text-xs cursor-pointer"
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0 transition-opacity duration-200"
              style={{
                backgroundColor: CATEGORY_COLORS[item.category],
                opacity: hoveredIndex !== null && hoveredIndex !== i ? 0.4 : 1,
              }}
            />
            <span className="text-gray-500">{item.category}</span>
            <span className="text-[#2C2C2C] font-medium ml-auto">{total > 0 ? ((item.amount / total) * 100).toFixed(1) : '0.0'}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
