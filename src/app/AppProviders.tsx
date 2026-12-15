import { QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider } from 'antd'
import enUS from 'antd/locale/en_US'
import viVN from 'antd/locale/vi_VN'
import { useTranslation } from 'react-i18next'
import type { ReactNode } from 'react'
import { queryClient } from '../shared/queryClient'
import { AuthProvider } from '../features/auth/AuthProvider'

type AppProvidersProps = {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  const { i18n } = useTranslation()

  return (
    <ConfigProvider locale={i18n.resolvedLanguage === 'en' ? enUS : viVN} theme={{ token: { colorPrimary: '#2563eb' } }}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>{children}</AuthProvider>
      </QueryClientProvider>
    </ConfigProvider>
  )
}
