import { Card } from 'antd'
import { lazy, Suspense } from 'react'
import { useTranslation } from 'react-i18next'

const ExampleForm = lazy(() => import('../components/ExampleForm'))

export function FormDemoRoute() {
  const { t } = useTranslation()
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <Suspense fallback={<Card>{t('form.loading')}</Card>}>
          <ExampleForm />
        </Suspense>
      </div>
    </div>
  )
}
