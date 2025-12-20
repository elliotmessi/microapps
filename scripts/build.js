#!/usr/bin/env node

import { spawnSync } from 'child_process';
import { appsConfig, logger, getTargetApps } from './utils.js';

/**
 * 构建应用
 */
const buildApps = () => {
  const args = process.argv.slice(2);
  const targetApps = getTargetApps(args);
  
  logger.info(`准备构建以下应用: ${targetApps.map(app => appsConfig[app].name).join(', ')}`);

  let allSuccess = true;

  for (const app of targetApps) {
    const config = appsConfig[app];
    logger.info(`开始构建 ${config.name}...`);

    try {
      const result = spawnSync(config.buildCommand, { 
        cwd: config.cwd, 
        shell: true, 
        stdio: 'inherit' 
      });

      if (result.status === 0) {
        logger.success(`${config.name} 构建成功`);
      } else {
        logger.error(`${config.name} 构建失败，退出码: ${result.status}`);
        allSuccess = false;
      }
    } catch (error) {
      logger.error(`${config.name} 构建时出错: ${error.message}`);
      allSuccess = false;
    }
  }

  if (allSuccess) {
    logger.success('所有应用构建成功');
    process.exit(0);
  } else {
    logger.error('部分应用构建失败');
    process.exit(1);
  }
};

buildApps();
