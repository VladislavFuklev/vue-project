<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { analyticsApi } from '@/api/analytics'
import { transactionsApi } from '@/api/transactions'
import type { DashboardStats, Transaction, MonthlyStats } from '@/types'
import StatCard from '@/components/ui/StatCard.vue'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'
import IncomeExpensesChart from '@/components/charts/IncomeExpensesChart.vue'
import RecentTransactions from '@/components/dashboard/RecentTransactions.vue'

const stats = ref<DashboardStats | null>(null)
const recentTransactions = ref<Transaction[]>([])
const monthlyStats = ref<MonthlyStats[]>([])
const loading = ref(true)

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

onMounted(async () => {
  try {
    const [s, t, m] = await Promise.all([
      analyticsApi.getDashboardStats(),
      transactionsApi.getRecent(5),
      analyticsApi.getMonthlyStats(),
    ])
    stats.value = s
    recentTransactions.value = t
    monthlyStats.value = m
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-surface-900 dark:text-white mb-6">Dashboard</h1>

    <div v-if="loading" class="flex justify-center py-20">
      <LoadingSpinner size="lg" />
    </div>

    <template v-else-if="stats">
      <!-- Stats grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total Balance"
          :value="formatCurrency(stats.totalBalance)"
          :change="`${stats.savingsRate}% savings rate`"
          :positive="stats.savingsRate > 0"
          icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
        <StatCard
          title="Total Income"
          :value="formatCurrency(stats.totalIncome)"
          positive
          icon="M7 11l5-5m0 0l5 5m-5-5v12"
        />
        <StatCard
          title="Total Expenses"
          :value="formatCurrency(stats.totalExpenses)"
          icon="M17 13l-5 5m0 0l-5-5m5 5V6"
        />
        <StatCard
          title="Savings Rate"
          :value="`${stats.savingsRate}%`"
          :positive="stats.savingsRate > 0"
          icon="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </div>

      <!-- Charts and recent transactions -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 card p-6">
          <h2 class="text-lg font-semibold text-surface-900 dark:text-white mb-4">Income vs Expenses</h2>
          <IncomeExpensesChart :data="monthlyStats" />
        </div>

        <div class="card p-6">
          <h2 class="text-lg font-semibold text-surface-900 dark:text-white mb-4">Recent Transactions</h2>
          <RecentTransactions :transactions="recentTransactions" />
        </div>
      </div>
    </template>
  </div>
</template>
