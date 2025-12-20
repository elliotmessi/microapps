# 启动与部署手册

## 1. 启动脚本设计

### 1.1 启动脚本概述

项目采用统一的启动脚本，支持一键启动所有应用或指定应用，使用Node.js编写，基于concurrently实现多进程管理。

### 1.2 启动脚本实现

#### 1.2.1 脚本位置

- 统一启动脚本：`scripts/start.js`
- 构建脚本：`scripts/build.js`
- 统一测试脚本：`scripts/test.js`
- 脚本工具函数：`scripts/utils.js`

#### 1.2.2 脚本功能

| 功能 | 命令 | 说明 |
|------|------|------|
| 启动所有应用 | `pnpm dev` 或 `pnpm start --all` | 启动主应用和所有子应用 |
| 启动指定应用 | `pnpm start --app main,ts-app` | 启动指定应用，多个应用用逗号分隔 |
| 构建所有应用 | `pnpm build` | 构建所有应用 |
| 构建指定应用 | `pnpm build --app main,ts-app` | 构建指定应用 |
| 测试所有应用 | `pnpm test` | 运行所有应用的单元测试 |
| 测试指定应用 | `pnpm test --app main,ts-app` | 运行指定应用的单元测试 |

#### 1.2.3 脚本配置

应用启动配置位于`scripts/utils.js`中的`appsConfig`对象：

```javascript
const appsConfig = {
  'main': {
    name: '主应用',
    port: 3000,
    command: 'pnpm dev',
    cwd: path.resolve(__dirname, '../main'),
    testCommand: 'pnpm test',
  },
  'ts-app': {
    name: '纯TypeScript应用',
    port: 3001,
    command: 'pnpm dev',
    cwd: path.resolve(__dirname, '../apps/ts-app'),
    testCommand: 'pnpm test',
  },
  // 其他应用配置...
};
```

### 1.3 启动流程

1. 解析命令行参数，确定需要启动的应用
2. 根据应用配置，启动对应的开发服务器
3. 使用concurrently管理多个进程
4. 实时输出各应用的日志信息
5. 支持统一关闭所有应用

### 1.4 启动命令示例

#### 1.4.1 启动所有应用

```bash
pnpm dev
```

#### 1.4.2 启动指定应用

```bash
# 启动主应用和纯TypeScript应用
pnpm start --app main-app,ts-app

# 仅启动Vue 3.5应用和React 19应用
pnpm start --app vue35-app,react19-app
```

#### 1.4.3 查看帮助信息

```bash
pnpm start --help
```

## 2. 构建脚本设计

### 2.1 构建脚本概述

构建脚本用于统一构建所有应用或指定应用，支持不同框架的构建工具，输出构建产物到统一目录。

### 2.2 构建脚本实现

#### 2.2.1 脚本位置

- 构建脚本：`scripts/build.js`
- 统一测试脚本：`scripts/test.js`
- 构建配置：`scripts/utils.js`

#### 2.2.2 构建功能

| 功能 | 命令 | 说明 |
|------|------|------|
| 构建所有应用 | `pnpm build` | 构建所有应用 |
| 构建指定应用 | `pnpm build --app main,ts-app` | 构建指定应用 |
| 测试所有应用 | `pnpm test` | 运行所有应用的单元测试 |
| 测试指定应用 | `pnpm test --app main,ts-app` | 运行指定应用的单元测试 |

#### 2.2.3 构建配置

构建配置与启动配置共用`appsConfig`对象，添加了构建命令和测试命令：

```javascript
const appsConfig = {
  'main': {
    // 启动配置...
    buildCommand: 'pnpm build',
    testCommand: 'pnpm test',
  },
  // 其他应用配置...
};
```

### 2.3 统一测试脚本实现

#### 2.3.1 脚本功能

- 运行所有应用的单元测试
- 运行指定应用的单元测试
- 收集测试结果和覆盖率报告
- 支持并行或串行执行测试

#### 2.3.2 测试流程

1. 解析命令行参数，确定需要测试的应用
2. 根据应用配置，执行对应的测试命令
3. 收集测试结果和日志
4. 输出测试报告和覆盖率信息

#### 2.3.3 测试命令示例

```bash
# 运行所有应用的测试
pnpm test

# 运行主应用和纯TypeScript应用的测试
pnpm test --app main,ts-app

# 运行Vue 3.5应用和React 19应用的测试
pnpm test --app vue35-app,react19-app
```

### 2.4 构建流程

1. 解析命令行参数，确定需要构建的应用
2. 执行各应用的构建命令
3. 收集构建结果和日志
4. 输出构建报告

### 2.5 构建产物

各应用构建产物默认输出到应用目录下的`dist`文件夹，部署时可根据需要调整输出目录。

## 3. 部署方案

### 3.1 部署架构

#### 3.1.1 开发环境

- 本地开发：使用统一启动脚本启动所有应用
- 访问地址：http://localhost:3000（主应用）
- 应用间通过本地端口通信

#### 3.1.2 测试环境

- 服务器部署：使用Nginx反向代理
- 域名：test.example.com
- 各应用通过子路径访问：test.example.com/ts、test.example.com/vue35等

#### 3.1.3 生产环境

- 服务器部署：使用Nginx反向代理 + CDN加速
- 域名：example.com
- 各应用通过子路径访问：example.com/ts、example.com/vue35等
- 负载均衡：根据需要配置负载均衡

### 3.2 部署流程

#### 3.2.1 静态文件部署

1. 构建所有应用：`pnpm build`
2. 收集所有应用的构建产物
3. 将构建产物部署到静态文件服务器
4. 配置Nginx反向代理

#### 3.2.2 Docker容器化部署

1. 编写Dockerfile：每个应用一个Dockerfile
2. 编写docker-compose.yml：编排所有服务
3. 构建Docker镜像：`docker-compose build`
4. 启动服务：`docker-compose up -d`

### 3.3 部署配置

#### 3.3.1 Nginx配置示例

```nginx
server {
    listen 80;
    server_name example.com;

    # 主应用
    location / {
        root /usr/share/nginx/html/main-app;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # 纯TypeScript应用
    location /ts {
        root /usr/share/nginx/html/ts-app;
        index index.html;
        try_files $uri $uri/ /ts/index.html;
    }

    # Vue 3.5应用
    location /vue35 {
        root /usr/share/nginx/html/vue35-app;
        index index.html;
        try_files $uri $uri/ /vue35/index.html;
    }

    # React 19应用
    location /react19 {
        root /usr/share/nginx/html/react19-app;
        index index.html;
        try_files $uri $uri/ /react19/index.html;
    }

    # Next.js应用
    location /nextjs {
        root /usr/share/nginx/html/nextjs-app;
        index index.html;
        try_files $uri $uri/ /nextjs/index.html;
    }

    # Nuxt.js应用
    location /nuxtjs {
        root /usr/share/nginx/html/nuxtjs-app;
        index index.html;
        try_files $uri $uri/ /nuxtjs/index.html;
    }

    # Angular应用
    location /angular {
        root /usr/share/nginx/html/angular-app;
        index index.html;
        try_files $uri $uri/ /angular/index.html;
    }
}
```

#### 3.3.2 Dockerfile示例

以主应用为例：

```dockerfile
# 构建阶段
FROM node:20-alpine as build
WORKDIR /app
COPY main-app/package.json main-app/pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install
COPY main-app/ .
RUN pnpm build

# 运行阶段
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html/main-app
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### 3.3.3 docker-compose.yml示例

```yaml
version: '3.8'

services:
  # Nginx反向代理
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/conf.d/default.conf
      - ./dist:/usr/share/nginx/html
    depends_on:
      - main-app
      - ts-app
      - vue35-app
      - react19-app
      - nextjs-app
      - nuxtjs-app
      - angular-app

  # 主应用
  main-app:
    build:
      context: .
      dockerfile: Dockerfile.main-app
    expose:
      - "3000"

  # 纯TypeScript应用
  ts-app:
    build:
      context: .
      dockerfile: Dockerfile.ts-app
    expose:
      - "3001"

  # 其他应用...
```

## 4. 监控与维护

### 4.1 日志管理

- 开发环境：控制台输出日志
- 测试/生产环境：使用ELK或其他日志收集工具

### 4.2 错误监控

- 集成Sentry或其他错误监控工具
- 实时监控应用运行状态
- 自动告警机制

### 4.3 性能监控

- 使用Lighthouse定期检测页面性能
- 集成Google Analytics或其他分析工具
- 监控应用加载时间和运行时性能

### 4.4 维护流程

1. 定期更新依赖
2. 定期备份数据
3. 定期检查应用运行状态
4. 及时修复安全漏洞
5. 优化应用性能

## 5. 扩展方案

### 5.1 新应用集成

1. 在`sub-apps`目录下创建新应用
2. 配置应用构建和启动命令
3. 在`scripts/utils.js`中添加应用配置
4. 在主应用中注册新应用
5. 测试新应用与主应用的集成

### 5.2 框架升级

1. 评估框架升级影响
2. 制定升级计划
3. 逐个应用升级
4. 测试升级后应用的兼容性
5. 灰度发布升级后的应用

## 6. 常见问题解决方案

### 6.1 应用启动失败

- 检查端口是否被占用
- 检查依赖是否安装完整
- 查看应用日志，定位错误原因

### 6.2 应用集成失败

- 检查应用注册配置是否正确
- 检查路由配置是否冲突
- 检查通信机制是否正常

### 6.3 样式冲突

- 确保启用了microApp的样式隔离
- 检查是否使用了全局选择器
- 尝试使用CSS Modules或Shadow DOM

### 6.4 性能问题

- 优化应用加载速度
- 减少应用间通信频率
- 优化代码质量

## 7. 总结

本启动与部署手册详细介绍了项目的启动脚本设计、构建流程和部署方案，提供了多种部署方式供选择，支持快速集成新应用和框架升级，确保项目的高效开发和稳定运行。
