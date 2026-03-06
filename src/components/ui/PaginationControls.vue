<script setup lang="ts">
import { usePagination } from '@/composables/usePagination'

const props = defineProps<{
  page: number
  limit: number
  total: number
}>()

const emit = defineEmits<{ 'update:page': [page: number] }>()

const { pages, hasPrev, hasNext, totalPages } = usePagination(
  () => props.page,
  () => props.limit,
  () => props.total
)
</script>

<template>
  <div class="flex items-center justify-between">
    <p class="text-sm text-surface-500 dark:text-surface-400">
      Page {{ page }} of {{ totalPages }} ({{ total }} items)
    </p>
    <div class="flex items-center gap-1">
      <button
        class="btn-secondary !px-2.5 !py-1.5"
        :disabled="!hasPrev"
        @click="emit('update:page', page - 1)"
      >
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        v-for="p in pages"
        :key="p"
        :class="[
          'px-3 py-1.5 text-sm rounded-lg transition-colors',
          p === page
            ? 'bg-primary-600 text-white'
            : 'text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800',
        ]"
        @click="emit('update:page', p)"
      >
        {{ p }}
      </button>
      <button
        class="btn-secondary !px-2.5 !py-1.5"
        :disabled="!hasNext"
        @click="emit('update:page', page + 1)"
      >
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</template>
