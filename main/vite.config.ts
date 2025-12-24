import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // 加载环境变量
  const env = loadEnv(mode, '../../', '')

  return {
    plugins: [vue({
      template: {
        compilerOptions: {
          // 将所有以 micro-app 开头的标签视为自定义元素
          isCustomElement: (tag) => tag.startsWith('micro-app')
        }
      }
    })],
    resolve: {
      alias: {
        '@': '/src',
      },
    },
    server: {
      port: parseInt(env.VITE_MAIN_PORT || '3000'),
      host: true,
    },
  }
})
