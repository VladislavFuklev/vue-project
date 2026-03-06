<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { MonthlyStats } from '@/types'
import { useDarkMode } from '@/composables/useDarkMode'

use([LineChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer])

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
    boundaryGap: false,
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
      type: 'line',
      data: props.data.map((d) => d.income),
      smooth: true,
      lineStyle: { color: '#10b981', width: 2 },
      itemStyle: { color: '#10b981' },
      areaStyle: { color: 'rgba(16,185,129,0.1)' },
    },
    {
      name: 'Expenses',
      type: 'line',
      data: props.data.map((d) => d.expenses),
      smooth: true,
      lineStyle: { color: '#ef4444', width: 2 },
      itemStyle: { color: '#ef4444' },
      areaStyle: { color: 'rgba(239,68,68,0.1)' },
    },
  ],
}))
</script>

<template>
  <VChart :option="option" style="height: 300px" autoresize />
</template>
