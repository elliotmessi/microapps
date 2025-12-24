import { html } from 'lit';
import { useNavigate } from '../router';

// 首页组件
export const HomePage = () => {
  const navigate = useNavigate();
  
  const goToAbout = () => {
    navigate('/about');
  };
  
  const goToUsers = () => {
    navigate('/users');
  };
  
  return html`
    <div class="text-center py-10">
      <h1 class="text-3xl font-bold mb-4">首页</h1>
      <p class="text-gray-600 mb-8">这是使用lit实现的路由首页</p>
      <div class="flex justify-center space-x-4">
        <button 
          @click=${goToAbout}
      class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          关于我们
        </button>
    <button 
          @click=${goToUsers}
          class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
        >
          用户列表
        </button>
      </div>
    </div>
  `;
};
