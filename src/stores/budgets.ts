import { defineStore } from 'pinia'
import { ref } from 'vue'
import { budgetsApi } from '@/api/budgets'
import type { Budget, BudgetPayload } from '@/types'

export const useBudgetsStore = defineStore('budgets', () => {
  const budgets = ref<Budget[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchBudgets(month?: string) {
    loading.value = true
    error.value = null
    try {
      budgets.value = await budgetsApi.getAll(month)
    } catch (e: any) {
      error.value = e.message || 'Failed to load budgets'
    } finally {
      loading.value = false
    }
  }

  async function createBudget(payload: BudgetPayload) {
    await budgetsApi.create(payload)
    await fetchBudgets(payload.month)
  }

  async function deleteBudget(id: number) {
    await budgetsApi.delete(id)
    await fetchBudgets()
  }

  return { budgets, loading, error, fetchBudgets, createBudget, deleteBudget }
})
