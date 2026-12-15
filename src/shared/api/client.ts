import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10_000,
  withCredentials: true,
})

export const authHttp = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10_000,
  withCredentials: true,
})

export type ApiResponse<Data> = {
  statusCode: number
  success: boolean
  message: string
  data: Data
  meta: { total: number; page: number; limit: number } | null
  path: string
}

export type ApiError = {
  statusCode: number
  success: false
  message: string | string[]
  code?: string
  errors?: unknown
}
