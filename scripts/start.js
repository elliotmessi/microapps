#!/usr/bin/env node

import { spawn } from 'child_process';
import concurrently from 'concurrently';
import { appsConfig, logger, getTargetApps } from './utils.js';

/**
 * 启动应用
 */
const startApps = () => {
  // 直接获取命令行参数，处理PowerShell中逗号被解析为空格的问题
  const args = process.argv.slice(2);
  
  // 打印调试信息
  logger.debug(`原始命令行参数: ${JSON.stringify(args)}`);
  
  const targetApps = getTargetApps(args);
  
  logger.info(`准备启动以下应用: ${targetApps.map(app => appsConfig[app].name).join(', ')}`);

  const commands = targetApps.map(app => {
    const config = appsConfig[app];
    return {
      command: config.command,
      name: config.name,
      cwd: config.cwd,
      prefixColor: 'auto',
    };
  });

  try {
    const { result } = concurrently(commands, {
      killOthers: ['failure', 'success'],
      prefix: '[{name}]',
      restartTries: 0,
      restartDelay: 0,
    });

    result.then(
      () => {
        logger.success('所有应用已成功关闭');
        process.exit(0);
      },
      (error) => {
        logger.error(`应用启动失败: ${error.message}`);
        process.exit(1);
      }
    );
  } catch (error) {
    logger.error(`启动应用时出错: ${error.message}`);
    process.exit(1);
  }
};

startApps();
