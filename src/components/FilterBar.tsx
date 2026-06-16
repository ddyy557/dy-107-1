import { useState } from 'react'
import { CATEGORIES, type Category } from '@/types/bill'
import { Calendar, Filter, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  filters: {
    dateStart?: string
    dateEnd?: string
    categories?: Category[]
  }
  onFiltersChange: (filters: {
    dateStart?: string
    dateEnd?: string
    categories?: Category[]
  }) => void
}

export default function FilterBar({ filters, onFiltersChange }: Props) {
  const [expanded, setExpanded] = useState(false)

  const hasActiveFilters = (filters.dateStart && filters.dateStart !== '') || (filters.dateEnd && filters.dateEnd !== '') || (filters.categories && filters.categories.length > 0)

  const toggleCategory = (cat: Category) => {
    const current = filters.categories || []
    const next = current.includes(cat)
      ? current.filter((c) => c !== cat)
      : [...current, cat]
    onFiltersChange({ ...filters, categories: next.length > 0 ? next : undefined })
  }

  const clearFilters = () => {
    onFiltersChange({})
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <button
          onClick={() => setExpanded(!expanded)}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200',
            hasActiveFilters
              ? 'bg-[#E8635A]/10 text-[#E8635A]'
              : 'bg-white text-gray-500 hover:bg-[#FDFBF8] shadow-[0_1px_3px_rgba(0,0,0,0.04)]'
          )}
        >
          <Filter size={13} />
          筛选
          {hasActiveFilters && (
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8635A]" />
          )}
        </button>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 px-2 py-1.5 rounded-full text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={12} />
            清除
          </button>
        )}
      </div>

      {expanded && (
        <div className="bg-white rounded-2xl p-4 shadow-[0_1px_4px_rgba(0,0,0,0.06)] space-y-3 animate-in fade-in duration-200">
          <div>
            <div className="flex items-center gap-1.5 mb-2 text-xs font-medium text-[#2C2C2C]">
              <Calendar size={13} />
              日期范围
            </div>
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={filters.dateStart || ''}
                onChange={(e) => onFiltersChange({ ...filters, dateStart: e.target.value || undefined })}
                className="flex-1 bg-[#F5F0EB] rounded-lg px-3 py-1.5 text-xs text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#E8635A]/20"
              />
              <span className="text-xs text-gray-400">至</span>
              <input
                type="date"
                value={filters.dateEnd || ''}
                onChange={(e) => onFiltersChange({ ...filters, dateEnd: e.target.value || undefined })}
                className="flex-1 bg-[#F5F0EB] rounded-lg px-3 py-1.5 text-xs text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#E8635A]/20"
              />
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-[#2C2C2C] mb-2">分类</div>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={cn(
                    'px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-200',
                    filters.categories?.includes(cat)
                      ? 'bg-[#E8635A]/10 text-[#E8635A]'
                      : 'bg-[#F5F0EB] text-gray-500 hover:bg-[#EDE8E2]'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
