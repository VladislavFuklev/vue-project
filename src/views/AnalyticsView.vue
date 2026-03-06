<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { analyticsApi } from '@/api/analytics'
import type { CategorySpending, MonthlyStats } from '@/types'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import CategoryPieChart from '@/components/charts/CategoryPieChart.vue'
import MonthlyLineChart from '@/components/charts/MonthlyLineChart.vue'

const categorySpending = ref<CategorySpending[]>([])
const monthlyStats = ref<MonthlyStats[]>([])
const loading = ref(true)

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

onMounted(async () => {
  try {
    const [cats, monthly] = await Promise.all([
      analyticsApi.getCategorySpending(),
      analyticsApi.getMonthlyStats(),
    ])
    categorySpending.value = cats
    monthlyStats.value = monthly
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-surface-900 dark:text-white mb-6">Analytics</h1>

    <div v-if="loading" class="flex justify-center py-20">
      <LoadingSpinner size="lg" />
    </div>

    <template v-else>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <!-- Pie chart -->
        <div class="card p-6">
          <h2 class="text-lg font-semibold text-surface-900 dark:text-white mb-4">Spending by Category</h2>
          <CategoryPieChart :data="categorySpending" />
        </div>

        <!-- Monthly trend -->
        <div class="card p-6">
          <h2 class="text-lg font-semibold text-surface-900 dark:text-white mb-4">Monthly Trend</h2>
          <MonthlyLineChart :data="monthlyStats" />
        </div>
      </div>

      <!-- Category breakdown table -->
      <div class="card overflow-hidden">
        <div class="px-6 py-4 border-b border-surface-200 dark:border-surface-700">
          <h2 class="text-lg font-semibold text-surface-900 dark:text-white">Category Breakdown</h2>
        </div>
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-800/50">
              <th class="px-6 py-3 text-left font-medium text-surface-500 dark:text-surface-400">Category</th>
              <th class="px-6 py-3 text-right font-medium text-surface-500 dark:text-surface-400">Amount</th>
              <th class="px-6 py-3 text-right font-medium text-surface-500 dark:text-surface-400">Percentage</th>
              <th class="px-6 py-3 text-left font-medium text-surface-500 dark:text-surface-400">Share</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="cat in categorySpending"
              :key="cat.category"
              class="border-b border-surface-100 dark:border-surface-700/50"
            >
              <td class="px-6 py-3">
                <div class="flex items-center gap-2">
                  <div class="h-3 w-3 rounded-full" :style="{ backgroundColor: cat.color }" />
                  <span class="font-medium text-surface-900 dark:text-white capitalize">{{ cat.category }}</span>
                </div>
              </td>
              <td class="px-6 py-3 text-right text-surface-700 dark:text-surface-300">{{ formatCurrency(cat.amount) }}</td>
              <td class="px-6 py-3 text-right text-surface-700 dark:text-surface-300">{{ cat.percentage }}%</td>
              <td class="px-6 py-3">
                <div class="w-full h-2 bg-surface-100 dark:bg-surface-700 rounded-full overflow-hidden">
                  <div
                    class="h-full rounded-full"
                    :style="{ width: `${cat.percentage}%`, backgroundColor: cat.color }"
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </div>
</template>
