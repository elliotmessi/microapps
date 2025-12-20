# 多框架微前端项目架构设计文档

## 1. 项目概述

本项目旨在构建一个基于microApp的多框架集成实验性项目，通过统一的技术规范和管理方案，实现不同前端框架应用的无缝集成与高效开发。

## 2. 技术栈规范

### 2.1 通用技术栈

| 类别 | 技术栈 | 版本要求 | 备注 |
|------|--------|----------|------|
| Node.js | Node.js | >= 24.0.0 | 所有环境Node.js版本要求 >= 24，Docker构建中也需要注意 |
| 包管理工具 | pnpm | >= 10.0.0 | 统一使用pnpm作为包管理器 |
| 构建工具 | Vite | 最新alpha版本（Vite 8） | 原则上所有应用采用Vite 8 + TypeScript 6 + ESM，注意Vite 8尚处于alpha阶段 |
| 特殊构建工具 | Next.js Turbopack、Angular CLI等 | 官方最新版 | 框架官方提供默认构建工具时使用官方推荐工具 |
| 微前端框架 | microApp | 最新版本 | 采用microApp作为微前端框架 |
| 路由模式 | history | - | 所有应用统一使用history路由模式 |
| CSS框架 | Tailwind CSS | 最新版本 | 所有应用统一使用Tailwind CSS，建立共享样式库 |
| 测试框架 | Vitest | 最新版本 | 所有应用单元测试优先使用Vitest |
| 代码格式化 | Biome | 最新版本 | 统一使用Biome进行代码格式化和lint，不使用ESLint |

### 2.2 应用架构详情

#### 2.2.1 主应用

| 项目 | 技术栈 | 版本要求 |
|------|--------|----------|
| 框架 | Vue | 3.6（最新版本） |
| 构建工具 | Vite | 8 |
| 语言 | TypeScript | 6 |
| 模块规范 | ESM | - |
| CSS框架 | Tailwind CSS | 最新版本 |
| 测试框架 | Vitest | 最新版本 |
| 代码格式化 | Biome | 最新版本 |
| 核心职责 | 应用注册管理、路由分发、全局状态管理、公共组件共享、样式隔离控制、上下布局界面（顶部子应用菜单，下方子应用容器） |

#### 2.2.2 子应用列表

| 应用名称 | 框架 | 版本 | UI组件库 | 技术栈 |
|----------|------|------|----------|--------|
| ts-app | 纯TypeScript | - | 无 | Vite 8 + TypeScript 6 + ESM + Tailwind CSS + Vitest + Biome |
| vue35-app | Vue | 3.5 | Element Plus | Vite 8 + TypeScript 6 + ESM + Tailwind CSS + Vitest + Biome |
| react19-app | React | 19 | Ant Design | Vite 8 + TypeScript 6 + ESM + Tailwind CSS + Vitest + Biome |
| nextjs-app | Next.js | 最新 | 无 | Turbopack + TypeScript 6 + ESM + Tailwind CSS + Vitest + Biome |
| nuxtjs-app | Nuxt.js | 最新 | 无 | 官方默认构建工具 + TypeScript 6 + ESM + Tailwind CSS + Vitest + Biome |
| angular-app | Angular | 最新 | 无 | Angular CLI + TypeScript 6 + ESM + Tailwind CSS + Vitest + Biome |

## 3. 项目结构设计

### 3.1 目录结构

```
multifw/
├── main/                  # 主应用（Vue 3.6）
│   ├── src/               # 主应用源代码
│   ├── public/            # 主应用静态资源
│   ├── vite.config.ts     # Vite配置
│   ├── tsconfig.json      # TypeScript配置
│   └── package.json       # 主应用依赖配置
├── apps/                  # 子应用集合
│   ├── ts-app/            # 纯TypeScript子应用
│   ├── vue35-app/         # Vue 3.5子应用
│   ├── react19-app/       # React 19子应用
│   ├── nextjs-app/        # Next.js子应用
│   ├── nuxtjs-app/        # Nuxt.js子应用
│   └── angular-app/       # Angular子应用
├── shared/                # 共享资源
│   ├── components/        # 共享组件
│   ├── utils/             # 共享工具函数
│   ├── types/             # 共享类型定义
│   └── styles/            # 共享样式（包含tailwindcss配置）
├── scripts/               # 脚本工具
│   ├── start.js           # 统一启动脚本
│   ├── build.js           # 统一构建脚本
│   ├── test.js            # 统一测试脚本
│   └── utils.js           # 脚本工具函数
├── docs/                  # 项目文档
├── pnpm-workspace.yaml    # pnpm workspace配置
├── package.json           # 根目录package.json
└── README.md              # 项目说明文档
```

### 3.2 应用间依赖关系

```
┌─────────────────────────────────────────────────────────────────┐
│                        Main App (Vue 3.6)                      │
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│ │  应用注册   │ │  路由分发   │ │  状态管理   │ │  样式隔离   │ │
│ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ │
└─────────────┬─────────────┬─────────────┬─────────────┬─────────┘
              │             │             │             │
┌─────────────▼─┐ ┌─────────▼─┐ ┌─────────▼─┐ ┌─────────▼─┐ ┌──────▼──────┐
│  ts-app       │ │ vue35-app  │ │ react19-app │ │ nextjs-app │ │ angular-app │
│  (纯TypeScript)│ │ (Vue 3.5)   │ │ (React 19)  │ │ (Next.js)  │ │ (Angular)   │
└───────────────┘ └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘
```

## 4. 微前端架构设计

### 4.1 microApp框架集成

#### 4.1.1 主应用配置

- 注册所有子应用
- 配置路由分发规则
- 设置样式隔离策略
- 实现全局状态管理

#### 4.1.2 子应用配置

- 导出生命周期钩子
- 配置路由前缀
- 实现样式隔离
- 配置通信机制

### 4.2 路由设计

| 应用 | 路由前缀 | 访问路径 |
|------|----------|----------|
| 主应用 | / | http://localhost:3000/ |
| ts-app | /ts | http://localhost:3000/ts |
| vue35-app | /vue35 | http://localhost:3000/vue35 |
| react19-app | /react19 | http://localhost:3000/react19 |
| nextjs-app | /nextjs | http://localhost:3000/nextjs |
| nuxtjs-app | /nuxtjs | http://localhost:3000/nuxtjs |
| angular-app | /angular | http://localhost:3000/angular |

## 5. 通信机制设计

### 5.1 主应用与子应用通信

- 使用microApp提供的通信API：`microApp.dispatch` 和 `microApp.addGlobalListener`
- 基于发布-订阅模式实现
- 支持双向通信

### 5.2 子应用之间通信

- 通过主应用作为中间层转发消息
- 实现方式：子应用A → 主应用 → 子应用B
- 支持多应用间的复杂通信场景

## 6. 状态管理设计

### 6.1 全局状态管理

- 主应用维护全局共享状态
- 使用Pinia作为Vue主应用的状态管理库
- 子应用通过通信API访问和修改全局状态
- 支持状态变更通知机制

### 6.2 应用私有状态

- 各应用独立管理私有状态
- 遵循各自框架的状态管理最佳实践
- Vue应用：Pinia
- React应用：Context API 或 Redux Toolkit
- 其他应用：框架默认状态管理方案

## 7. 样式隔离设计

### 7.1 样式隔离策略

- 使用microApp内置的样式隔离机制
- 主应用和子应用之间样式隔离
- 子应用之间样式隔离
- 支持全局样式共享

### 7.2 样式管理规范

- 全局样式：放置于主应用，通过microApp配置共享给子应用
- 应用私有样式：各应用独立管理
- CSS命名规范：建议使用BEM命名规范
- 避免使用全局选择器

## 8. 扩展性设计

### 8.1 新应用集成扩展

- 提供统一的应用注册接口
- 标准化子应用接入流程
- 支持动态注册和卸载应用

### 8.2 框架版本升级方案

- 模块化设计，便于框架升级
- 提供版本兼容测试机制
- 支持灰度升级策略

## 9. 性能优化设计

### 9.1 加载优化

- 应用懒加载
- 资源预加载
- 代码分割
- 缓存策略

### 9.2 运行时优化

- 减少应用间通信频率
- 优化全局状态更新机制
- 合理使用样式隔离
- 避免内存泄漏

## 10. 安全性设计

### 10.1 应用隔离

- 基于microApp的沙箱机制
- 限制子应用的DOM访问权限
- 防止XSS攻击

### 10.2 通信安全

- 消息验证机制
- 防止恶意消息注入
- 权限控制

## 11. 监控与调试

### 11.1 监控方案

- 集成应用性能监控
- 错误捕获与上报
- 日志管理

### 11.2 调试工具

- microApp调试工具
- 浏览器开发者工具
- 应用专属调试工具

## 12. 结论

本架构设计文档详细描述了多框架微前端项目的技术栈、目录结构、微前端集成方案、通信机制、状态管理、样式隔离等关键设计点。通过该架构设计，可以实现不同前端框架应用的无缝集成与高效开发，为后续项目实施提供了详细的技术指导。
