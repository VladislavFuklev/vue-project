<script setup lang="ts">
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { PieChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import type { CategorySpending } from '@/types'
import { useDarkMode } from '@/composables/useDarkMode'

use([PieChart, TooltipComponent, LegendComponent, CanvasRenderer])

const props = defineProps<{ data: CategorySpending[] }>()
const { isDark } = useDarkMode()

const option = computed(() => ({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: ${c} ({d}%)',
  },
  legend: {
    orient: 'vertical',
    right: '5%',
    top: 'center',
    textStyle: { color: isDark.value ? '#94a3b8' : '#64748b' },
  },
  series: [
    {
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['35%', '50%'],
      avoidLabelOverlap: false,
      itemStyle: { borderRadius: 6, borderColor: isDark.value ? '#1e293b' : '#fff', borderWidth: 2 },
      label: { show: false },
      data: props.data.map((d) => ({
        name: d.category,
        value: d.amount,
        itemStyle: { color: d.color },
      })),
    },
  ],
}))
</script>

<template>
  <VChart :option="option" style="height: 300px" autoresize />
</template>
