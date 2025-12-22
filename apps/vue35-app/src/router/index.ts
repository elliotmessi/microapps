import { createRouter, createWebHistory } from 'vue-router'

// 导入组件
const Home = () => import('../views/Home.vue')
const About = () => import('../views/About.vue')

const router = createRouter({
  history: createWebHistory('/vue35'),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/about',
      name: 'about',
      component: About
    }
  ]
})

export default router
