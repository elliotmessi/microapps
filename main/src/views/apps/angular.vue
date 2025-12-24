<template>
  <div class="min-h-screen flex flex-col">
    <!-- Angular子应用容器 -->
    <micro-app :name="appConfig.name" :url="appConfig.url" :baseroute="appConfig.baseroute" iframe></micro-app>
  </div>
</template>

<script setup lang="ts">
import { appConfigs } from '@/config/appConfig';
const appConfig = appConfigs['angular-app'];
</script>
