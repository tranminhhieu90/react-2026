import { Card } from 'antd'
import { lazy, Suspense } from 'react'

const ExampleForm = lazy(() => import('./ExampleForm'))

export function FormDemoRoute() {
  return (
    <Suspense fallback={<Card>Đang tải form...</Card>}>
      <ExampleForm />
    </Suspense>
  )
}
