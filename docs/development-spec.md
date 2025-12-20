# 开发规范

## 1. 代码规范

### 1.1 语言规范

#### 1.1.1 TypeScript规范

- 使用TypeScript 6版本
- 严格模式：`strict: true`
- 启用所有严格检查选项
- 使用ES模块规范

#### 1.1.2 语法规范

- 使用ES6+语法
- 优先使用箭头函数
- 优先使用解构赋值
- 优先使用模板字符串
- 优先使用let/const，避免使用var

#### 1.1.3 CSS规范

- 统一使用Tailwind CSS进行样式开发
- 建立共享样式库，存放于`shared/styles`目录
- 遵循Tailwind CSS最佳实践
- 避免使用传统CSS写法，除非必要
- 注意：配置Tailwind CSS时，请查询对应版本的官方文档，确保配置正确

#### 1.1.4 测试规范

- 统一使用Vitest进行单元测试
- 测试覆盖率要求：≥80%
- 测试文件与被测试文件同名，后缀`.spec.ts`或`.test.ts`
- 注意：配置Vitest时，请查询对应版本的官方文档，确保配置正确

#### 1.1.5 代码格式化规范

- 统一使用Biome进行代码格式化和lint
- 不使用ESLint
- 遵循Biome默认配置，必要时可调整
- 提交代码前必须通过Biome检查
- 注意：配置Biome时，请查询对应版本的官方文档，确保配置正确

#### 1.1.6 版本注意事项

- 所有框架和工具的配置，请务必查询对应版本的官方文档
- 不同版本的配置方式可能存在差异，尤其是处于alpha/beta阶段的版本
- 定期检查依赖版本更新，及时调整配置
- 记录配置变更，便于后续维护

### 1.2 代码风格

#### 1.2.1 缩进与换行

- 缩进：使用2个空格
- 换行：每行不超过120个字符
- 空行：适当使用空行分隔不同逻辑块

#### 1.2.2 命名规范

| 类型 | 命名规范 | 示例 |
|------|----------|------|
| 变量名 | 小驼峰命名法 | `userName` |
| 函数名 | 小驼峰命名法 | `getUserInfo()` |
| 类名 | 大驼峰命名法 | `UserService` |
| 接口名 | 大驼峰命名法，前缀I | `IUser` |
| 类型别名 | 大驼峰命名法 | `UserInfo` |
| 常量 | 全大写，下划线分隔 | `MAX_COUNT` |
| 文件命名 | 短横线分隔 | `user-service.ts` |
| 目录命名 | 短横线分隔 | `components-shared` |

#### 1.2.3 注释规范

- 类、函数、接口必须添加JSDoc注释
- 复杂逻辑必须添加单行注释
- 注释应清晰明了，避免冗余
- 注释使用中文

示例：

```typescript
/**
 * 用户服务类
 * 提供用户相关的业务逻辑
 */
class UserService {
  /**
   * 获取用户信息
   * @param userId 用户ID
   * @returns 用户信息
   */
  getUserInfo(userId: string): UserInfo {
    // 查询数据库获取用户信息
    const user = db.query(`SELECT * FROM users WHERE id = ?`, [userId]);
    return user;
  }
}
```

### 1.3 代码质量

- 避免使用全局变量
- 避免使用eval()
- 避免使用with()
- 避免嵌套过深（建议不超过4层）
- 函数职责单一，避免过长函数（建议不超过50行）
- 合理使用设计模式

## 2. 项目结构规范

### 2.1 目录结构

遵循统一的目录结构设计：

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
│   └── styles/            # 共享样式（包含Tailwind CSS配置）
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

### 2.2 应用目录结构

每个应用内部遵循以下目录结构：

```
app-name/
├── src/                    # 源代码目录
│   ├── assets/             # 静态资源
│   ├── components/         # 组件
│   ├── composables/        # Vue组合式函数（仅Vue应用）
│   ├── hooks/              # React hooks（仅React应用）
│   ├── layouts/            # 布局组件
│   ├── pages/              # 页面组件
│   ├── router/             # 路由配置
│   ├── stores/             # 状态管理
│   ├── services/           # API服务
│   ├── utils/              # 工具函数
│   ├── types/              # 类型定义
│   ├── styles/             # 样式文件（Tailwind CSS配置）
│   ├── main.ts             # 应用入口
│   └── App.vue             # 根组件（Vue应用）
│   └── App.tsx             # 根组件（React应用）
├── public/                 # 公共静态资源
├── .env.development        # 开发环境变量
├── .env.production         # 生产环境变量
├── vite.config.ts          # Vite配置
├── tsconfig.json           # TypeScript配置
├── biome.json              # Biome配置
└── package.json            # 依赖配置
```

### 2.3 文件组织

- 组件文件：一个组件一个文件
- 工具函数：按功能模块组织
- API服务：按业务模块组织
- 类型定义：按功能模块组织
- 共享样式：存放于`shared/styles`目录，供所有应用使用

## 3. 框架特定规范

### 3.1 Vue应用规范

#### 3.1.1 组件规范

- 使用组合式API
- 优先使用SFC（单文件组件）
- 组件命名：大驼峰命名法
- 组件props：使用TypeScript接口定义
- 组件事件：使用emit函数，明确事件类型

示例：

```vue
<template>
  <div class="user-card">
    <h3>{{ user.name }}</h3>
    <button @click="handleClick">点击</button>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';

interface User {
  id: string;
  name: string;
}

const props = defineProps<{
  user: User;
}>();

const emit = defineEmits<{
  click: [id: string];
}>();

const handleClick = () => {
  emit('click', props.user.id);
};
</script>

<style scoped>
.user-card {
  padding: 16px;
  border: 1px solid #eee;
}
</style>
```

#### 3.1.2 状态管理

- 使用Pinia作为状态管理库
- 按功能模块划分store
- store命名：小驼峰命名法

### 3.2 React应用规范

#### 3.2.1 组件规范

- 使用函数组件
- 优先使用Hooks
- 组件命名：大驼峰命名法
- 使用TypeScript类型定义props和state

示例：

```tsx
import React from 'react';

interface User {
  id: string;
  name: string;
}

interface UserCardProps {
  user: User;
  onClick: (id: string) => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, onClick }) => {
  const handleClick = () => {
    onClick(user.id);
  };

  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <button onClick={handleClick}>点击</button>
    </div>
  );
};

export default UserCard;
```

#### 3.2.2 状态管理

- 优先使用Context API
- 复杂应用使用Redux Toolkit
- 按功能模块划分状态

### 3.3 其他框架规范

- Next.js应用：遵循Next.js官方最佳实践
- Nuxt.js应用：遵循Nuxt.js官方最佳实践
- Angular应用：遵循Angular官方最佳实践

## 4. 微前端集成规范

### 4.1 应用注册规范

- 所有子应用必须在主应用中注册
- 注册信息包括：应用名称、入口地址、路由前缀、容器ID等
- 应用名称必须唯一

### 4.2 路由规范

- 所有应用统一使用history路由模式
- 子应用路由必须添加前缀，与主应用路由区分
- 路由配置应清晰明了，便于维护

### 4.3 通信规范

- 使用microApp提供的通信API
- 通信事件命名：短横线分隔，应用名称前缀
- 示例：`main-app:user-login`

### 4.4 样式隔离规范

- 启用microApp的样式隔离机制
- 避免使用全局选择器
- 应用样式使用scoped或CSS Modules
- 全局样式统一管理

## 5. 依赖管理规范

### 5.1 依赖版本

- 优先使用最新版本依赖
- 包括dev或alpha版本（实验性质项目）
- 定期更新依赖

### 5.2 依赖安装

- 统一使用pnpm安装依赖
- 避免重复安装依赖
- 公共依赖优先安装在根目录
- 应用特定依赖安装在应用目录

### 5.3 依赖配置

- 生产依赖：`dependencies`
- 开发依赖：`devDependencies`
-  peer依赖：`peerDependencies`

## 6. 构建规范

### 6.1 构建配置

- 原则上使用Vite 8构建（注意：Vite 8尚处于alpha阶段，需要使用特定命令安装：`pnpm create vite@latest <app-name> -- --template <template-name> -- --vite-version 8`）
- 特殊框架使用官方推荐构建工具
- 构建输出目录统一为`dist`
- 生成sourcemap用于调试

### 6.2 代码分割

- 按路由分割代码
- 按组件分割代码
- 按需加载第三方库

### 6.3 优化配置

- 启用tree-shaking
- 启用代码压缩
- 启用图片优化
- 启用字体优化

## 7. 测试规范

### 7.1 测试类型

- 单元测试：测试单个函数、组件
- 集成测试：测试多个组件或模块的交互
- E2E测试：测试完整的用户流程

### 7.2 测试覆盖率

- 单元测试覆盖率：≥80%
- 集成测试覆盖率：≥60%
- E2E测试覆盖率：≥40%

### 7.3 测试框架

- Vue应用：Vitest
- React应用：Jest 或 Vitest
- Angular应用：Karma + Jasmine
- E2E测试：Cypress

### 7.4 测试文件命名

- 测试文件与被测试文件同名，后缀`.spec.ts`或`.test.ts`
- 示例：`user-service.spec.ts`

## 8. 提交规范

### 8.1 提交信息格式

采用Conventional Commits规范：

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### 8.2 提交类型

- feat: 新功能
- fix: 修复bug
- docs: 文档更新
- style: 代码风格调整
- refactor: 代码重构
- test: 测试相关
- chore: 构建或工具相关

### 8.3 提交示例

```
feat(user): 添加用户注册功能

- 新增注册页面
- 新增注册API
- 新增注册表单验证

Closes #123
```

## 9. 分支管理规范

### 9.1 分支类型

- main: 主分支，用于发布生产版本
- develop: 开发分支，用于集成各功能分支
- feature/<feature-name>: 功能分支，用于开发新功能
- fix/<bug-name>: 修复分支，用于修复bug
- release/<version>: 发布分支，用于准备发布
- hotfix/<bug-name>: 热修复分支，用于紧急修复生产bug

### 9.2 分支流程

1. 从develop分支创建feature或fix分支
2. 开发完成后，提交PR到develop分支
3. 代码审查通过后，合并到develop分支
4. 准备发布时，从develop分支创建release分支
5. 发布完成后，合并release分支到main和develop分支
6. 紧急修复时，从main分支创建hotfix分支，修复完成后合并到main和develop分支

## 10. 文档规范

### 10.1 文档类型

- 架构设计文档
- 环境搭建指南
- 开发规范
- 启动与部署手册
- 常见问题解决方案
- 各应用集成要点说明

### 10.2 文档格式

- 使用Markdown格式
- 文档目录清晰
- 内容结构合理
- 定期更新文档

### 10.3 文档存放

所有文档统一存放于项目根目录下的`docs`目录中。

## 11. 安全规范

### 11.1 代码安全

- 避免使用eval()
- 避免使用innerHTML
- 防止XSS攻击
- 防止CSRF攻击
- 敏感信息加密存储

### 11.2 依赖安全

- 定期运行`pnpm audit`检查依赖安全
- 及时更新有安全漏洞的依赖
- 避免使用已知有安全问题的依赖

### 11.3 数据安全

- 敏感数据传输加密
- 数据存储加密
- 访问权限控制
- 数据备份策略

## 12. 性能规范

### 12.1 加载性能

- 应用懒加载
- 资源预加载
- 代码分割
- 缓存策略

### 12.2 运行时性能

- 减少DOM操作
- 优化重绘和回流
- 避免内存泄漏
- 优化事件处理

### 12.3 网络性能

- 减少HTTP请求次数
- 压缩请求和响应数据
- 使用CDN加速静态资源
- 优化API设计

## 13. 总结

本开发规范旨在统一项目开发流程和代码质量，提高开发效率和代码可维护性。所有开发人员必须严格遵守本规范，确保项目的高质量交付。
