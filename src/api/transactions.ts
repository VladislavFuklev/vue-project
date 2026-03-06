import client from './client'
import type { Transaction, TransactionFilters } from '@/types'

export const transactionsApi = {
  async getAll(
    page = 1,
    limit = 10,
    filters?: TransactionFilters
  ): Promise<{ data: Transaction[]; total: number }> {
    const params: Record<string, string | number> = {
      _page: page,
      _limit: limit,
      _sort: 'date',
      _order: 'desc',
    }

    if (filters?.search) {
      params.description_like = filters.search
    }
    if (filters?.category) {
      params.category = filters.category
    }
    if (filters?.type) {
      params.type = filters.type
    }

    const response = await client.get<Transaction[]>('/transactions', { params })
    const total = parseInt(response.headers['x-total-count'] || '0', 10)
    return { data: response.data, total }
  },

  async getById(id: number): Promise<Transaction> {
    const { data } = await client.get<Transaction>(`/transactions/${id}`)
    return data
  },

  async create(transaction: Omit<Transaction, 'id'>): Promise<Transaction> {
    const { data } = await client.post<Transaction>('/transactions', transaction)
    return data
  },

  async update(id: number, transaction: Partial<Transaction>): Promise<Transaction> {
    const { data } = await client.put<Transaction>(`/transactions/${id}`, transaction)
    return data
  },

  async delete(id: number): Promise<void> {
    await client.delete(`/transactions/${id}`)
  },

  async getRecent(limit = 5): Promise<Transaction[]> {
    const { data } = await client.get<Transaction[]>('/transactions', {
      params: { _sort: 'date', _order: 'desc', _limit: limit },
    })
    return data
  },
}
