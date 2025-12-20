# 环境搭建指南

## 1. 系统要求

### 1.1 操作系统

- Windows 10/11 (64位)
- macOS 10.15+
- Linux (Ubuntu 20.04+, CentOS 8+)

### 1.2 硬件要求

- CPU: 4核及以上
- 内存: 8GB及以上
- 磁盘空间: 50GB及以上

## 2. 依赖安装

### 2.1 Node.js安装

1. **安装nvm（Node Version Manager）**

   - Windows: 下载并安装 [nvm-windows](https://github.com/coreybutler/nvm-windows/releases)
   - macOS/Linux: 执行以下命令
     ```bash
     curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
     ```

2. **安装Node.js 24或以上版本**

   ```bash
   nvm install 24
   nvm use 24
   ```

3. **验证Node.js版本**

   ```bash
   node -v
   npm -v
   ```
   确保Node.js版本 >= 24.0.0

### 2.2 pnpm安装

```bash
npm install -g pnpm@10
```

验证pnpm版本：

```bash
pnpm -v
```
   确保pnpm版本 >= 10.0.0

### 2.3 其他依赖

根据需要安装其他依赖：

- Git: 用于版本控制
- Docker: 用于容器化部署（可选）
- IDE: VS Code 或 WebStorm

## 3. 项目初始化

### 3.1 克隆项目

```bash
git clone <项目仓库地址>
cd multifw
```

### 3.2 安装依赖

使用pnpm安装所有依赖：

```bash
pnpm install
```

### 3.3 初始化各应用

项目采用pnpm workspace管理，安装根目录依赖后，会自动安装所有子应用依赖。

## 4. 开发环境配置

### 4.1 IDE配置

#### 4.1.1 VS Code推荐插件

- Volar: Vue 3支持
- TypeScript Vue Plugin (Volar)
- ESLint
- Prettier - Code formatter
- GitLens
- Docker (可选)

#### 4.1.2 配置文件

项目根目录提供了VS Code配置文件：

- `.vscode/settings.json`: VS Code设置
- `.vscode/extensions.json`: 推荐插件列表

### 4.2 环境变量配置

各应用的环境变量配置：

- 主应用：`main-app/.env.development`
- 子应用：`sub-apps/<app-name>/.env.development`

## 5. 启动应用

### 5.1 一键启动所有应用

```bash
pnpm dev
```

### 5.2 启动指定应用

```bash
# 启动主应用和特定子应用
pnpm start --app main-app,ts-app,vue35-app

# 仅启动主应用
pnpm start --app main-app

# 仅启动子应用
pnpm start --app ts-app,vue35-app
```

### 5.3 访问应用

| 应用名称 | 访问地址 |
|----------|----------|
| 主应用 | http://localhost:3000 |
| ts-app | http://localhost:3000/ts |
| vue35-app | http://localhost:3000/vue35 |
| react19-app | http://localhost:3000/react19 |
| nextjs-app | http://localhost:3000/nextjs |
| nuxtjs-app | http://localhost:3000/nuxtjs |
| angular-app | http://localhost:3000/angular |

## 6. 常见问题解决

### 6.1 依赖安装失败

- 确保pnpm版本为最新
- 清理pnpm缓存：`pnpm store prune`
- 检查网络连接
- 尝试使用`pnpm install --force`强制安装

### 6.2 应用启动失败

- 检查端口是否被占用
- 检查环境变量配置
- 查看控制台错误信息
- 尝试清理node_modules并重新安装依赖

### 6.3 样式冲突

- 确保启用了microApp的样式隔离
- 检查是否使用了全局选择器
- 尝试使用CSS Modules或Shadow DOM

## 7. 开发流程

### 7.1 代码提交规范

采用Conventional Commits规范：

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

常见type：
- feat: 新功能
- fix: 修复bug
- docs: 文档更新
- style: 代码风格调整
- refactor: 代码重构
- test: 测试相关
- chore: 构建或工具相关

### 7.2 分支管理

- main: 主分支，用于发布生产版本
- develop: 开发分支，用于集成各功能分支
- feature/<feature-name>: 功能分支，用于开发新功能
- fix/<bug-name>: 修复分支，用于修复bug

## 8. 构建与部署

### 8.1 构建命令

```bash
# 构建所有应用
pnpm build

# 构建指定应用
pnpm build --app main-app,ts-app
```

### 8.2 部署流程

根据部署环境选择合适的部署方式：

- 静态文件部署：直接部署构建产物
- Docker容器化部署：使用Dockerfile构建镜像并部署
- 云平台部署：根据云平台要求配置部署流程

## 9. 测试

### 9.1 单元测试

各应用独立配置单元测试：

- Vue应用：Vitest
- React应用：Jest 或 Vitest
- Angular应用：Karma + Jasmine

### 9.2 集成测试

使用Cypress进行集成测试。

### 9.3 运行测试

```bash
# 运行主应用测试
cd main-app
pnpm test

# 运行子应用测试
cd sub-apps/<app-name>
pnpm test
```

## 10. 性能监控

### 10.1 开发环境监控

- 使用Chrome DevTools进行性能分析
- 使用Lighthouse进行页面性能测试

### 10.2 生产环境监控

根据需要集成监控工具：

- Sentry: 错误监控
- Datadog: 性能监控
- Google Analytics: 流量分析

## 11. 安全检查

### 11.1 依赖安全检查

定期运行依赖安全检查：

```bash
pnpm audit
```

### 11.2 代码安全检查

使用ESLint进行代码安全检查：

```bash
pnpm lint
```

## 12. 版本管理

项目采用语义化版本管理：

- MAJOR: 不兼容的API变更
- MINOR: 向下兼容的功能性新增
- PATCH: 向下兼容的问题修正

## 13. 文档更新

项目文档位于`docs`目录，定期更新文档：

- 架构设计文档
- 环境搭建指南
- 开发规范
- 启动与部署手册
- 常见问题解决方案
- 各应用集成要点说明

## 14. 总结

本指南详细介绍了多框架微前端项目的环境搭建流程，包括依赖安装、项目初始化、开发环境配置、应用启动等内容。通过本指南，可以快速搭建开发环境并开始项目开发。
