import { Card, Typography, Button, Descriptions } from 'antd'
import { Link } from 'react-router-dom'

const { Title, Paragraph } = Typography

function About() {
  return (
    <div className="p-6">
      <Title level={2} className="mb-6">关于我们</Title>
      
      <Card title="关于信息" className="w-full mb-6">
        <Paragraph>
          这是一个使用React 19 + React Router + Ant Design开发的示例应用。
        </Paragraph>
        
        <Descriptions title="技术栈" bordered className="mt-4">
          <Descriptions.Item label="React">19.2.3</Descriptions.Item>
          <Descriptions.Item label="React Router">6.30.2</Descriptions.Item>
          <Descriptions.Item label="Ant Design">6.1.2</Descriptions.Item>
          <Descriptions.Item label="TypeScript">5.9.3</Descriptions.Item>
          <Descriptions.Item label="Vite">8.0.0-beta.3</Descriptions.Item>
          <Descriptions.Item label="Tailwind CSS">4.1.18</Descriptions.Item>
        </Descriptions>
        
        <Button type="primary" className="mt-4">
          <Link to="/">返回首页</Link>
        </Button>
      </Card>
    </div>
  )
}

export default About