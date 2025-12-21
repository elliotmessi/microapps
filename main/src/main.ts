import { createApp } from 'vue'
import './index.css' // Tailwind CSS
import microApp from '@micro-zoe/micro-app'
import App from './App.vue'
import router from './router'

// 初始化microApp
microApp.start()

const app = createApp(App)
app.use(router)
app.mount('#app')
