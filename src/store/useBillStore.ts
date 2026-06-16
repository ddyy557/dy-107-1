import { create } from 'zustand'
import { type Bill, type Category, generateId } from '@/types/bill'

const STORAGE_KEY = 'minimal-ledger-bills'

function loadBills(): Bill[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // 忽略解析错误，返回空数组
  }
  return []
}

function saveBills(bills: Bill[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bills))
}

interface BillState {
  bills: Bill[]
  addBill: (bill: Omit<Bill, 'id' | 'createdAt'>) => void
  deleteBill: (id: string) => void
  getFilteredBills: (filters: {
    dateStart?: string
    dateEnd?: string
    categories?: Category[]
    type?: 'expense' | 'income'
  }) => Bill[]
}

export const useBillStore = create<BillState>((set, get) => ({
  bills: loadBills(),

  addBill: (bill) => {
    const newBill: Bill = {
      ...bill,
      id: generateId(),
      createdAt: Date.now(),
    }
    set((state) => {
      const updated = [newBill, ...state.bills]
      saveBills(updated)
      return { bills: updated }
    })
  },

  deleteBill: (id) => {
    set((state) => {
      const updated = state.bills.filter((b) => b.id !== id)
      saveBills(updated)
      return { bills: updated }
    })
  },

  getFilteredBills: (filters) => {
    const { bills } = get()
    return bills.filter((bill) => {
      if (filters.dateStart && bill.date < filters.dateStart) return false
      if (filters.dateEnd && bill.date > filters.dateEnd) return false
      if (filters.categories && filters.categories.length > 0 && !filters.categories.includes(bill.category)) return false
      if (filters.type && bill.type !== filters.type) return false
      return true
    })
  },
}))
