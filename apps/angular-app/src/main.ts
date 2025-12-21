import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

const initApp = async () => {
  const app = await bootstrapApplication(App, appConfig);
  return app;
};

// microApp 生命周期钩子
if (typeof window !== 'undefined') {
  (window as any).microApp = {
    mount() {
      console.log('Angular app mounted');
      return initApp();
    },
    unmount() {
      console.log('Angular app unmounted');
      // 在 Angular 21 中，bootstrapApplication 返回的对象没有 destroy 方法，由 microApp 框架处理卸载
    },
    update(data: any) {
      console.log('Angular app update:', data);
    }
  };
}

// 独立运行时直接初始化
if (!(window as any).__MICRO_APP_ENVIRONMENT__) {
  initApp().catch((err) => console.error(err));
}
