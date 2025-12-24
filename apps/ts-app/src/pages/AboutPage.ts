import { html } from 'lit';
import { useNavigate } from '../router';

// 关于页面组件
export const AboutPage = () => {
  const navigate = useNavigate();
  
  const goToHome = () => {
    navigate('/');
  };
  
  return html`
    <div class="text-center py-10">
      <h1 class="text-3xl font-bold mb-4">关于我们</h1>
      <p class="text-gray-600 mb-8">这是使用lit实现的路由关于页面</p>
      <div class="max-w-2xl mx-auto text-left">
        <p class="mb-4">我们是一个专注于前端技术的团队，致力于打造高质量的Web应用。</p>
        <p class="mb-4">我们使用最新的技术栈，包括TypeScript、Vite、lit等。</p>
        <p class="mb-8">这个项目是我们的一个实验性项目，用于测试和学习新的技术。</p>
        <div class="text-center">
          <button 
            @click=${goToHome}
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            返回首页
          </button>
        </div>
      </div>
    </div>
  `;
};
