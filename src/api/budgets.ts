import client from './client'
import type { Budget, BudgetPayload } from '@/types'

export const budgetsApi = {
  async getAll(month?: string): Promise<Budget[]> {
    const params: Record<string, string> = {}
    if (month) {
      params.month = month
    }
    const { data } = await client.get<Budget[]>('/budgets', { params })
    return data
  },

  async create(budget: BudgetPayload): Promise<Budget> {
    const { data } = await client.post<Budget>('/budgets', { ...budget, spent: 0 })
    return data
  },

  async update(id: number, budget: Partial<Budget>): Promise<Budget> {
    const { data } = await client.put<Budget>(`/budgets/${id}`, budget)
    return data
  },

  async delete(id: number): Promise<void> {
    await client.delete(`/budgets/${id}`)
  },
}
