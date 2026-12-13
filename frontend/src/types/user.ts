
import type { Language } from './language'

export interface User {
  id: string
  fullName: string
  email: string
  mobileNumber: string
  preferredLanguage: Language
  createdAt?: string
  updatedAt?: string
}

export interface LoginCredentials {
  identifier: string
  password: string
}

export interface RegisterCredentials {
  fullName: string
  email: string
  mobileNumber: string
  password: string
  preferredLanguage: Language
}

export interface AuthResponse {
  success: boolean
  message: string
  user?: User
  token?: string
}

export interface UserProfileUpdate {
  fullName?: string
  email?: string
  mobileNumber?: string
  preferredLanguage?: Language
}
