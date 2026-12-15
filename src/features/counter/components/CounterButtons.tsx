import { Button, Space } from 'antd'
import { useTranslation } from 'react-i18next'
import { useCounterStore } from '../counterStore'

export function CounterButtons() {
  const { t } = useTranslation()
  const count = useCounterStore((state) => state.count)
  const increment = useCounterStore((state) => state.increment)
  const reset = useCounterStore((state) => state.reset)

  return (
    <Space>
      <Button type="primary" onClick={increment}>
        {t('counter.count', { count })}
      </Button>
      <Button onClick={reset}>{t('counter.reset')}</Button>
    </Space>
  )
}
