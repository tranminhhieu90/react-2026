import { Card } from 'antd'
import { lazy, Suspense } from 'react'

const ExampleForm = lazy(() => import('../components/ExampleForm'))

export function FormDemoRoute() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <Suspense fallback={<Card>Đang tải form...</Card>}>
          <ExampleForm />
        </Suspense>
      </div>
    </div>
  )
}
