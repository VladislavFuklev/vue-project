<script setup lang="ts">
import { reactive } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useFormValidation, required, email } from '@/composables/useFormValidation'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'

const authStore = useAuthStore()
const form = reactive({ email: '', password: '' })

const { errors, validate } = useFormValidation(form, {
  email: [required(), email()],
  password: [required()],
})

async function handleSubmit() {
  if (!validate()) return
  try {
    await authStore.login({ email: form.email, password: form.password })
  } catch {
    // error is set in store
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-surface-50 dark:bg-surface-950 px-4">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="inline-flex h-12 w-12 rounded-xl bg-primary-600 items-center justify-center mb-4">
          <svg class="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-surface-900 dark:text-white">Welcome back</h1>
        <p class="mt-1 text-sm text-surface-500 dark:text-surface-400">Sign in to FinanceFlow</p>
      </div>

      <div class="card p-6">
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div v-if="authStore.error" class="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-sm text-red-600 dark:text-red-400">
            {{ authStore.error }}
          </div>

          <div>
            <label class="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Email</label>
            <input v-model="form.email" type="email" class="input" placeholder="you@example.com" />
            <p v-if="errors.email" class="mt-1 text-sm text-red-500">{{ errors.email }}</p>
          </div>

          <div>
            <label class="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Password</label>
            <input v-model="form.password" type="password" class="input" placeholder="Enter your password" />
            <p v-if="errors.password" class="mt-1 text-sm text-red-500">{{ errors.password }}</p>
          </div>

          <button type="submit" class="btn-primary w-full" :disabled="authStore.loading">
            <LoadingSpinner v-if="authStore.loading" size="sm" />
            <span v-else>Sign in</span>
          </button>
        </form>

        <p class="mt-4 text-center text-sm text-surface-500 dark:text-surface-400">
          Don't have an account?
          <RouterLink to="/register" class="font-medium text-primary-600 hover:text-primary-500">Sign up</RouterLink>
        </p>
      </div>

      <!-- Demo hint -->
      <p class="mt-4 text-center text-xs text-surface-400 dark:text-surface-500">
        Demo: use john@example.com / any password
      </p>
    </div>
  </div>
</template>
