import client from './client'
import type { Transaction, CategorySpending, MonthlyStats } from '@/types'
import { CATEGORY_COLORS } from '@/types'

export const analyticsApi = {
  async getCategorySpending(): Promise<CategorySpending[]> {
    const { data: transactions } = await client.get<Transaction[]>('/transactions', {
      params: { type: 'expense' },
    })

    const categoryTotals: Record<string, number> = {}
    let total = 0

    for (const t of transactions) {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount
      total += t.amount
    }

    return Object.entries(categoryTotals)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: total > 0 ? Math.round((amount / total) * 100) : 0,
        color: CATEGORY_COLORS[category] || '#64748b',
      }))
      .sort((a, b) => b.amount - a.amount)
  },

  async getMonthlyStats(): Promise<MonthlyStats[]> {
    const { data: transactions } = await client.get<Transaction[]>('/transactions', {
      params: { _sort: 'date', _order: 'asc' },
    })

    const monthlyMap: Record<string, { income: number; expenses: number }> = {}

    for (const t of transactions) {
      const month = t.date.substring(0, 7) // YYYY-MM
      if (!monthlyMap[month]) {
        monthlyMap[month] = { income: 0, expenses: 0 }
      }
      if (t.type === 'income') {
        monthlyMap[month].income += t.amount
      } else {
        monthlyMap[month].expenses += t.amount
      }
    }

    return Object.entries(monthlyMap).map(([month, stats]) => ({
      month,
      ...stats,
    }))
  },

  async getDashboardStats(): Promise<{
    totalBalance: number
    totalIncome: number
    totalExpenses: number
    savingsRate: number
  }> {
    const { data: transactions } = await client.get<Transaction[]>('/transactions')

    let totalIncome = 0
    let totalExpenses = 0

    for (const t of transactions) {
      if (t.type === 'income') {
        totalIncome += t.amount
      } else {
        totalExpenses += t.amount
      }
    }

    return {
      totalBalance: totalIncome - totalExpenses,
      totalIncome,
      totalExpenses,
      savingsRate: totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0,
    }
  },
}
