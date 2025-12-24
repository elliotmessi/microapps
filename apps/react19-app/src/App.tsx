import { Routes, Route, Link, useLocation } from "react-router-dom"
import { Layout, Menu } from "antd"
import "./App.css"

// 导入路由组件
import Home from "./pages/Home"
import About from "./pages/About"

const { Header, Content } = Layout

function App() {
  const location = useLocation()

  // 菜单项配置
  const menuItems = [
    {
      key: "/",
      label: <Link to="/">首页</Link>,
    },
    {
      key: "/about",
      label: <Link to="/about">关于我们</Link>,
    },
  ]

  return (
    <Layout className="min-h-screen">
      <Header className="bg-white shadow-sm">
        <div className="flex items-center justify-between h-full px-6">
          <div className="text-xl font-bold text-gray-800">React 19 应用</div>
          <Menu mode="horizontal" selectedKeys={[location.pathname]} className="border-bottom-0" items={menuItems} />
        </div>
      </Header>
      <Content className="bg-gray-50">
        <div className="container mx-auto p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </Content>
    </Layout>
  )
}

export default App
