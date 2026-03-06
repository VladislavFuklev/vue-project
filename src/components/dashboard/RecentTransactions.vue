<script setup lang="ts">
import type { Transaction } from '@/types'
import EmptyState from '@/components/ui/EmptyState.vue'

defineProps<{ transactions: Transaction[] }>()

function formatCurrency(amount: number, type: string) {
  const formatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
  return type === 'income' ? `+${formatted}` : `-${formatted}`
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
</script>

<template>
  <EmptyState v-if="transactions.length === 0" message="No recent transactions" />
  <div v-else class="space-y-3">
    <div
      v-for="t in transactions"
      :key="t.id"
      class="flex items-center justify-between py-2 border-b border-surface-100 dark:border-surface-700 last:border-0"
    >
      <div class="flex items-center gap-3">
        <div
          :class="[
            'h-9 w-9 rounded-lg flex items-center justify-center text-sm',
            t.type === 'income'
              ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400'
              : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400',
          ]"
        >
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              :d="t.type === 'income' ? 'M7 11l5-5m0 0l5 5m-5-5v12' : 'M17 13l-5 5m0 0l-5-5m5 5V6'"
            />
          </svg>
        </div>
        <div>
          <p class="text-sm font-medium text-surface-900 dark:text-white">{{ t.description }}</p>
          <p class="text-xs text-surface-500 dark:text-surface-400">{{ t.category }} &middot; {{ formatDate(t.date) }}</p>
        </div>
      </div>
      <span
        :class="[
          'text-sm font-semibold',
          t.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400',
        ]"
      >
        {{ formatCurrency(t.amount, t.type) }}
      </span>
    </div>
  </div>
</template>
