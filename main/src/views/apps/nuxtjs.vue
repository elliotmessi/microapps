<template>
  <div class="min-h-screen flex flex-col">
    <!-- Nuxt.js子应用容器 -->
    <micro-app :name="appConfig.name" :url="appConfig.url" :baseroute="appConfig.baseroute" ssr iframe></micro-app>
  </div>
</template>

<script setup lang="ts">
import { appConfigs } from '@/config/appConfig';
const appConfig = appConfigs['nuxtjs-app'];
</script>
