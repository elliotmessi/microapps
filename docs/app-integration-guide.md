# 各应用集成要点说明

## 1. 主应用集成要点

### 1.1 技术栈概述

- 框架：Vue 3.6
- 构建工具：Vite 8（最新alpha版本）
- 语言：TypeScript 6
- 模块规范：ESM
- 微前端框架：microApp
- CSS框架：Tailwind CSS
- 测试框架：Vitest
- 代码格式化：Biome

### 1.2 初始化步骤

1. 使用Vite创建Vue 3项目：
   ```bash
   pnpm create vite@latest main -- --template vue-ts
   ```
   注意：Vite 8尚处于alpha阶段，需要使用特定命令安装

2. 安装依赖：
   ```bash
   cd main
   pnpm add @micro-zoe/micro-app
   pnpm add -D tailwindcss postcss autoprefixer vitest biome
   ```

3. 初始化Tailwind CSS：
   ```bash
   pnpm dlx tailwindcss init -p
   ```

4. 配置TypeScript、Vite、Tailwind CSS、Vitest和Biome：
   - 确保使用ES模块规范
   - 配置history路由
   - 配置Tailwind CSS
   - 配置Vitest
   - 配置Biome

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

### 1.5 上下布局界面实现

主应用需要构建一个上下布局界面：
- 顶部：子应用菜单，用于切换不同的子应用
- 下方：子应用容器，用于承载当前激活的子应用

实现示例：

```vue
<template>
  <div class="min-h-screen flex flex-col">
    <!-- 顶部子应用菜单 -->
    <header class="bg-white shadow-md p-4">
      <nav>
        <ul class="flex space-x-4">
          <li>
            <router-link to="/" class="text-blue-600 hover:text-blue-800">首页</router-link>
          </li>
          <li>
            <router-link to="/ts" class="text-blue-600 hover:text-blue-800">纯TypeScript应用</router-link>
          </li>
          <li>
            <router-link to="/vue35" class="text-blue-600 hover:text-blue-800">Vue 3.5应用</router-link>
          </li>
          <li>
            <router-link to="/react19" class="text-blue-600 hover:text-blue-800">React 19应用</router-link>
          </li>
          <li>
            <router-link to="/nextjs" class="text-blue-600 hover:text-blue-800">Next.js应用</router-link>
          </li>
          <li>
            <router-link to="/nuxtjs" class="text-blue-600 hover:text-blue-800">Nuxt.js应用</router-link>
          </li>
          <li>
            <router-link to="/angular" class="text-blue-600 hover:text-blue-800">Angular应用</router-link>
          </li>
        </ul>
      </nav>
    </header>

    <!-- 下方子应用容器 -->
    <main class="flex-1 p-4">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
// 主应用布局组件
</script>

<style scoped>
/* 可以使用Tailwind CSS，这里不需要额外的样式 */
</style>
```

### 1.6 注意事项

- 确保使用history路由模式
- 正确配置子应用的路由前缀
- 注意样式隔离配置
- 合理设计全局状态管理
- 确保应用注册信息正确
- 注意Vite 8尚处于alpha阶段，可能需要特殊处理

## 2. 纯TypeScript应用集成要点

### 2.1 技术栈概述

- 技术栈：pnpm + Vite 8 + TypeScript 6 + ESM + Tailwind CSS + Vitest + Biome
- 功能定位：基础工具库或独立功能模块展示

### 2.2 初始化步骤

1. 使用Vite创建TypeScript项目：
   ```bash
   pnpm create vite@latest apps/ts-app -- --template vanilla-ts
   ```
   注意：Vite 8尚处于alpha阶段，需要使用特定命令安装

2. 安装依赖：
   ```bash
   cd apps/ts-app
   pnpm add -D tailwindcss postcss autoprefixer vitest biome
   ```

3. 初始化Tailwind CSS：
   ```bash
   pnpm dlx tailwindcss init -p
   ```

4. 配置项目结构：
   - 调整目录结构，符合项目规范
   - 配置TypeScript、Vite、Tailwind CSS、Vitest和Biome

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
import './index.css'; // Tailwind CSS入口文件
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
  test: {
    // Vitest配置
    environment: 'jsdom',
  },
  // 其他配置
});
```

#### 2.3.4 Tailwind CSS配置

```typescript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

```css
/* index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 2.4 注意事项

- 确保使用history路由模式
- 正确配置publicPath为`/ts/`
- 导出必要的生命周期钩子
- 处理独立运行和微前端环境的差异
- 注意Vite 8尚处于alpha阶段，可能需要特殊处理

## 3. Vue 3.5应用集成要点

### 3.1 技术栈概述

- 框架：Vue 3.5
- UI组件库：Element Plus
- 构建工具：Vite 8（最新alpha版本）
- 语言：TypeScript 6
- 模块规范：ESM
- CSS框架：Tailwind CSS
- 测试框架：Vitest
- 代码格式化：Biome

### 3.2 初始化步骤

1. 使用Vite创建Vue 3项目：
   ```bash
   pnpm create vite@latest apps/vue35-app -- --template vue-ts
   ```
   注意：Vite 8尚处于alpha阶段，需要使用特定命令安装

2. 安装依赖：
   ```bash
   cd apps/vue35-app
   pnpm add element-plus
   pnpm add -D tailwindcss postcss autoprefixer vitest biome
   ```

3. 初始化Tailwind CSS：
   ```bash
   pnpm dlx tailwindcss init -p
   ```

4. 配置项目结构：
   - 调整目录结构，符合项目规范
   - 配置TypeScript、Vite、Tailwind CSS、Vitest和Biome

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
import './index.css'; // Tailwind CSS入口文件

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
  test: {
    // Vitest配置
    environment: 'jsdom',
    framework: 'vue',
  },
  // 其他配置
});
```

#### 3.3.4 Tailwind CSS配置

```typescript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  // 与Element Plus样式兼容配置
  corePlugins: {
    preflight: false,
  },
}
```

```css
/* index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 3.4 注意事项

- 确保使用history路由模式
- 正确配置publicPath为`/vue35/`
- 导出必要的生命周期钩子
- 处理独立运行和微前端环境的差异
- 注意Element Plus与Tailwind CSS的样式兼容
- 注意Vite 8尚处于alpha阶段，可能需要特殊处理

## 4. React 19应用集成要点

### 4.1 技术栈概述

- 框架：React 19
- UI组件库：Ant Design
- 构建工具：Vite 8（最新alpha版本）
- 语言：TypeScript 6
- 模块规范：ESM
- CSS框架：Tailwind CSS
- 测试框架：Vitest
- 代码格式化：Biome

### 4.2 初始化步骤

1. 使用Vite创建React项目：
   ```bash
   pnpm create vite@latest apps/react19-app -- --template react-ts
   ```
   注意：Vite 8尚处于alpha阶段，需要使用特定命令安装

2. 安装依赖：
   ```bash
   cd apps/react19-app
   pnpm add antd
   pnpm add -D tailwindcss postcss autoprefixer vitest biome
   ```

3. 初始化Tailwind CSS：
   ```bash
   pnpm dlx tailwindcss init -p
   ```

4. 配置项目结构：
   - 调整目录结构，符合项目规范
   - 配置TypeScript、Vite、Tailwind CSS、Vitest和Biome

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
import './index.css'; // Tailwind CSS入口文件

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
  test: {
    // Vitest配置
    environment: 'jsdom',
    framework: 'react',
  },
  // 其他配置
});
```

#### 4.3.4 Tailwind CSS配置

```typescript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  // 与Ant Design样式兼容配置
  corePlugins: {
    preflight: false,
  },
};
```

```css
/* index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 4.4 注意事项

- 确保使用history路由模式
- 正确配置publicPath为`/react19/`
- 导出必要的生命周期钩子
- 处理独立运行和微前端环境的差异
- 注意Ant Design与Tailwind CSS的样式兼容
- 注意Vite 8尚处于alpha阶段，可能需要特殊处理

## 5. Next.js应用集成要点

### 5.1 技术栈概述

- 框架：Next.js（最新版本）
- 构建工具：Turbopack
- 语言：TypeScript 6
- 模块规范：ESM
- CSS框架：Tailwind CSS
- 测试框架：Vitest
- 代码格式化：Biome

### 5.2 初始化步骤

1. 使用create-next-app创建Next.js项目：
   ```bash
   pnpm create next-app@latest apps/nextjs-app --typescript
   ```

2. 安装依赖：
   ```bash
   cd apps/nextjs-app
   pnpm add -D tailwindcss postcss autoprefixer vitest biome
   ```

3. 初始化Tailwind CSS：
   ```bash
   pnpm dlx tailwindcss init -p
   ```

4. 配置项目结构：
   - 调整目录结构，符合项目规范
   - 配置TypeScript、Next.js、Tailwind CSS、Vitest和Biome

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

创建客户端组件`micro-app-client.tsx`处理microApp生命周期：

```typescript
// app/micro-app-client.tsx
'use client';

import { useEffect } from 'react';

const MicroAppClient = () => {
  useEffect(() => {
    // Register microApp lifecycle hooks on client side
    if (typeof window !== 'undefined') {
      ;(window as any).microApp = {
        mount() {
          console.log('Next.js app mounted');
        },
        unmount() {
          console.log('Next.js app unmounted');
        },
        update(data: any) {
          console.log('Next.js app update:', data);
        }
      };
    }
  }, []);

  return null;
};

export default MicroAppClient;
```

在`app/layout.tsx`中引入该组件：

```typescript
// app/layout.tsx
import type { Metadata } from "next";
import MicroAppClient from './micro-app-client';

// 其他配置...

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MicroAppClient />
        {children}
      </body>
    </html>
  );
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

#### 5.3.4 Tailwind CSS配置

```typescript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

```css
/* app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 5.4 注意事项

- 确保使用history路由模式
- 正确配置basePath为`/nextjs`
- 导出必要的生命周期钩子
- 注意Next.js的静态导出配置
- 处理独立运行和微前端环境的差异
- 注意Next.js与Tailwind CSS的样式兼容

## 6. Nuxt.js应用集成要点

### 6.1 技术栈概述

- 框架：Nuxt.js（最新版本）
- 构建工具：官方默认构建工具
- 语言：TypeScript 6
- 模块规范：ESM
- CSS框架：Tailwind CSS
- 测试框架：Vitest
- 代码格式化：Biome

### 6.2 初始化步骤

1. 使用nuxi创建Nuxt.js项目：
   ```bash
   pnpm dlx nuxi init apps/nuxtjs-app
   ```

2. 安装依赖：
   ```bash
   cd apps/nuxtjs-app
   pnpm add -D tailwindcss postcss autoprefixer vitest biome
   ```

3. 初始化Tailwind CSS：
   ```bash
   pnpm dlx tailwindcss init -p
   ```

4. 配置项目结构：
   - 调整目录结构，符合项目规范
   - 配置TypeScript、Nuxt.js、Tailwind CSS、Vitest和Biome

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

在`app/app.vue`中直接处理microApp生命周期：

```vue
<script setup>
// 其他导入...

// 添加 microApp 生命周期钩子
if (process.client) {
  // @ts-ignore
  window.microApp = {
    mount() {
      console.log('Nuxt.js app mounted')
    },
    unmount() {
      console.log('Nuxt.js app unmounted')
    },
    update(data) {
      console.log('Nuxt.js app update:', data)
    }
  }
}
</script>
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

#### 6.3.4 Tailwind CSS配置

```typescript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

### 6.4 注意事项

- 确保使用history路由模式
- 正确配置baseURL为`/nuxtjs/`
- 导出必要的生命周期钩子
- 注意Nuxt.js的静态导出配置
- 处理独立运行和微前端环境的差异
- 注意Nuxt.js与Tailwind CSS的样式兼容

## 7. Angular应用集成要点

### 7.1 技术栈概述

- 框架：Angular（最新版本）
- 构建工具：Angular CLI
- 语言：TypeScript 6
- 模块规范：ESM
- CSS框架：Tailwind CSS
- 测试框架：Vitest
- 代码格式化：Biome

### 7.2 初始化步骤

1. 使用Angular CLI创建Angular项目：
   ```bash
   pnpm dlx @angular/cli new apps/angular-app --strict --routing
   ```

2. 安装依赖：
   ```bash
   cd apps/angular-app
   pnpm add -D tailwindcss postcss autoprefixer vitest biome
   ```

3. 初始化Tailwind CSS：
   ```bash
   pnpm dlx tailwindcss init -p
   ```

4. 配置项目结构：
   - 调整目录结构，符合项目规范
   - 配置TypeScript、Angular、Tailwind CSS、Vitest和Biome

### 7.3 核心配置要点

#### 7.3.1 路由配置

Angular 17+ 使用独立组件和路由配置，不再需要 NgModule：

```typescript
// app/app.routes.ts
import { Routes } from '@angular/router';
import { App } from './app';

const routes: Routes = [
  {
    path: '',
    component: App,
  },
];

export const appRoutes = routes;
```

在 `app.config.ts` 中配置路由：

```typescript
// app/app.config.ts
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(appRoutes),
  ],
};
```

#### 7.3.2 microApp集成

在`main.ts`中处理microApp生命周期：

```typescript
// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import './styles.css'; // Tailwind CSS入口文件

const initApp = async () => {
  const app = await bootstrapApplication(App, appConfig);
  return app;
};

// microApp 生命周期钩子
if (typeof window !== 'undefined') {
  (window as any).microApp = {
    mount() {
      console.log('Angular app mounted');
      return initApp();
    },
    unmount() {
      console.log('Angular app unmounted');
      // 在 Angular 21 中，bootstrapApplication 返回的对象没有 destroy 方法，由 microApp 框架处理卸载
    },
    update(data: any) {
      console.log('Angular app update:', data);
    }
  };
}

// 独立运行时直接初始化
if (!(window as any).__MICRO_APP_ENVIRONMENT__) {
  initApp().catch((err) => console.error(err));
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

#### 7.3.4 Tailwind CSS配置

```typescript
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

```css
/* src/styles.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 7.4 注意事项

- 确保使用history路由模式（useHash: false）
- 正确配置baseHref为`/angular/`
- 导出必要的生命周期钩子
- 处理独立运行和微前端环境的差异
- 注意Angular与Tailwind CSS的样式兼容

## 8. 总结

本文档详细介绍了各应用的集成要点，包括技术栈概述、初始化步骤、核心配置要点、注意事项等。通过遵循这些集成要点，可以确保各应用正确集成到微前端架构中，实现不同框架应用的无缝集成与高效开发。

在实际集成过程中，可能会遇到各种问题，建议参考本项目的其他文档，如《常见问题解决方案》和《启动与部署手册》，或查阅相关框架的官方文档。
