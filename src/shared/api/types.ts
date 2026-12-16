export type PageMeta = { total: number; page: number; limit: number }

export type ApiResponse<Data> = {
  statusCode: number
  success: boolean
  message: string
  data: Data
  meta: PageMeta | null
  path: string
}

export type Page<T> = Omit<ApiResponse<T[]>, 'meta'> & { meta: PageMeta }

export type ApiError = {
  statusCode: number
  success: false
  message: string | string[]
  code?: string
  errors?: unknown
}

export type ListParams = {
  page?: number
  limit?: number
  [key: string]: string | number | boolean | undefined
}
