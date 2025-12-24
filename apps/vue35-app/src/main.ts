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

initApp()

window.addEventListener('unmount', () => {
  app?.unmount()
  app = null
})
