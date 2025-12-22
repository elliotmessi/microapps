<script setup lang="ts">
// Vue 3.5 应用
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- 顶部导航 -->
    <header class="bg-white shadow-md p-4">
      <nav>
        <ul class="flex space-x-4">
          <li>
            <router-link to="/" class="text-blue-600 hover:text-blue-800">首页</router-link>
          </li>
          <li>
            <router-link to="/about" class="text-blue-600 hover:text-blue-800">关于</router-link>
          </li>
        </ul>
      </nav>
    </header>
    
    <!-- 主内容区 -->
    <main class="flex-1 p-4">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
/* 使用Tailwind CSS，不需要额外的样式 */
</style>
