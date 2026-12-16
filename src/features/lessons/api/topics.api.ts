import { http } from '../../../shared/api/http-client'
import type { ApiResponse } from '../../../shared/api/types'
import type { LessonTopic } from '../types'

export const topicsApi = {
  async getList(language: string): Promise<LessonTopic[]> {
    const response = await http.get<ApiResponse<LessonTopic[]>>('/lessons/topics', {
      headers: { 'Accept-Language': language },
    })
    return response.data.data
  },
}
