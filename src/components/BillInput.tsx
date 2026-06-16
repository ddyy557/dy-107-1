import { useState } from 'react'
import { useBillStore } from '@/store/useBillStore'
import { CATEGORIES, type Category, getTodayStr } from '@/types/bill'
import { UtensilsCrossed, Car, ShoppingBag, Gamepad2, Home, Heart, GraduationCap, MoreHorizontal, ArrowDownCircle, ArrowUpCircle } from 'lucide-react'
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

export default function BillInput() {
  const [input, setInput] = useState('')
  const [category, setCategory] = useState<Category>('餐饮')
  const [type, setType] = useState<'expense' | 'income'>('expense')
  const addBill = useBillStore((s) => s.addBill)

  const handleSubmit = () => {
    const trimmed = input.trim()
    if (!trimmed) return

    const match = trimmed.match(/^(.+?)\s+(\d+(?:\.\d+)?)$/)
    let note = trimmed
    let amount = 0

    if (match) {
      note = match[1]
      amount = parseFloat(match[2])
    } else {
      const numMatch = trimmed.match(/^(\d+(?:\.\d+)?)$/)
      if (numMatch) {
        note = category
        amount = parseFloat(numMatch[1])
      } else {
        return
      }
    }

    if (amount <= 0) return

    addBill({
      type,
      amount,
      category,
      note,
      date: getTodayStr(),
    })

    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="bg-white rounded-2xl p-4 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={() => setType('expense')}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200',
            type === 'expense'
              ? 'bg-[#E8635A]/10 text-[#E8635A] shadow-[0_1px_3px_rgba(232,99,90,0.2)]'
              : 'bg-gray-100 text-gray-400 hover:bg-gray-150'
          )}
        >
          <ArrowDownCircle size={15} />
          支出
        </button>
        <button
          onClick={() => setType('income')}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200',
            type === 'income'
              ? 'bg-[#4CAF7D]/10 text-[#4CAF7D] shadow-[0_1px_3px_rgba(76,175,125,0.2)]'
              : 'bg-gray-100 text-gray-400 hover:bg-gray-150'
          )}
        >
          <ArrowUpCircle size={15} />
          收入
        </button>
      </div>

      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="午餐 38"
          className="flex-1 bg-[#F5F0EB] rounded-xl px-4 py-2.5 text-sm text-[#2C2C2C] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E8635A]/20 transition-all"
        />
        <button
          onClick={handleSubmit}
          disabled={!input.trim()}
          className={cn(
            'px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
            input.trim()
              ? type === 'expense'
                ? 'bg-[#E8635A] text-white shadow-[0_2px_8px_rgba(232,99,90,0.3)] hover:shadow-[0_4px_12px_rgba(232,99,90,0.4)]'
                : 'bg-[#4CAF7D] text-white shadow-[0_2px_8px_rgba(76,175,125,0.3)] hover:shadow-[0_4px_12px_rgba(76,175,125,0.4)]'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          )}
        >
          记下
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              'flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200',
              category === cat
                ? type === 'expense'
                  ? 'bg-[#E8635A]/10 text-[#E8635A] shadow-[0_1px_3px_rgba(232,99,90,0.15)]'
                  : 'bg-[#4CAF7D]/10 text-[#4CAF7D] shadow-[0_1px_3px_rgba(76,175,125,0.15)]'
                : 'bg-[#F5F0EB] text-gray-500 hover:bg-[#EDE8E2]'
            )}
          >
            {CATEGORY_ICONS[cat]}
            {cat}
          </button>
        ))}
      </div>
    </div>
  )
}
