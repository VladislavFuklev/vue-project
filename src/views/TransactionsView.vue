<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useTransactionsStore } from '@/stores/transactions'
import { CATEGORIES } from '@/types'
import type { Transaction } from '@/types'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import PaginationControls from '@/components/ui/PaginationControls.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import { useDebounce } from '@vueuse/core'

const store = useTransactionsStore()
const search = ref('')
const categoryFilter = ref('')
const debouncedSearch = useDebounce(search, 300)

function applyFilters() {
  store.setFilters({
    search: debouncedSearch.value || undefined,
    category: categoryFilter.value || undefined,
  })
}

// Watch filters
import { watch } from 'vue'
watch([debouncedSearch, categoryFilter], applyFilters)

function showDetails(t: Transaction) {
  store.selectTransaction(t)
}

function closeModal() {
  store.selectTransaction(null)
}

function formatCurrency(amount: number, type: string) {
  const formatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
  return type === 'income' ? `+${formatted}` : `-${formatted}`
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

onMounted(() => store.fetchTransactions())
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-surface-900 dark:text-white mb-6">Transactions</h1>

    <!-- Filters -->
    <div class="card p-4 mb-6">
      <div class="flex flex-col sm:flex-row gap-3">
        <div class="flex-1">
          <input
            v-model="search"
            type="text"
            class="input"
            placeholder="Search transactions..."
          />
        </div>
        <select v-model="categoryFilter" class="input sm:w-48">
          <option value="">All categories</option>
          <option v-for="cat in CATEGORIES" :key="cat" :value="cat">
            {{ cat.charAt(0).toUpperCase() + cat.slice(1) }}
          </option>
        </select>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="store.loading" class="flex justify-center py-20">
      <LoadingSpinner size="lg" />
    </div>

    <!-- Error -->
    <div v-else-if="store.error" class="card p-6 text-center text-red-500">
      {{ store.error }}
    </div>

    <!-- Empty -->
    <EmptyState v-else-if="store.transactions.length === 0" message="No transactions found" />

    <!-- Table -->
    <template v-else>
      <div class="card overflow-hidden mb-4">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-800/50">
                <th class="px-4 py-3 text-left font-medium text-surface-500 dark:text-surface-400">Date</th>
                <th class="px-4 py-3 text-left font-medium text-surface-500 dark:text-surface-400">Description</th>
                <th class="px-4 py-3 text-left font-medium text-surface-500 dark:text-surface-400">Category</th>
                <th class="px-4 py-3 text-right font-medium text-surface-500 dark:text-surface-400">Amount</th>
                <th class="px-4 py-3 text-right font-medium text-surface-500 dark:text-surface-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="t in store.transactions"
                :key="t.id"
                class="border-b border-surface-100 dark:border-surface-700/50 hover:bg-surface-50 dark:hover:bg-surface-800/30 transition-colors"
              >
                <td class="px-4 py-3 text-surface-600 dark:text-surface-300">{{ formatDate(t.date) }}</td>
                <td class="px-4 py-3 font-medium text-surface-900 dark:text-white">{{ t.description }}</td>
                <td class="px-4 py-3">
                  <span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-surface-100 dark:bg-surface-700 text-surface-700 dark:text-surface-300">
                    {{ t.category }}
                  </span>
                </td>
                <td
                  class="px-4 py-3 text-right font-semibold"
                  :class="t.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'"
                >
                  {{ formatCurrency(t.amount, t.type) }}
                </td>
                <td class="px-4 py-3 text-right">
                  <button
                    class="text-primary-600 hover:text-primary-700 dark:text-primary-400 text-sm font-medium"
                    @click="showDetails(t)"
                  >
                    View
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <PaginationControls
        :page="store.page"
        :limit="store.limit"
        :total="store.total"
        @update:page="store.setPage"
      />
    </template>

    <!-- Transaction Detail Modal -->
    <BaseModal
      v-if="store.selectedTransaction"
      title="Transaction Details"
      @close="closeModal"
    >
      <div class="space-y-4">
        <div class="flex justify-between">
          <span class="text-sm text-surface-500 dark:text-surface-400">Type</span>
          <span
            class="text-sm font-medium capitalize"
            :class="store.selectedTransaction.type === 'income' ? 'text-green-600' : 'text-red-600'"
          >
            {{ store.selectedTransaction.type }}
          </span>
        </div>
        <div class="flex justify-between">
          <span class="text-sm text-surface-500 dark:text-surface-400">Description</span>
          <span class="text-sm font-medium text-surface-900 dark:text-white">{{ store.selectedTransaction.description }}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-sm text-surface-500 dark:text-surface-400">Category</span>
          <span class="text-sm font-medium text-surface-900 dark:text-white capitalize">{{ store.selectedTransaction.category }}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-sm text-surface-500 dark:text-surface-400">Amount</span>
          <span class="text-sm font-bold" :class="store.selectedTransaction.type === 'income' ? 'text-green-600' : 'text-red-600'">
            {{ formatCurrency(store.selectedTransaction.amount, store.selectedTransaction.type) }}
          </span>
        </div>
        <div class="flex justify-between">
          <span class="text-sm text-surface-500 dark:text-surface-400">Date</span>
          <span class="text-sm font-medium text-surface-900 dark:text-white">{{ formatDate(store.selectedTransaction.date) }}</span>
        </div>
      </div>
      <div class="mt-6 flex justify-end">
        <button class="btn-secondary" @click="closeModal">Close</button>
      </div>
    </BaseModal>
  </div>
</template>
