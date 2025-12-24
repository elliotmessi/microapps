// 路由类型定义

// 路由参数类型
export interface RouteParams {
  [key: string]: string;
}

// 路由位置信息
export interface Location {
  pathname: string;
  search: string;
  hash: string;
  state: any;
  key: string;
}

// 路由配置类型
export interface RouteConfig {
  path: string;
  element: any;
  name?: string;
  children?: RouteConfig[];
  beforeEnter?: (to: RouteContext, from: RouteContext) => boolean | void;
}

// 路由上下文类型
export interface RouteContext {
  path: string;
  params: RouteParams;
  location: Location;
  name?: string;
}

// 导航函数类型
export type NavigateFunction = (to: string, options?: NavigateOptions) => void;

// 导航选项类型
export interface NavigateOptions {
  replace?: boolean;
  state?: any;
}
