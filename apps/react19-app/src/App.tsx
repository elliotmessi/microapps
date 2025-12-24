import { useState } from 'react'
import { Button, Card, Typography, Space } from 'antd'
import './App.css'

const { Title, Paragraph, Text } = Typography

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="p-6">
      <Title level={2} className="mb-6">React 19 + Ant Design</Title>
      
      <Space orientation="vertical" size="large" className="w-full">
        <Card title="计数器示例" className="w-full">
          <Space>
            <Button type="primary" onClick={() => setCount(count + 1)}>
              增加计数
            </Button>
            <Button onClick={() => setCount(count - 1)}>
              减少计数
            </Button>
            <Button danger onClick={() => setCount(0)}>
              重置计数
            </Button>
          </Space>
          <Paragraph className="mt-4">
            当前计数: <Text strong>{count}</Text>
          </Paragraph>
        </Card>

        <Card title="Tailwind CSS 样式" className="w-full">
          <div className="flex justify-between items-center p-4 bg-blue-100 rounded-lg">
            <Text>这是使用 Tailwind CSS 样式的元素</Text>
            <Button type="primary" size="small">
              按钮
            </Button>
          </div>
        </Card>
      </Space>
    </div>
  )
}

export default App
