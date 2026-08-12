import { api } from './api'

interface LoginResponse {
  access_token: string
}

interface UserResponse {
  id: string
  name: string
  email: string
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>('/auth/login', { email, password })
  return data
}

export async function register(name: string, email: string, password: string): Promise<UserResponse> {
  const { data } = await api.post<UserResponse>('/users', { name, email, password })
  return data
}

export async function getMe(): Promise<UserResponse> {
  const { data } = await api.get<UserResponse>('/users/me')
  return data
}
