import { useQuery } from '@tanstack/react-query'
import { topicsApi } from '../api/topics.api'

export function useTopics(language: string) {
  return useQuery({
    queryKey: ['lesson-topics', language],
    queryFn: () => topicsApi.getList(language),
    retry: false,
  })
}
