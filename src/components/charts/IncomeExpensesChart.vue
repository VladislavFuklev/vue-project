<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { BarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { MonthlyStats } from '@/types'
import { useDarkMode } from '@/composables/useDarkMode'

use([BarChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer])

const props = defineProps<{ data: MonthlyStats[] }>()
const { isDark } = useDarkMode()

const option = computed(() => ({
  tooltip: { trigger: 'axis' },
  legend: {
    data: ['Income', 'Expenses'],
    textStyle: { color: isDark.value ? '#94a3b8' : '#64748b' },
  },
  grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  xAxis: {
    type: 'category',
    data: props.data.map((d) => d.month),
    axisLabel: { color: isDark.value ? '#94a3b8' : '#64748b' },
    axisLine: { lineStyle: { color: isDark.value ? '#334155' : '#e2e8f0' } },
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      color: isDark.value ? '#94a3b8' : '#64748b',
      formatter: (v: number) => `$${(v / 1000).toFixed(0)}k`,
    },
    splitLine: { lineStyle: { color: isDark.value ? '#1e293b' : '#f1f5f9' } },
  },
  series: [
    {
      name: 'Income',
      type: 'bar',
      data: props.data.map((d) => d.income),
      itemStyle: { color: '#10b981', borderRadius: [4, 4, 0, 0] },
    },
    {
      name: 'Expenses',
      type: 'bar',
      data: props.data.map((d) => d.expenses),
      itemStyle: { color: '#ef4444', borderRadius: [4, 4, 0, 0] },
    },
  ],
}))
</script>

<template>
  <VChart :option="option" style="height: 300px" autoresize />
</template>
