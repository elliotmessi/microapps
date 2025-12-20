#!/usr/bin/env node

import { spawnSync } from 'child_process';
import { appsConfig, logger, getTargetApps } from './utils.js';

/**
 * 运行应用测试
 */
const testApps = () => {
  const args = process.argv.slice(2);
  const targetApps = getTargetApps(args);
  
  logger.info(`准备运行以下应用的测试: ${targetApps.map(app => appsConfig[app].name).join(', ')}`);

  let allSuccess = true;

  for (const app of targetApps) {
    const config = appsConfig[app];
    logger.info(`开始运行 ${config.name} 的测试...`);

    try {
      const result = spawnSync(config.testCommand, { 
        cwd: config.cwd, 
        shell: true, 
        stdio: 'inherit' 
      });

      if (result.status === 0) {
        logger.success(`${config.name} 测试通过`);
      } else {
        logger.error(`${config.name} 测试失败，退出码: ${result.status}`);
        allSuccess = false;
      }
    } catch (error) {
      logger.error(`${config.name} 测试时出错: ${error.message}`);
      allSuccess = false;
    }
  }

  if (allSuccess) {
    logger.success('所有应用测试通过');
    process.exit(0);
  } else {
    logger.error('部分应用测试失败');
    process.exit(1);
  }
};

testApps();
