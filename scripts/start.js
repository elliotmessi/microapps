#!/usr/bin/env node

import { spawn } from "child_process"
import { appsConfig, logger, getTargetApps } from "./utils.js"

/**
 * 启动应用
 */
const startApps = () => {
  // 直接获取命令行参数，处理PowerShell中逗号被解析为空格的问题
  const args = process.argv.slice(2)

  // 打印调试信息
  logger.debug(`原始命令行参数: ${JSON.stringify(args)}`)

  const targetApps = getTargetApps(args)

  logger.info(`准备启动以下应用: ${targetApps.map(app => appsConfig[app].name).join(", ")}`)

  // 启动所有目标应用
  targetApps.forEach(app => {
    const config = appsConfig[app]
    let cmd = ""
    let cmdArgs = []

    // 根据应用类型构建命令和参数
    // 对于其他应用，解析原始命令并添加端口参数
    const commandParts = config.command.split(" ")
    cmd = commandParts[0]
    cmdArgs = commandParts.slice(1)
    // 其他应用（如Vite、React）使用 --port 参数
    cmdArgs.push("--port", config.port.toString())

    logger.info(`启动应用: ${config.name}，命令: ${cmd} ${cmdArgs.join(" ")}`)

    // 使用spawn直接启动应用，这样可以精确控制参数传递
    const child = spawn(cmd, cmdArgs, {
      cwd: config.cwd,
      shell: true,
      stdio: "inherit",
    })

    child.on("error", error => {
      logger.error(`启动应用 ${config.name} 时出错: ${error.message}`)
      process.exit(1)
    })

    child.on("close", code => {
      logger.info(`应用 ${config.name} 已关闭，退出码: ${code}`)
      // 如果有一个应用关闭，其他应用也应该关闭
      process.exit(code)
    })
  })
}

startApps()
