import './index.css' // Tailwind CSS
import { html, render } from 'lit';
import { createBrowserRouter, RouterProvider } from './router';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { UsersPage } from './pages/UsersPage';

// 路由配置
const routes = [
  {
    path: '/',
    element: HomePage(),
    name: 'home'
  },
  {
    path: '/about',
    element: AboutPage(),
    name: 'about'
  },
  {
    path: '/users',
    element: UsersPage(),
    name: 'users'
  }
];

// 创建路由器
createBrowserRouter(routes, {
  base: '/ts'
});

// 应用主组件
export const App = () => {
  return html`
    <div class="min-h-screen bg-gray-100">
      <div class="container mx-auto px-4">
        <!-- 应用布局 -->
        <header class="py-6">
          <h1 class="text-3xl font-bold text-center">ts-app - 使用lit和React Router风格</h1>
        </header>
        
        <!-- 路由视图 -->
        <main class="bg-white rounded-lg shadow-md p-6">
          ${RouterProvider()}
        </main>
        
        <footer class="py-6 text-center text-gray-600">
          <p>© 2025 ts-app. All rights reserved.</p>
        </footer>
      </div>
    </div>
  `;
};

// 应用初始化函数
export const createApp = (selector?: string) => {
  const container = document.querySelector(selector || 'body');
  if (container) {
    render(App(), container as any);
  }
};
