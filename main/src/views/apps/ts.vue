<template>
  <micro-app :name="appConfig.name" :url="appConfig.url" :baseroute="appConfig.baseroute" iframe></micro-app>
</template>

<script setup lang="ts">
import { appConfigs } from '@/config/appConfig';
const appConfig = appConfigs['ts-app'];
</script>
