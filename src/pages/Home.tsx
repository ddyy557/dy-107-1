import { useState } from 'react'
import BillInput from '@/components/BillInput'
import BillList from '@/components/BillList'
import FilterBar from '@/components/FilterBar'
import { useBillStore } from '@/store/useBillStore'
import { type Category, getCurrentMonthStr } from '@/types/bill'

export default function Home() {
  const [filters, setFilters] = useState<{
    dateStart?: string
    dateEnd?: string
    categories?: Category[]
  }>({})

  const bills = useBillStore((s) => s.bills)

  const todayStr = new Date().toISOString().slice(0, 10)
  const todayBills = bills.filter((b) => b.date === todayStr)
  const todayExpense = todayBills.filter((b) => b.type === 'expense').reduce((s, b) => s + b.amount, 0)
  const todayIncome = todayBills.filter((b) => b.type === 'income').reduce((s, b) => s + b.amount, 0)

  const currentMonth = getCurrentMonthStr()
  const monthBills = bills.filter((b) => b.date.startsWith(currentMonth))
  const monthExpense = monthBills.filter((b) => b.type === 'expense').reduce((s, b) => s + b.amount, 0)
  const monthIncome = monthBills.filter((b) => b.type === 'income').reduce((s, b) => s + b.amount, 0)

  return (
    <div className="space-y-4 pb-4">
      <div className="flex items-center justify-between px-1">
        <div className="text-xs text-gray-400">
          今日 <span className="text-[#E8635A] font-medium">-{todayExpense.toFixed(2)}</span>
          {todayIncome > 0 && <span className="text-[#4CAF7D] font-medium ml-2">+{todayIncome.toFixed(2)}</span>}
        </div>
        <div className="text-xs text-gray-400">
          本月 <span className="text-[#E8635A] font-medium">-{monthExpense.toFixed(2)}</span>
          {monthIncome > 0 && <span className="text-[#4CAF7D] font-medium ml-2">+{monthIncome.toFixed(2)}</span>}
        </div>
      </div>

      <BillInput />
      <FilterBar filters={filters} onFiltersChange={setFilters} />
      <BillList filters={filters} />
    </div>
  )
}
