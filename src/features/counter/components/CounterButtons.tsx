import { Button, Space } from 'antd'
import { useCounterStore } from '../counterStore'

export function CounterButtons() {
  const count = useCounterStore((state) => state.count)
  const increment = useCounterStore((state) => state.increment)
  const reset = useCounterStore((state) => state.reset)

  return (
    <Space>
      <Button type="primary" onClick={increment}>
        Số lần nhấn: {count}
      </Button>
      <Button onClick={reset}>Đặt lại</Button>
    </Space>
  )
}
