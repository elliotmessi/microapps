<script setup lang="ts">
// 主应用上下布局界面
// 顶部：子应用菜单
// 下方：子应用容器
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- 顶部子应用菜单 -->
    <header class="bg-white shadow-md p-4">
      <nav>
        <ul class="flex space-x-4">
          <li>
            <a href="/" class="text-blue-600 hover:text-blue-800">首页</a>
          </li>
          <li>
            <a href="/ts" class="text-blue-600 hover:text-blue-800">纯TypeScript应用</a>
          </li>
          <li>
            <a href="/vue35" class="text-blue-600 hover:text-blue-800">Vue 3.5应用</a>
          </li>
          <li>
            <a href="/react19" class="text-blue-600 hover:text-blue-800">React 19应用</a>
          </li>
          <li>
            <a href="/nextjs" class="text-blue-600 hover:text-blue-800">Next.js应用</a>
          </li>
          <li>
            <a href="/nuxtjs" class="text-blue-600 hover:text-blue-800">Nuxt.js应用</a>
          </li>
          <li>
            <a href="/angular" class="text-blue-600 hover:text-blue-800">Angular应用</a>
          </li>
        </ul>
      </nav>
    </header>

    <!-- 下方子应用容器 -->
    <main class="flex-1 p-4">
      <!-- 首页内容 -->
      <div v-if="$route.path === '/'" class="text-center py-10">
        <h1 class="text-3xl font-bold mb-4">多框架微前端项目</h1>
        <p class="text-gray-600">基于microApp的多框架集成实验性项目</p>
      </div>

      <!-- TypeScript子应用容器 -->
      <micro-app v-if="$route.path.startsWith('/ts')" name="ts-app" url="http://localhost:3001/ts/"
        baseroute="/ts"></micro-app>

      <!-- Vue 3.5子应用容器 -->
      <micro-app v-if="$route.path.startsWith('/vue35')" name="vue35-app" url="http://localhost:3002/vue35/"
        baseroute="/vue35"></micro-app>

      <!-- React 19子应用容器 -->
      <micro-app v-if="$route.path.startsWith('/react19')" name="react19-app" url="http://localhost:3003/react19/"
        baseroute="/react19"></micro-app>

      <!-- Next.js子应用容器 -->
      <micro-app v-if="$route.path.startsWith('/nextjs')" name="nextjs-app" url="http://localhost:3004/nextjs"
        baseroute="/nextjs"></micro-app>

      <!-- Nuxt.js子应用容器 -->
      <micro-app v-if="$route.path.startsWith('/nuxtjs')" name="nuxtjs-app" url="http://localhost:3005/nuxtjs/"
        baseroute="/nuxtjs"></micro-app>

      <!-- Angular子应用容器 -->
      <micro-app v-if="$route.path.startsWith('/angular')" name="angular-app" url="http://localhost:3006/angular"
        baseroute="/angular"></micro-app>
    </main>
  </div>
</template>

<style scoped>
/* 可以使用Tailwind CSS，这里不需要额外的样式 */
</style>
