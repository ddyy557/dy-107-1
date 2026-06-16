export interface Bill {
  id: string
  type: 'expense' | 'income'
  amount: number
  category: Category
  note: string
  date: string
  createdAt: number
}

export type Category = '餐饮' | '交通' | '购物' | '娱乐' | '居住' | '医疗' | '教育' | '其他'

export const CATEGORIES: Category[] = ['餐饮', '交通', '购物', '娱乐', '居住', '医疗', '教育', '其他']

export const CATEGORY_COLORS: Record<Category, string> = {
  '餐饮': '#E8635A',
  '交通': '#5B8DEF',
  '购物': '#F5A623',
  '娱乐': '#9B59B6',
  '居住': '#4CAF7D',
  '医疗': '#E74C8B',
  '教育': '#3498DB',
  '其他': '#95A5A6',
}

export const EXPENSE_COLOR = '#E8635A'
export const INCOME_COLOR = '#4CAF7D'

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

export function formatAmount(amount: number, type: 'expense' | 'income'): string {
  const prefix = type === 'expense' ? '-' : '+'
  return `${prefix}¥${amount.toFixed(2)}`
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  const month = d.getMonth() + 1
  const day = d.getDate()
  const weekdays = ['日', '一', '二', '三', '四', '五', '六']
  const weekday = weekdays[d.getDay()]
  return `${month}月${day}日 周${weekday}`
}

export function getTodayStr(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function getCurrentMonthStr(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}
