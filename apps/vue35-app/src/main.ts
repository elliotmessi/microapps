import { createApp } from 'vue'
import './index.css' // Tailwind CSS
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from './router'

let app: any = null

// 应用初始化
const initApp = () => {
  app = createApp(App)
  app.use(ElementPlus)
  app.use(router)
  app.mount('#app')
}

// 导出生命周期钩子
;(window as any).microApp = {
  mount() {
    console.log('vue35-app mounted')
    initApp()
  },
  unmount() {
    console.log('vue35-app unmounted')
    app?.unmount()
    app = null
  },
  update(data: any) {
    console.log('vue35-app updated', data)
  },
}

// 独立运行时初始化
if (!(window as any).__MICRO_APP_ENVIRONMENT__) {
  initApp()
}
