import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../App.vue'),
    },
    {
      path: '/ts/:pathMatch(.*)*',
      name: 'ts-app',
      component: () => import('../App.vue'),
    },
    {
      path: '/vue35/:pathMatch(.*)*',
      name: 'vue35-app',
      component: () => import('../App.vue'),
    },
    {
      path: '/react19/:pathMatch(.*)*',
      name: 'react19-app',
      component: () => import('../App.vue'),
    },
    {
      path: '/nextjs/:pathMatch(.*)*',
      name: 'nextjs-app',
      component: () => import('../App.vue'),
    },
    {
      path: '/nuxtjs/:pathMatch(.*)*',
      name: 'nuxtjs-app',
      component: () => import('../App.vue'),
    },
    {
      path: '/angular/:pathMatch(.*)*',
      name: 'angular-app',
      component: () => import('../App.vue'),
    },
  ],
});

export default router;
