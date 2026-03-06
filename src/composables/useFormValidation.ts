import { reactive, computed } from 'vue'

type ValidationRule = (value: string) => string | true
type Rules = Record<string, ValidationRule[]>

export function useFormValidation<T extends Record<string, string>>(
  form: T,
  rules: Rules
) {
  const errors = reactive<Record<string, string>>({})

  function validate(): boolean {
    let valid = true
    for (const field in rules) {
      const value = form[field] ?? ''
      for (const rule of rules[field]) {
        const result = rule(value)
        if (result !== true) {
          errors[field] = result
          valid = false
          break
        } else {
          errors[field] = ''
        }
      }
    }
    return valid
  }

  function clearErrors() {
    for (const key in errors) {
      errors[key] = ''
    }
  }

  const isValid = computed(() => Object.values(errors).every((e) => !e))

  return { errors, validate, clearErrors, isValid }
}

// Common rules
export const required = (msg = 'This field is required'): ValidationRule => {
  return (v: string) => (v.trim() ? true : msg)
}

export const email = (msg = 'Invalid email'): ValidationRule => {
  return (v: string) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? true : msg)
}

export const minLength = (len: number, msg?: string): ValidationRule => {
  return (v: string) => (v.length >= len ? true : msg || `Minimum ${len} characters`)
}
