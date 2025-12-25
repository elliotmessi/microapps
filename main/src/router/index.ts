import { createRouter, createWebHistory } from 'vue-router';
// import TsApp from '@/views/apps/ts.vue';
// import Vue35App from '@/views/apps/vue35.vue'
// import React19App from '@/views/apps/react19.vue'
// import NextjsApp from '@/views/apps/nextjs.vue'
// import NuxtjsApp from '@/views/apps/nuxtjs.vue'
// import AngularApp from '@/views/apps/angular.vue'


const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'index',
      redirect: '/home',
      children: [
        {
          path: '/home',
          name: 'home',
          component: () => import('@/views/home/index.vue'),
        },
        {
          path: '/ts/:page*',
          name: 'ts-app',
          component: () => import('@/views/apps/ts.vue'),
        },
        {
          path: '/vue35/:page*',
          name: 'vue35-app',
          component: () => import('@/views/apps/vue35.vue'),
        },
        {
          path: '/react19/:page*',
          name: 'react19-app',
          component: () => import('@/views/apps/react19.vue'),
        },
        {
          path: '/nextjs/:page*',
          name: 'nextjs-app',
          component: () => import('@/views/apps/nextjs.vue'),
        },
        {
          path: '/nuxtjs/:page*',
          name: 'nuxtjs-app',
          component: () => import('@/views/apps/nuxtjs.vue'),
        },
        {
          path: '/angular/:page*',
          name: 'angular-app',
          component: () => import('@/views/apps/angular.vue'),
        },
      ],
    }]
});

export default router;
