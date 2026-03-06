import client from './client'
import type { AuthTokens, LoginPayload, RegisterPayload, User } from '@/types'

export const authApi = {
  async login(payload: LoginPayload): Promise<AuthTokens> {
    // Mock: json-server doesn't support auth, so we simulate it
    const { data: users } = await client.get<User[]>('/users', {
      params: { email: payload.email },
    })
    if (users.length === 0) {
      throw new Error('Invalid credentials')
    }
    const tokens: AuthTokens = {
      accessToken: `mock-jwt-${users[0].id}-${Date.now()}`,
      refreshToken: `mock-refresh-${users[0].id}-${Date.now()}`,
    }
    return tokens
  },

  async register(payload: RegisterPayload): Promise<AuthTokens> {
    const { data: user } = await client.post<User>('/users', {
      name: payload.name,
      email: payload.email,
      avatar: null,
    })
    const tokens: AuthTokens = {
      accessToken: `mock-jwt-${user.id}-${Date.now()}`,
      refreshToken: `mock-refresh-${user.id}-${Date.now()}`,
    }
    return tokens
  },

  async getProfile(): Promise<User> {
    const token = localStorage.getItem('access_token')
    const userId = token?.split('-')[2]
    const { data } = await client.get<User>(`/users/${userId}`)
    return data
  },
}
