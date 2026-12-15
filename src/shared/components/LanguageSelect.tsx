import { Select } from 'antd'
import { useTranslation } from 'react-i18next'

export function LanguageSelect() {
  const { t, i18n } = useTranslation()

  return (
    <Select
      aria-label={t('language')}
      value={i18n.resolvedLanguage ?? 'vi'}
      onChange={(language: string) => { void i18n.changeLanguage(language) }}
      options={[
        { value: 'vi', label: t('vietnamese') },
        { value: 'en', label: t('english') },
      ]}
      style={{ minWidth: 116 }}
    />
  )
}
