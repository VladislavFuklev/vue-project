import { computed } from 'vue'

export function usePagination(page: () => number, limit: () => number, total: () => number) {
  const totalPages = computed(() => Math.ceil(total() / limit()) || 1)

  const pages = computed(() => {
    const current = page()
    const last = totalPages.value
    const range: number[] = []

    const start = Math.max(1, current - 2)
    const end = Math.min(last, current + 2)

    for (let i = start; i <= end; i++) {
      range.push(i)
    }
    return range
  })

  const hasPrev = computed(() => page() > 1)
  const hasNext = computed(() => page() < totalPages.value)

  return { totalPages, pages, hasPrev, hasNext }
}
