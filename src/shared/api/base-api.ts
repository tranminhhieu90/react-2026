import { http } from './http-client'
import type { ApiResponse, ListParams, Page } from './types'

export abstract class BaseApi<
  T,
  TCreate = Partial<T>,
  TUpdate = Partial<T>,
  TParams extends object = ListParams,
  TId extends string | number = number,
> {
  protected readonly resource: string

  constructor(resource: string) {
    this.resource = resource
  }

  getList = async (params?: TParams): Promise<Page<T>> =>
    (await http.get<Page<T>>(this.resource, { params })).data

  getById = async (id: TId): Promise<T> =>
    (await http.get<ApiResponse<T>>(`${this.resource}/${id}`)).data.data

  create = async (input: TCreate): Promise<T> =>
    (await http.post<ApiResponse<T>>(this.resource, input)).data.data

  update = async (id: TId, input: TUpdate): Promise<T> =>
    (await http.patch<ApiResponse<T>>(`${this.resource}/${id}`, input)).data.data

  remove = async (id: TId): Promise<void> => {
    await http.delete(`${this.resource}/${id}`)
  }
}
