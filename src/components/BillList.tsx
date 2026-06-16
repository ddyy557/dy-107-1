import { useMemo } from 'react'
import { useBillStore } from '@/store/useBillStore'
import { type Bill, type Category, formatAmount, formatDate, CATEGORY_COLORS } from '@/types/bill'
import { UtensilsCrossed, Car, ShoppingBag, Gamepad2, Home, Heart, GraduationCap, MoreHorizontal, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const CATEGORY_ICONS: Record<Category, React.ReactNode> = {
  '餐饮': <UtensilsCrossed size={16} />,
  '交通': <Car size={16} />,
  '购物': <ShoppingBag size={16} />,
  '娱乐': <Gamepad2 size={16} />,
  '居住': <Home size={16} />,
  '医疗': <Heart size={16} />,
  '教育': <GraduationCap size={16} />,
  '其他': <MoreHorizontal size={16} />,
}

interface Props {
  filters: {
    dateStart?: string
    dateEnd?: string
    categories?: Category[]
    type?: 'expense' | 'income'
  }
}

function groupByDate(bills: Bill[]): Record<string, Bill[]> {
  const groups: Record<string, Bill[]> = {}
  for (const bill of bills) {
    if (!groups[bill.date]) groups[bill.date] = []
    groups[bill.date].push(bill)
  }
  return groups
}

export default function BillList({ filters }: Props) {
  const allBills = useBillStore((s) => s.bills)
  const deleteBill = useBillStore((s) => s.deleteBill)

  const bills = useMemo(() => {
    return allBills.filter((bill) => {
      if (filters.dateStart && bill.date < filters.dateStart) return false
      if (filters.dateEnd && bill.date > filters.dateEnd) return false
      if (filters.categories && filters.categories.length > 0 && !filters.categories.includes(bill.category)) return false
      if (filters.type && bill.type !== filters.type) return false
      return true
    })
  }, [allBills, filters.dateStart, filters.dateEnd, filters.categories, filters.type])

  const sortedBills = useMemo(() => {
    return [...bills].sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date)
      return b.createdAt - a.createdAt
    })
  }, [bills])

  const grouped = useMemo(() => groupByDate(sortedBills), [sortedBills])

  const dates = Object.keys(grouped).sort((a, b) => b.localeCompare(a))

  if (dates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <div className="text-4xl mb-3">📝</div>
        <div className="text-sm">还没有记录，记一笔吧</div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {dates.map((date) => {
        const dayBills = grouped[date]
        const dayExpense = dayBills.filter((b) => b.type === 'expense').reduce((s, b) => s + b.amount, 0)
        const dayIncome = dayBills.filter((b) => b.type === 'income').reduce((s, b) => s + b.amount, 0)

        return (
          <div key={date} className="bg-white rounded-2xl overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#FDFBF8] border-b border-[#F0EBE4]">
              <span className="text-xs font-medium text-[#2C2C2C]">{formatDate(date)}</span>
              <div className="flex items-center gap-3 text-xs">
                {dayExpense > 0 && <span className="text-[#E8635A]">支 ¥{dayExpense.toFixed(2)}</span>}
                {dayIncome > 0 && <span className="text-[#4CAF7D]">收 ¥{dayIncome.toFixed(2)}</span>}
              </div>
            </div>
            <div>
              {dayBills.map((bill) => (
                <div
                  key={bill.id}
                  className="group flex items-center gap-3 px-4 py-3 hover:bg-[#FDFBF8] transition-colors duration-150"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white flex-shrink-0"
                    style={{ backgroundColor: CATEGORY_COLORS[bill.category] }}
                  >
                    {CATEGORY_ICONS[bill.category]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-[#2C2C2C] truncate">{bill.note}</div>
                    <div className="text-xs text-gray-400">{bill.category}</div>
                  </div>
                  <div className="text-right flex items-center gap-2">
                    <span
                      className={cn(
                        'text-sm font-medium tabular-nums',
                        bill.type === 'expense' ? 'text-[#E8635A]' : 'text-[#4CAF7D]'
                      )}
                    >
                      {formatAmount(bill.amount, bill.type)}
                    </span>
                    <button
                      onClick={() => deleteBill(bill.id)}
                      className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-[#E8635A] transition-all duration-150 p-0.5"
                      title="删除"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
