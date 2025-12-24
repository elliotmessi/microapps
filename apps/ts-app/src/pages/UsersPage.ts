import { html } from 'lit';
import { useNavigate } from '../router';

// 用户列表页面组件
export const UsersPage = () => {
  const navigate = useNavigate();
  
  const goToHome = () => {
    navigate('/');
  };
  
  const goToAbout = () => {
    navigate('/about');
  };
  
  return html`
    <div class="text-center py-10">
      <h1 class="text-3xl font-bold mb-4">用户列表</h1>
      <p class="text-gray-600 mb-8">这是使用lit实现的路由用户列表页面</p>
      <div class="max-w-2xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div class="bg-white p-4 rounded-lg shadow-md">
            <h3 class="font-bold text-lg mb-2">用户1</h3>
            <p class="text-gray-600">这是用户1的详细信息</p>
          </div>
          <div class="bg-white p-4 rounded-lg shadow-md">
            <h3 class="font-bold text-lg mb-2">用户2</h3>
            <p class="text-gray-600">这是用户2的详细信息</p>
          </div>
          <div class="bg-white p-4 rounded-lg shadow-md">
            <h3 class="font-bold text-lg mb-2">用户3</h3>
            <p class="text-gray-600">这是用户3的详细信息</p>
          </div>
          <div class="bg-white p-4 rounded-lg shadow-md">
            <h3 class="font-bold text-lg mb-2">用户4</h3>
            <p class="text-gray-600">这是用户4的详细信息</p>
          </div>
        </div>
        <div class="text-center">
          <button 
            @click=${goToHome}
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors mr-4"
          >
            返回首页
          </button>
          <button 
            @click=${goToAbout}
            class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
          >
            关于我们
          </button>
        </div>
      </div>
    </div>
  `;
};
