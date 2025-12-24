<template>
  <!-- Vue 3.5子应用容器 -->
  <micro-app :name="appConfig.name" :url="appConfig.url" :baseroute="appConfig.baseroute" iframe></micro-app>
</template>

<script setup lang="ts">
import { appConfigs } from '@/config/appConfig';
const appConfig = appConfigs['vue35-app'];
</script>
