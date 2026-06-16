import { type Category, CATEGORY_COLORS } from '@/types/bill'

interface Props {
  data: { category: Category; amount: number }[]
  maxAmount: number
}

export default function BarChart({ data, maxAmount }: Props) {
  if (data.length === 0) return null

  return (
    <div className="space-y-2.5">
      {data.map((item) => {
        const widthPercent = maxAmount > 0 ? (item.amount / maxAmount) * 100 : 0

        return (
          <div key={item.category} className="flex items-center gap-3">
            <span className="w-10 text-xs text-gray-500 text-right flex-shrink-0">{item.category}</span>
            <div className="flex-1 h-6 bg-[#F5F0EB] rounded-full overflow-hidden relative">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out relative"
                style={{
                  width: `${Math.max(widthPercent, 2)}%`,
                  backgroundColor: CATEGORY_COLORS[item.category],
                }}
              >
                {widthPercent > 15 && (
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-white font-medium">
                    ¥{item.amount.toFixed(0)}
                  </span>
                )}
              </div>
            </div>
            {widthPercent <= 15 && (
              <span className="text-xs text-[#2C2C2C] font-medium flex-shrink-0 w-14 text-right">
                ¥{item.amount.toFixed(0)}
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
