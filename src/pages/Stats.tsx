import { useMemo, useState } from 'react'
import { useBillStore } from '@/store/useBillStore'
import { type Category } from '@/types/bill'
import DonutChart from '@/components/DonutChart'
import BarChart from '@/components/BarChart'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Stats() {
  const bills = useBillStore((s) => s.bills)
  const [monthOffset, setMonthOffset] = useState(0)

  const viewMonth = useMemo(() => {
    const d = new Date()
    d.setMonth(d.getMonth() + monthOffset, 1)
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
  }, [monthOffset])

  const viewMonthLabel = useMemo(() => {
    const d = new Date()
    d.setMonth(d.getMonth() + monthOffset, 1)
    return `${d.getFullYear()}年${d.getMonth() + 1}月`
  }, [monthOffset])

  const monthBills = useMemo(() => bills.filter((b) => b.date.startsWith(viewMonth)), [bills, viewMonth])

  const monthExpense = monthBills.filter((b) => b.type === 'expense').reduce((s, b) => s + b.amount, 0)
  const monthIncome = monthBills.filter((b) => b.type === 'income').reduce((s, b) => s + b.amount, 0)
  const balance = monthIncome - monthExpense

  const expenseByCategory = useMemo(() => {
    const map: Partial<Record<Category, number>> = {}
    for (const bill of monthBills) {
      if (bill.type === 'expense') {
        map[bill.category] = (map[bill.category] || 0) + bill.amount
      }
    }
    return (Object.entries(map) as [Category, number][])
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount)
  }, [monthBills])

  const incomeByCategory = useMemo(() => {
    const map: Partial<Record<Category, number>> = {}
    for (const bill of monthBills) {
      if (bill.type === 'income') {
        map[bill.category] = (map[bill.category] || 0) + bill.amount
      }
    }
    return (Object.entries(map) as [Category, number][])
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount)
  }, [monthBills])

  const maxExpense = Math.max(...expenseByCategory.map((d) => d.amount), 0)
  const maxIncome = Math.max(...incomeByCategory.map((d) => d.amount), 0)

  return (
    <div className="space-y-4 pb-4">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setMonthOffset((o) => o - 1)}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)] text-gray-500 hover:text-[#2C2C2C] transition-colors"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="text-sm font-medium text-[#2C2C2C]">{viewMonthLabel}</span>
        <button
          onClick={() => setMonthOffset((o) => Math.min(o + 1, 0))}
          disabled={monthOffset >= 0}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)] text-gray-500 hover:text-[#2C2C2C] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white rounded-2xl p-3 text-center shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="text-xs text-gray-400 mb-1">收入</div>
          <div className="text-base font-bold text-[#4CAF7D] tabular-nums">¥{monthIncome.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-2xl p-3 text-center shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="text-xs text-gray-400 mb-1">支出</div>
          <div className="text-base font-bold text-[#E8635A] tabular-nums">¥{monthExpense.toFixed(2)}</div>
        </div>
        <div className="bg-white rounded-2xl p-3 text-center shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="text-xs text-gray-400 mb-1">结余</div>
          <div className={`text-base font-bold tabular-nums ${balance >= 0 ? 'text-[#4CAF7D]' : 'text-[#E8635A]'}`}>
            ¥{balance.toFixed(2)}
          </div>
        </div>
      </div>

      {expenseByCategory.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="text-sm font-medium text-[#2C2C2C] mb-4">支出分类占比</div>
          <DonutChart data={expenseByCategory} total={monthExpense} />
        </div>
      )}

      {expenseByCategory.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="text-sm font-medium text-[#2C2C2C] mb-4">支出分类对比</div>
          <BarChart data={expenseByCategory} maxAmount={maxExpense} />
        </div>
      )}

      {incomeByCategory.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="text-sm font-medium text-[#2C2C2C] mb-4">收入分类对比</div>
          <BarChart data={incomeByCategory} maxAmount={maxIncome} />
        </div>
      )}

      {monthBills.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
          <div className="text-4xl mb-3">📭</div>
          <div className="text-sm">本月暂无记录</div>
        </div>
      )}
    </div>
  )
}
