import { Card, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <Card>
      <Typography.Title level={2}>{t('notFound.title')}</Typography.Title>
      <Typography.Paragraph>{t('notFound.description')}</Typography.Paragraph>
      <Link to="/">{t('notFound.back')}</Link>
    </Card>
  )
}
