import { Card, Typography } from 'antd'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <Card>
      <Typography.Title level={2}>Không tìm thấy trang</Typography.Title>
      <Typography.Paragraph>Đường dẫn bạn mở không tồn tại.</Typography.Paragraph>
      <Link to="/">Về trang chủ</Link>
    </Card>
  )
}
