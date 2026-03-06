import { defineStore } from 'pinia'
import { ref } from 'vue'
import { transactionsApi } from '@/api/transactions'
import type { Transaction, TransactionFilters } from '@/types'

export const useTransactionsStore = defineStore('transactions', () => {
  const transactions = ref<Transaction[]>([])
  const total = ref(0)
  const page = ref(1)
  const limit = ref(10)
  const filters = ref<TransactionFilters>({})
  const loading = ref(false)
  const error = ref<string | null>(null)
  const selectedTransaction = ref<Transaction | null>(null)

  async function fetchTransactions() {
    loading.value = true
    error.value = null
    try {
      const result = await transactionsApi.getAll(page.value, limit.value, filters.value)
      transactions.value = result.data
      total.value = result.total
    } catch (e: any) {
      error.value = e.message || 'Failed to load transactions'
    } finally {
      loading.value = false
    }
  }

  async function deleteTransaction(id: number) {
    await transactionsApi.delete(id)
    await fetchTransactions()
  }

  function setPage(p: number) {
    page.value = p
    fetchTransactions()
  }

  function setFilters(f: TransactionFilters) {
    filters.value = f
    page.value = 1
    fetchTransactions()
  }

  function selectTransaction(t: Transaction | null) {
    selectedTransaction.value = t
  }

  return {
    transactions,
    total,
    page,
    limit,
    filters,
    loading,
    error,
    selectedTransaction,
    fetchTransactions,
    deleteTransaction,
    setPage,
    setFilters,
    selectTransaction,
  }
})
