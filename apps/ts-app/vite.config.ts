import { defineConfig, loadEnv } from 'vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // 加载环境变量
  const env = loadEnv(mode, '../../', '')

  return {
    server: {
      port: parseInt(env.VITE_TS_APP_PORT || '3001'),
      host: true,
      origin: `${env.VITE_MAIN_PROTOCOL || 'http'}://${env.VITE_MAIN_HOST || 'localhost'}:${env.VITE_MAIN_PORT || '3000'}`,
      cors: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': '*',
      },
    },
    base: '/ts/',
  }
})
