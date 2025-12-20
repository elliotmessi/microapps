# 各应用集成要点说明

## 1. 主应用集成要点

### 1.1 技术栈概述

- 框架：Vue 3.6
- 构建工具：Vite 8
- 语言：TypeScript 6
- 模块规范：ESM
- 微前端框架：microApp

### 1.2 初始化步骤

1. 使用Vite创建Vue 3项目：
   ```bash
   pnpm create vite@latest main-app -- --template vue-ts
   ```

2. 安装microApp：
   ```bash
   pnpm add @micro-zoe/micro-app
   ```

3. 配置TypeScript和Vite：
   - 确保使用ES模块规范
   - 配置history路由

### 1.3 核心配置要点

#### 1.3.1 microApp初始化

在`main.ts`中初始化microApp：

```typescript
import microApp from '@micro-zoe/micro-app';

// 初始化microApp
microApp.start({
  // 配置项
  plugins: {
    modules: {
      // 全局插件
    },
  },
  // 其他配置
});
```

#### 1.3.2 应用注册

在路由配置中注册子应用：

```typescript
// 主应用路由配置
const routes = [
  {
    path: '/',
    component: () => import('../views/Home.vue'),
  },
  {
    path: '/ts/*',
    component: () => import('../views/MicroAppView.vue'),
    props: {
      name: 'ts-app',
      url: 'http://localhost:3001/',
    },
  },
  // 其他子应用路由配置
];
```

#### 1.3.3 微应用容器组件

创建`MicroAppView.vue`组件，用于承载子应用：

```vue
<template>
  <div>
    <micro-app
      :name="name"
      :url="url"
      :baseroute="baseroute"
      @created="handleCreated"
      @mounted="handleMounted"
      @unmounted="handleUnmounted"
    ></micro-app>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';

const props = defineProps<{
  name: string;
  url: string;
}>();

const route = useRoute();
const baseroute = computed(() => route.path.replace(/\/[^/]*$/, ''));

const handleCreated = () => {
  console.log(`${props.name} created`);
};

const handleMounted = () => {
  console.log(`${props.name} mounted`);
};

const handleUnmounted = () => {
  console.log(`${props.name} unmounted`);
};
</script>
```

### 1.4 全局状态管理

使用Pinia管理全局状态：

```typescript
// stores/global.ts
import { defineStore } from 'pinia';

export const useGlobalStore = defineStore('global', {
  state: () => ({
    userInfo: null,
    theme: 'light',
    // 其他全局状态
  }),
  actions: {
    setUserInfo(userInfo: any) {
      this.userInfo = userInfo;
      // 通知子应用用户信息更新
      (window as any).microApp.dispatch('global:user-info-update', userInfo);
    },
    // 其他actions
  },
});
```

### 1.5 注意事项

- 确保使用history路由模式
- 正确配置子应用的路由前缀
- 注意样式隔离配置
- 合理设计全局状态管理
- 确保应用注册信息正确

## 2. 纯TypeScript应用集成要点

### 2.1 技术栈概述

- 技术栈：pnpm + Vite 8 + TypeScript 6 + ESM
- 功能定位：基础工具库或独立功能模块展示

### 2.2 初始化步骤

1. 使用Vite创建TypeScript项目：
   ```bash
   pnpm create vite@latest ts-app -- --template vanilla-ts
   ```

2. 配置项目结构：
   - 调整目录结构，符合项目规范
   - 配置TypeScript和Vite

### 2.3 核心配置要点

#### 2.3.1 路由配置

配置history路由：

```typescript
// router.ts
import { createRouter, createWebHistory } from 'vue-router'; // 注意：这里使用vue-router作为示例，实际纯TS应用可以使用其他路由库

const router = createRouter({
  history: createWebHistory('/ts'),
  routes: [
    {
      path: '/',
      component: () => import('./views/Home.ts'),
    },
    // 其他路由
  ],
});
```

#### 2.3.2 microApp集成

在入口文件中导出必要的生命周期钩子：

```typescript
// main.ts
import './style.css';
import App from './App';

// 导出生命周期钩子
(window as any).microApp = {
  mount() {
    console.log('ts-app mounted');
    // 应用挂载逻辑
    App.init();
  },
  unmount() {
    console.log('ts-app unmounted');
    // 应用卸载逻辑
    App.destroy();
  },
  update(data: any) {
    console.log('ts-app updated', data);
    // 应用更新逻辑
  },
};

// 独立运行时初始化
if (!(window as any).__MICRO_APP_ENVIRONMENT__) {
  App.init();
}
```

#### 2.3.3 构建配置

配置Vite构建输出：

```typescript
// vite.config.ts
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/ts/',
  server: {
    port: 3001,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  // 其他配置
});
```

### 2.4 注意事项

- 确保使用history路由模式
- 正确配置publicPath为`/ts/`
- 导出必要的生命周期钩子
- 处理独立运行和微前端环境的差异

## 3. Vue 3.5应用集成要点

### 3.1 技术栈概述

- 框架：Vue 3.5
- UI组件库：Element Plus
- 构建工具：Vite 8
- 语言：TypeScript 6
- 模块规范：ESM

### 3.2 初始化步骤

1. 使用Vite创建Vue 3项目：
   ```bash
   pnpm create vite@latest vue35-app -- --template vue-ts
   ```

2. 安装Element Plus：
   ```bash
   pnpm add element-plus
   ```

3. 配置项目结构：
   - 调整目录结构，符合项目规范
   - 配置TypeScript和Vite

### 3.3 核心配置要点

#### 3.3.1 路由配置

配置history路由：

```typescript
// router/index.ts
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory('/vue35'),
  routes: [
    {
      path: '/',
      component: () => import('../views/Home.vue'),
    },
    // 其他路由
  ],
});
```

#### 3.3.2 microApp集成

在`main.ts`中处理microApp生命周期：

```typescript
// main.ts
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';

let app: any = null;

// 导出生命周期钩子
(window as any).microApp = {
  mount() {
    console.log('vue35-app mounted');
    app = createApp(App);
    app.use(router);
    app.use(ElementPlus);
    app.mount('#app');
  },
  unmount() {
    console.log('vue35-app unmounted');
    app?.unmount();
    app = null;
  },
  update(data: any) {
    console.log('vue35-app updated', data);
  },
};

// 独立运行时初始化
if (!(window as any).__MICRO_APP_ENVIRONMENT__) {
  app = createApp(App);
  app.use(router);
  app.use(ElementPlus);
  app.mount('#app');
}
```

#### 3.3.3 构建配置

配置Vite构建输出：

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  base: '/vue35/',
  plugins: [vue()],
  server: {
    port: 3002,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  // 其他配置
});
```

### 3.4 注意事项

- 确保使用history路由模式
- 正确配置publicPath为`/vue35/`
- 导出必要的生命周期钩子
- 处理独立运行和微前端环境的差异
- 注意Element Plus的样式隔离

## 4. React 19应用集成要点

### 4.1 技术栈概述

- 框架：React 19
- UI组件库：Ant Design
- 构建工具：Vite 8
- 语言：TypeScript 6
- 模块规范：ESM

### 4.2 初始化步骤

1. 使用Vite创建React项目：
   ```bash
   pnpm create vite@latest react19-app -- --template react-ts
   ```

2. 安装Ant Design：
   ```bash
   pnpm add antd
   ```

3. 配置项目结构：
   - 调整目录结构，符合项目规范
   - 配置TypeScript和Vite

### 4.3 核心配置要点

#### 4.3.1 路由配置

配置history路由：

```typescript
// router/index.tsx
import { createBrowserRouter } from 'react-router-dom';
import Home from '../views/Home';
import About from '../views/About';

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Home />,
    },
    {
      path: '/about',
      element: <About />,
    },
  ],
  {
    basename: '/react19',
  }
);

export default router;
```

#### 4.3.2 microApp集成

在`main.tsx`中处理microApp生命周期：

```typescript
// main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import router from './router';
import App from './App';
import 'antd/dist/reset.css';
import './index.css';

let root: any = null;

// 导出生命周期钩子
(window as any).microApp = {
  mount() {
    console.log('react19-app mounted');
    root = ReactDOM.createRoot(
      document.getElementById('root') as HTMLElement
    );
    root.render(
      <React.StrictMode>
        <RouterProvider router={router} />
      </React.StrictMode>
    );
  },
  unmount() {
    console.log('react19-app unmounted');
    root?.unmount();
    root = null;
  },
  update(data: any) {
    console.log('react19-app updated', data);
  },
};

// 独立运行时初始化
if (!(window as any).__MICRO_APP_ENVIRONMENT__) {
  root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
  );
  root.render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  );
}
```

#### 4.3.3 构建配置

配置Vite构建输出：

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/react19/',
  plugins: [react()],
  server: {
    port: 3003,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  // 其他配置
});
```

### 4.4 注意事项

- 确保使用history路由模式
- 正确配置publicPath为`/react19/`
- 导出必要的生命周期钩子
- 处理独立运行和微前端环境的差异
- 注意Ant Design的样式隔离

## 5. Next.js应用集成要点

### 5.1 技术栈概述

- 框架：Next.js（最新版本）
- 构建工具：Turbopack
- 语言：TypeScript 6
- 模块规范：ESM

### 5.2 初始化步骤

1. 使用create-next-app创建Next.js项目：
   ```bash
   pnpm create next-app@latest nextjs-app --typescript
   ```

2. 配置项目结构：
   - 调整目录结构，符合项目规范
   - 配置TypeScript和Next.js

### 5.3 核心配置要点

#### 5.3.1 路由配置

Next.js 13+使用App Router，配置路由前缀：

```typescript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/nextjs',
  // 其他配置
};

module.exports = nextConfig;
```

#### 5.3.2 microApp集成

在`pages/_app.tsx`中处理microApp生命周期：

```typescript
// pages/_app.tsx
import type { AppProps } from 'next/app';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}

export default MyApp;

// 导出生命周期钩子
if (typeof window !== 'undefined') {
  (window as any).microApp = {
    mount() {
      console.log('nextjs-app mounted');
    },
    unmount() {
      console.log('nextjs-app unmounted');
    },
    update(data: any) {
      console.log('nextjs-app updated', data);
    },
  };
}
```

#### 5.3.3 构建配置

配置Next.js构建：

```typescript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/nextjs',
  output: 'export',
  distDir: 'dist',
  // 其他配置
};

module.exports = nextConfig;
```

### 5.4 注意事项

- 确保使用history路由模式
- 正确配置basePath为`/nextjs`
- 导出必要的生命周期钩子
- 注意Next.js的静态导出配置
- 处理独立运行和微前端环境的差异

## 6. Nuxt.js应用集成要点

### 6.1 技术栈概述

- 框架：Nuxt.js（最新版本）
- 构建工具：官方默认构建工具
- 语言：TypeScript 6
- 模块规范：ESM

### 6.2 初始化步骤

1. 使用nuxi创建Nuxt.js项目：
   ```bash
   pnpm dlx nuxi init nuxtjs-app
   ```

2. 配置项目结构：
   - 调整目录结构，符合项目规范
   - 配置TypeScript和Nuxt.js

### 6.3 核心配置要点

#### 6.3.1 路由配置

配置路由前缀：

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  app: {
    baseURL: '/nuxtjs/',
  },
  // 其他配置
});
```

#### 6.3.2 microApp集成

在`plugins/micro-app.client.ts`中处理microApp生命周期：

```typescript
// plugins/micro-app.client.ts
export default defineNuxtPlugin((nuxtApp) => {
  // 导出生命周期钩子
  if (process.client) {
    (window as any).microApp = {
      mount() {
        console.log('nuxtjs-app mounted');
      },
      unmount() {
        console.log('nuxtjs-app unmounted');
      },
      update(data: any) {
        console.log('nuxtjs-app updated', data);
      },
    };
  }
});
```

#### 6.3.3 构建配置

配置Nuxt.js构建：

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  app: {
    baseURL: '/nuxtjs/',
  },
  ssr: false, // 禁用SSR，便于静态部署
  nitro: {
    output: {
      dir: 'dist',
    },
  },
  // 其他配置
});
```

### 6.4 注意事项

- 确保使用history路由模式
- 正确配置baseURL为`/nuxtjs/`
- 导出必要的生命周期钩子
- 注意Nuxt.js的静态导出配置
- 处理独立运行和微前端环境的差异

## 7. Angular应用集成要点

### 7.1 技术栈概述

- 框架：Angular（最新版本）
- 构建工具：Angular CLI
- 语言：TypeScript 6
- 模块规范：ESM

### 7.2 初始化步骤

1. 使用Angular CLI创建Angular项目：
   ```bash
   pnpm dlx @angular/cli new angular-app --strict --routing
   ```

2. 配置项目结构：
   - 调整目录结构，符合项目规范
   - 配置TypeScript和Angular

### 7.3 核心配置要点

#### 7.3.1 路由配置

配置路由前缀：

```typescript
// app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'about',
    component: AboutComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { enableTracing: false, useHash: false })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
```

#### 7.3.2 microApp集成

在`main.ts`中处理microApp生命周期：

```typescript
// main.ts
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

let platform: any = null;

// 导出生命周期钩子
(window as any).microApp = {
  mount() {
    console.log('angular-app mounted');
    platform = platformBrowserDynamic();
    platform.bootstrapModule(AppModule)
      .catch(err => console.error(err));
  },
  unmount() {
    console.log('angular-app unmounted');
    platform?.destroy();
    platform = null;
  },
  update(data: any) {
    console.log('angular-app updated', data);
  },
};

// 独立运行时初始化
if (!(window as any).__MICRO_APP_ENVIRONMENT__) {
  platform = platformBrowserDynamic();
  platform.bootstrapModule(AppModule)
    .catch(err => console.error(err));
}
```

#### 7.3.3 构建配置

配置Angular CLI构建：

```typescript
// angular.json
{
  "projects": {
    "angular-app": {
      "architect": {
        "build": {
          "options": {
            "baseHref": "/angular/",
            "outputPath": "dist",
            // 其他配置
          },
          // 其他配置
        },
        // 其他配置
      },
      // 其他配置
    }
  },
  // 其他配置
}
```

### 7.4 注意事项

- 确保使用history路由模式（useHash: false）
- 正确配置baseHref为`/angular/`
- 导出必要的生命周期钩子
- 处理独立运行和微前端环境的差异
- 注意Angular的样式隔离

## 8. 总结

本文档详细介绍了各应用的集成要点，包括技术栈概述、初始化步骤、核心配置要点、注意事项等。通过遵循这些集成要点，可以确保各应用正确集成到微前端架构中，实现不同框架应用的无缝集成与高效开发。

在实际集成过程中，可能会遇到各种问题，建议参考本项目的其他文档，如《常见问题解决方案》和《启动与部署手册》，或查阅相关框架的官方文档。
