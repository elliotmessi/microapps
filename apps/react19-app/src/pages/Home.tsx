import { Card, Typography, Button } from 'antd'
import { Link } from 'react-router-dom'

const { Title, Paragraph } = Typography

function Home() {
  return (
    <div className="p-6">
      <Title level={2} className="mb-6">首页</Title>
      
      <Card title="欢迎来到React 19应用" className="w-full mb-6">
        <Paragraph>
          这是使用React 19 + React Router + Ant Design开发的应用。
        </Paragraph>
        <Paragraph>
          当前页面：首页
        </Paragraph>
        <Button type="primary">
          <Link to="/about">查看关于页面</Link>
        </Button>
      </Card>
    </div>
  )
}

export default Home