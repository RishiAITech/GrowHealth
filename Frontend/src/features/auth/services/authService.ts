import axios from 'axios'
import { UserRole } from '../../../shared/enums/roles'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests if available
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Handle 401 responses (unauthorized)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials {
  firstName: string
  lastName: string
  email: string
  phone: string
  role: 'PATIENT' | 'DOCTOR' | 'ADMIN' | 'STAFF'
  password: string
}

export interface AuthUser {
  id: string
  email: string
  name: string
  role: UserRole
}

export interface LoginResponse {
  success: boolean
  data: {
    token: string
    refreshToken?: string
    user: AuthUser
  }
  message?: string
}

export interface RegisterResponse {
  success: boolean
  data: {
    token: string
    refreshToken?: string
    user: AuthUser
  }
  message?: string
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>('/auth/login', credentials)
    return response.data
  },

  async register(credentials: RegisterCredentials): Promise<RegisterResponse> {
    const response = await apiClient.post<RegisterResponse>('/auth/register', credentials)
    return response.data
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  },

  getToken(): string | null {
    return localStorage.getItem('token')
  },

  getUser(): AuthUser | null {
    const userStr = localStorage.getItem('user')
    return userStr ? (JSON.parse(userStr) as AuthUser) : null
  },

  isAuthenticated(): boolean {
    return !!this.getToken()
  },
}

export default apiClient

