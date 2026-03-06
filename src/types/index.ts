export interface User {
  id: number
  email: string
  name: string
  avatar?: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
}

export interface Transaction {
  id: number
  type: 'income' | 'expense'
  amount: number
  category: string
  description: string
  date: string
  accountId?: number
}

export interface TransactionFilters {
  search?: string
  category?: string
  type?: 'income' | 'expense'
  dateFrom?: string
  dateTo?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
}

export interface Budget {
  id: number
  category: string
  limit: number
  spent: number
  month: string // YYYY-MM
}

export interface BudgetPayload {
  category: string
  limit: number
  month: string
}

export interface DashboardStats {
  totalBalance: number
  totalIncome: number
  totalExpenses: number
  savingsRate: number
}

export interface CategorySpending {
  category: string
  amount: number
  percentage: number
  color: string
}

export interface MonthlyStats {
  month: string
  income: number
  expenses: number
}

export type TransactionCategory =
  | 'salary'
  | 'freelance'
  | 'investments'
  | 'food'
  | 'transport'
  | 'entertainment'
  | 'utilities'
  | 'healthcare'
  | 'shopping'
  | 'education'
  | 'travel'
  | 'other'

export const CATEGORY_COLORS: Record<string, string> = {
  salary: '#10b981',
  freelance: '#06b6d4',
  investments: '#8b5cf6',
  food: '#f59e0b',
  transport: '#3b82f6',
  entertainment: '#ec4899',
  utilities: '#6366f1',
  healthcare: '#ef4444',
  shopping: '#f97316',
  education: '#14b8a6',
  travel: '#a855f7',
  other: '#64748b',
}

export const CATEGORIES: TransactionCategory[] = [
  'salary',
  'freelance',
  'investments',
  'food',
  'transport',
  'entertainment',
  'utilities',
  'healthcare',
  'shopping',
  'education',
  'travel',
  'other',
]
