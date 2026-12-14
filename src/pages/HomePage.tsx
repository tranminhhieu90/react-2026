import { Card, Space, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { CounterButtons } from '../features/counter/CounterButtons'

export function HomePage() {
  return (
    <Card>
      <Space orientation="vertical" size="large" className="w-full">
        <div>
          <Typography.Title level={2}>React starter</Typography.Title>
          <Typography.Paragraph>
            Ant Design cho component, Tailwind CSS cho bố cục, Zustand cho
            state, React Router cho điều hướng, TanStack Query và Axios cho API.
          </Typography.Paragraph>
        </div>
        <CounterButtons />
        <Link to="/form-demo">Xem form mẫu</Link>
      </Space>
    </Card>
  )
}
