<template>
  <div class="min-h-screen flex flex-col">
    <!-- Nuxt.js子应用容器 -->
    <micro-app name="nuxtjs-app" url="http://localhost:3005/nuxtjs/" baseroute="/nuxtjs" ssr iframe></micro-app>
  </div>
</template>
