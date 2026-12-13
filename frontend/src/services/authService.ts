
import { apiRequest } from './api'
import type {
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
  User,
} from '../types/user'

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return apiRequest<AuthResponse>('/auth/login', {
      method: 'POST',
      body: credentials,
    })
  },

  async register(
    credentials: RegisterCredentials,
  ): Promise<AuthResponse> {
    return apiRequest<AuthResponse>('/auth/register', {
      method: 'POST',
      body: credentials,
    })
  },

  async getProfile(token: string): Promise<User> {
    return apiRequest<User>('/auth/profile', {
      method: 'GET',
      token,
    })
  },

  async logout(token: string): Promise<void> {
    await apiRequest<unknown>('/auth/logout', {
      method: 'POST',
      token,
    })
  },
}
