<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import { useBudgetsStore } from '@/stores/budgets'
import { CATEGORIES } from '@/types'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import BaseModal from '@/components/ui/BaseModal.vue'

const store = useBudgetsStore()
const showForm = ref(false)

const currentMonth = computed(() => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
})

const selectedMonth = ref(currentMonth.value)
const form = reactive({ category: 'food', limit: 500 })

async function handleCreate() {
  await store.createBudget({
    category: form.category,
    limit: form.limit,
    month: selectedMonth.value,
  })
  showForm.value = false
  form.category = 'food'
  form.limit = 500
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

function progressPercent(spent: number, limit: number) {
  return Math.min(Math.round((spent / limit) * 100), 100)
}

function progressColor(spent: number, limit: number) {
  const pct = (spent / limit) * 100
  if (pct >= 90) return 'bg-red-500'
  if (pct >= 70) return 'bg-yellow-500'
  return 'bg-green-500'
}

onMounted(() => store.fetchBudgets(selectedMonth.value))

import { watch } from 'vue'
watch(selectedMonth, (m) => store.fetchBudgets(m))
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold text-surface-900 dark:text-white">Budgets</h1>
      <div class="flex items-center gap-3">
        <input v-model="selectedMonth" type="month" class="input w-auto" />
        <button class="btn-primary" @click="showForm = true">+ Add Budget</button>
      </div>
    </div>

    <div v-if="store.loading" class="flex justify-center py-20">
      <LoadingSpinner size="lg" />
    </div>

    <EmptyState v-else-if="store.budgets.length === 0" message="No budgets for this month">
      <button class="btn-primary mt-4" @click="showForm = true">Create your first budget</button>
    </EmptyState>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="b in store.budgets" :key="b.id" class="card p-5">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-sm font-semibold text-surface-900 dark:text-white capitalize">{{ b.category }}</h3>
          <button
            class="text-surface-400 hover:text-red-500 transition-colors"
            @click="store.deleteBudget(b.id)"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>

        <div class="flex items-end justify-between mb-2">
          <span class="text-2xl font-bold text-surface-900 dark:text-white">{{ formatCurrency(b.spent) }}</span>
          <span class="text-sm text-surface-500 dark:text-surface-400">of {{ formatCurrency(b.limit) }}</span>
        </div>

        <!-- Progress bar -->
        <div class="w-full h-2 bg-surface-100 dark:bg-surface-700 rounded-full overflow-hidden">
          <div
            :class="['h-full rounded-full transition-all', progressColor(b.spent, b.limit)]"
            :style="{ width: `${progressPercent(b.spent, b.limit)}%` }"
          />
        </div>
        <p class="mt-1 text-xs text-surface-500 dark:text-surface-400">
          {{ progressPercent(b.spent, b.limit) }}% used &middot;
          {{ formatCurrency(Math.max(b.limit - b.spent, 0)) }} remaining
        </p>
      </div>
    </div>

    <!-- Create Budget Modal -->
    <BaseModal v-if="showForm" title="Create Budget" @close="showForm = false">
      <form @submit.prevent="handleCreate" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Category</label>
          <select v-model="form.category" class="input">
            <option v-for="cat in CATEGORIES" :key="cat" :value="cat">
              {{ cat.charAt(0).toUpperCase() + cat.slice(1) }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Monthly Limit ($)</label>
          <input v-model.number="form.limit" type="number" min="1" class="input" />
        </div>
        <div class="flex justify-end gap-3">
          <button type="button" class="btn-secondary" @click="showForm = false">Cancel</button>
          <button type="submit" class="btn-primary">Create</button>
        </div>
      </form>
    </BaseModal>
  </div>
</template>
