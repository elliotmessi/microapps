// microApp 类型声明
declare interface Window {
  // 微前端环境标识
  __MICRO_APP_ENVIRONMENT__?: boolean;
  // 微前端应用实例
  microApp?: {
    mount: () => void;
    unmount: () => void;
    update: (data: any) => void;
  };
  // microApp 生命周期钩子
  onmount?: () => void;
  mount?: () => void;
}
