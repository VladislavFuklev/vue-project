<script setup lang="ts">
defineProps<{
  title: string
  value: string
  change?: string
  positive?: boolean
  icon?: string
}>()
</script>

<template>
  <div class="card p-6">
    <div class="flex items-center justify-between">
      <p class="text-sm font-medium text-surface-500 dark:text-surface-400">{{ title }}</p>
      <div
        v-if="icon"
        class="h-10 w-10 rounded-lg bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center"
      >
        <svg class="h-5 w-5 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="icon" />
        </svg>
      </div>
    </div>
    <p class="mt-2 text-2xl font-bold text-surface-900 dark:text-white">{{ value }}</p>
    <p
      v-if="change"
      :class="[
        'mt-1 text-sm font-medium',
        positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400',
      ]"
    >
      {{ change }}
    </p>
  </div>
</template>
