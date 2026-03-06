<script setup lang="ts">
defineProps<{ size?: 'sm' | 'md' | 'lg' }>()
</script>

<template>
  <div class="flex items-center justify-center">
    <div
      :class="[
        'animate-spin rounded-full border-2 border-surface-200 dark:border-surface-700 border-t-primary-600',
        {
          'h-5 w-5': size === 'sm' || !size,
          'h-8 w-8': size === 'md',
          'h-12 w-12': size === 'lg',
        },
      ]"
    />
  </div>
</template>
