<script setup lang="ts">
// 主应用上下布局界面
// 顶部：子应用菜单
// 下方：子应用容器
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- 顶部子应用菜单 -->
    <header class="bg-white shadow-md p-4">
      <nav class="flex gap-[20px] ">
        <a href="/" class="text-blue-600 hover:text-blue-800">首页</a>
        <a href="/ts/" class="text-blue-600 hover:text-blue-800" iframe>纯TypeScript应用</a>
        <a href="/vue35/" class="text-blue-600 hover:text-blue-800">Vue 3.5应用</a>
        <a href="/react19/" class="text-blue-600 hover:text-blue-800">React 19应用</a>
        <a href="/nextjs/" class="text-blue-600 hover:text-blue-800">Next.js应用</a>
        <a href="/nuxtjs/" class="text-blue-600 hover:text-blue-800">Nuxt.js应用</a>
        <a href="/angular/" class="text-blue-600 hover:text-blue-800">Angular应用</a>
      </nav>
    </header>

    <!-- 下方子应用容器 -->
    <main class="flex-1 p-4">
      <!-- 首页内容 -->
      <router-view />
    </main>
  </div>
</template>

<style scoped>
/* 可以使用Tailwind CSS，这里不需要额外的样式 */
</style>
