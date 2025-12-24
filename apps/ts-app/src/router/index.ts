import { html, render } from 'lit';
import type { Location, NavigateFunction, NavigateOptions, RouteConfig, RouteContext, RouteParams } from './types';

// 全局状态
let currentPath = '/';
let currentLocation: Location;
let currentParams: RouteParams = {};
let currentContext: RouteContext;
let routes: RouteConfig[] = [];
let routerListeners: Array<() => void> = [];
let routerBase = '';

// 获取当前位置
const getLocation = (): Location => {
  const { pathname, search, hash } = window.location;
  const path = pathname.replace(routerBase, '') || '/';
  return {
    pathname: path,
    search,
    hash,
    state: null,
    key: Date.now().toString()
  };
};

// 匹配路由
const matchRoute = (path: string): RouteConfig | null => {
  for (const route of routes) {
    const params = extractParams(route.path, path);
    if (params !== null) {
      currentParams = params;
      return route;
    }
  }
  return null;
};

// 提取路由参数
const extractParams = (routePath: string, currentPath: string): RouteParams | null => {
  const routeParts = routePath.split('/').filter(Boolean);
  const currentParts = currentPath.split('/').filter(Boolean);

  if (routeParts.length !== currentParts.length) {
    return null;
  }

  const params: RouteParams = {};
  for (let i = 0; i < routeParts.length; i++) {
    const routePart = routeParts[i];
    const currentPart = currentParts[i];
    if (routePart.startsWith(':')) {
      const paramName = routePart.slice(1);
      params[paramName] = currentPart;
    } else if (routePart !== currentPart) {
      return null;
    }
  }

  return params;
};

// 通知路由变化
const notifyListeners = () => {
  routerListeners.forEach(listener => listener());
};

// 处理路由变化
const handleRouteChange = () => {
  currentLocation = getLocation();
  currentPath = currentLocation.pathname;
  const matchedRoute = matchRoute(currentPath);

  if (matchedRoute) {
    // 更新路由上下文
    currentContext = {
      path: currentPath,
      params: currentParams,
      location: currentLocation,
      name: matchedRoute.name
    };

    // 执行路由守卫
    if (matchedRoute.beforeEnter) {
      const result = matchedRoute.beforeEnter(currentContext, currentContext);
      if (result === false) {
        return;
      }
    }

    notifyListeners();
  } else {
    console.warn(`No route match for path: ${currentPath}`);
  }
};

// 创建路由器
const createBrowserRouter = (routeConfig: RouteConfig[], options: any = {}) => {
  routes = routeConfig;
  routerBase = options.base || '';
  currentLocation = getLocation();
  currentPath = currentLocation.pathname;

  // 监听路由变化
  window.addEventListener('popstate', handleRouteChange);

  // 初始匹配路由
  handleRouteChange();

  return {
    navigate: navigate,
    go: go,
    back: back,
    forward: forward,
    getCurrentRoute: getCurrentRoute
  };
};

// 导航到指定路径
const navigate: NavigateFunction = (to: string, options: NavigateOptions = {}) => {
  const fullPath = `${routerBase}${to}`;
  const replace = options.replace || false;
  const state = options.state || null;

  if (replace) {
    window.history.replaceState(state, '', fullPath);
  } else {
    window.history.pushState(state, '', fullPath);
  }

  handleRouteChange();
};

// 前进或后退指定步数
const go = (delta: number) => {
  window.history.go(delta);
};

// 后退一步
const back = () => {
  go(-1);
};

// 前进一步
const forward = () => {
  go(1);
};

// 获取当前路由上下文
const getCurrentRoute = (): RouteContext => {
  return currentContext;
};

// 路由上下文提供者组件
const RouterProvider = () => {
  // 渲染当前匹配的路由
  const renderCurrentRoute = () => {
    const matchedRoute = matchRoute(currentPath);
    if (matchedRoute && matchedRoute.element) {
      return matchedRoute.element;
    }
    return html`<div>404 - Page Not Found</div>`;
  };

  // 创建容器元素
  const container = document.createElement('div');
  container.className = 'router-provider';

  // 渲染初始内容
  const update = () => {
    const content = renderCurrentRoute();
    render(content, container);
  };

  update();

  // 添加路由变化监听器
  routerListeners.push(update);

  return container;
};

// Route组件 - 用于声明式路由配置
const Route = (_props: RouteConfig) => {
  return null;
};

// useNavigate钩子 - 返回导航函数
const useNavigate = (): NavigateFunction => {
  return navigate;
};

// useRoute钩子 - 返回当前路由上下文
const useRoute = (): RouteContext => {
  return currentContext;
};

// useLocation钩子 - 返回当前位置信息
const useLocation = (): Location => {
  return currentLocation;
};

// useParams钩子 - 返回当前路由参数
const useParams = (): RouteParams => {
  return currentParams;
};

// 导出所有API
export {
  createBrowserRouter,
  RouterProvider,
  Route,
  useNavigate,
  useRoute,
  useLocation,
  useParams
};
