// 应用配置管理
type AppNames = 'ts-app' | 'vue35-app' | 'react19-app' | 'nextjs-app' | 'nuxtjs-app' | 'angular-app'
export interface AppConfig {
  name: AppNames;
  url: string;
  baseroute: string;
}

// 从环境变量获取应用配置
export const getAppConfig = (): Record<AppNames, AppConfig> => {
  return {
    'ts-app': {
      name: 'ts-app',
      url: `${import.meta.env.VITE_TS_APP_PROTOCOL || 'http'}://${import.meta.env.VITE_TS_APP_HOST || 'localhost'}:${import.meta.env.VITE_TS_APP_PORT || '3001'}/ts/`,
      baseroute: '/ts/',
    },
    'vue35-app': {
      name: 'vue35-app',
      url: `${import.meta.env.VITE_VUE35_APP_PROTOCOL || 'http'}://${import.meta.env.VITE_VUE35_APP_HOST || 'localhost'}:${import.meta.env.VITE_VUE35_APP_PORT || '3002'}/vue35/`,
      baseroute: '/vue35/',
    },
    'react19-app': {
      name: 'react19-app',
      url: `${import.meta.env.VITE_REACT19_APP_PROTOCOL || 'http'}://${import.meta.env.VITE_REACT19_APP_HOST || 'localhost'}:${import.meta.env.VITE_REACT19_APP_PORT || '3003'}/react19/`,
      baseroute: '/react19/',
    },
    'nextjs-app': {
      name: 'nextjs-app',
      url: `${import.meta.env.VITE_NEXTJS_APP_PROTOCOL || 'http'}://${import.meta.env.VITE_NEXTJS_APP_HOST || 'localhost'}:${import.meta.env.VITE_NEXTJS_APP_PORT || '3004'}/nextjs`,
      baseroute: '/nextjs',
    },
    'nuxtjs-app': {
      name: 'nuxtjs-app',
      url: `${import.meta.env.VITE_NUXTJS_APP_PROTOCOL || 'http'}://${import.meta.env.VITE_NUXTJS_APP_HOST || 'localhost'}:${import.meta.env.VITE_NUXTJS_APP_PORT || '3005'}/nuxtjs/`,
      baseroute: '/nuxtjs/',
    },
    'angular-app': {
      name: 'angular-app',
      url: `${import.meta.env.VITE_ANGULAR_APP_PROTOCOL || 'http'}://${import.meta.env.VITE_ANGULAR_APP_HOST || 'localhost'}:${import.meta.env.VITE_ANGULAR_APP_PORT || '3006'}/angular/`,
      baseroute: '/angular/',
    },
  };
};

// 导出应用配置
export const appConfigs = getAppConfig();
