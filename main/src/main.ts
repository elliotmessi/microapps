import { createApp } from 'vue'
import './index.css' // Tailwind CSS
import microApp from '@micro-zoe/micro-app'
import App from './App.vue'
import router from './router'
const log = (...args: any[]) => {
  console.log('main app: ', ...args)
}

// 初始化microApp
microApp.start({
  'router-mode': 'native',
  lifeCycles: {
    created(e: any, appName: string) {
      log(appName, 'app created')
    },
    beforemount(e: any, appName: string) {
      log(appName, 'beforemount')
    },
    mounted(e: any, appName: string) {
      log(appName, 'mounted')
    },
    unmount(e: any, appName: string) {
      log(appName, 'unmounted')
    },
    error(e: any, appName: string) {
      log(appName, 'error', e)
    }
  },
  // debug: true,
  // sandbox: {
  //   // 支持ES模块
  //   module_exec: true
  // }
})

const app = createApp(App)
app.use(router)
app.mount('#app')
