import { Alert, Button, Card, Table } from 'antd'
import type { TableProps } from 'antd'
import { useTranslation } from 'react-i18next'
import { getApiErrorMessage } from '../../../shared/api/api-error'
import { useTopics } from '../hooks/use-topics'
import type { LessonTopic } from '../types'
import './TopicsPage.scss'

export function TopicsPage() {
  const { t, i18n } = useTranslation()
  const topicsQuery = useTopics(i18n.resolvedLanguage ?? 'vi')

  const columns: TableProps<LessonTopic>['columns'] = [
    { title: t('topics.name'), dataIndex: 'name', key: 'name' },
    { title: t('topics.description'), dataIndex: 'description', key: 'description', render: (value: string | null | undefined) => value || '—' },
  ]

  return (
    <div className="topics-page">
      <div className="topics-page__heading">
        <span>{t('topics.eyebrow')}</span>
        <h1>{t('topics.title')}</h1>
        <p>{t('topics.intro')}</p>
      </div>

      <Card className="topics-page__card">
        <div className="topics-page__card-heading">
          <h2>{t('topics.list')}</h2>
          <p>{t('topics.listDescription')}</p>
        </div>
        {topicsQuery.isError && (
          <Alert
            type="error"
            showIcon
            message={getApiErrorMessage(topicsQuery.error)}
            action={<Button size="small" onClick={() => void topicsQuery.refetch()}>{t('retry')}</Button>}
            className="topics-page__alert"
          />
        )}
        <Table<LessonTopic>
          rowKey="id"
          columns={columns}
          dataSource={topicsQuery.data ?? []}
          loading={topicsQuery.isPending}
          locale={{ emptyText: t('topics.empty') }}
          pagination={{ pageSize: 10, hideOnSinglePage: true }}
          scroll={{ x: 540 }}
        />
      </Card>
    </div>
  )
}
