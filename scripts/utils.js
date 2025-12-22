import path from "path"
import { fileURLToPath } from "url"
import chalk from "chalk"

// 在ES模块中获取__dirname的替代方法
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/**
 * 应用配置
 */
export const appsConfig = {
  main: {
    name: "主应用",
    port: 3000,
    command: "pnpm dev",
    cwd: path.resolve(__dirname, "../main"),
    buildCommand: "pnpm build",
    testCommand: "pnpm test",
  },
  "ts-app": {
    name: "纯TypeScript应用",
    port: 3001,
    command: "pnpm dev",
    cwd: path.resolve(__dirname, "../apps/ts-app"),
    buildCommand: "pnpm build",
    testCommand: "pnpm test",
  },
  "vue35-app": {
    name: "Vue 3.5应用",
    port: 3002,
    command: "pnpm dev",
    cwd: path.resolve(__dirname, "../apps/vue35-app"),
    buildCommand: "pnpm build",
    testCommand: "pnpm test",
  },
  "react19-app": {
    name: "React 19应用",
    port: 3003,
    command: "pnpm dev",
    cwd: path.resolve(__dirname, "../apps/react19-app"),
    buildCommand: "pnpm build",
    testCommand: "pnpm test",
  },
  "nextjs-app": {
    name: "Next.js应用",
    port: 3004,
    command: "pnpm dev",
    cwd: path.resolve(__dirname, "../apps/nextjs-app"),
    buildCommand: "pnpm build",
    testCommand: "pnpm test",
  },
  "nuxtjs-app": {
    name: "Nuxt.js应用",
    port: 3005,
    command: "pnpm dev",
    cwd: path.resolve(__dirname, "../apps/nuxtjs-app"),
    buildCommand: "pnpm build",
    testCommand: "pnpm test",
  },
  "angular-app": {
    name: "Angular应用",
    port: 3006,
    command: "pnpm start",
    cwd: path.resolve(__dirname, "../apps/angular-app"),
    buildCommand: "pnpm build",
    testCommand: "pnpm test",
  },
}

/**
 * 日志工具
 */
export const logger = {
  info: message => {
    console.log(chalk.blue(`[INFO] ${message}`))
  },
  success: message => {
    console.log(chalk.green(`[SUCCESS] ${message}`))
  },
  error: message => {
    console.error(chalk.red(`[ERROR] ${message}`))
  },
  warning: message => {
    console.warn(chalk.yellow(`[WARNING] ${message}`))
  },
  debug: message => {
    if (process.env.DEBUG) {
      console.log(chalk.gray(`[DEBUG] ${message}`))
    }
  },
}

/**
 * 解析命令行参数
 */
export const parseArgs = args => {
  const result = {
    apps: [],
    all: false,
  }

  for (let i = 0; i < args.length; i++) {
    const arg = args[i]
    if (arg === "--all") {
      result.all = true
    } else if (arg === "--app" && args[i + 1]) {
      result.apps = args[i + 1].split(",")
      i++
    }
  }

  return result
}

/**
 * 获取需要操作的应用列表
 */
export const getTargetApps = args => {
  const parsedArgs = parseArgs(args)

  if (parsedArgs.all) {
    return Object.keys(appsConfig)
  }

  if (parsedArgs.apps.length > 0) {
    // 验证应用是否存在
    const invalidApps = parsedArgs.apps.filter(app => !appsConfig[app])
    if (invalidApps.length > 0) {
      logger.error(`无效的应用名: ${invalidApps.join(", ")}`)
      process.exit(1)
    }
    return parsedArgs.apps
  }

  // 默认只启动主应用
  return ["main"]
}
