import './index.css' // Tailwind CSS
import typescriptLogo from './typescript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.ts'

// 应用初始化
const initApp = () => {
  document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
    <div class="text-center py-10">
      <a href="https://vite.dev" target="_blank" class="inline-block">
        <img src="${viteLogo}" class="logo h-16 w-16 mx-auto" alt="Vite logo" />
      </a>
      <a href="https://www.typescriptlang.org/" target="_blank" class="inline-block">
        <img src="${typescriptLogo}" class="logo vanilla h-16 w-16 mx-auto" alt="TypeScript logo" />
      </a>
      <h1 class="text-3xl font-bold mt-4">纯TypeScript应用</h1>
      <div class="card max-w-md mx-auto mt-8 p-4 bg-white shadow-md rounded-lg">
        <button id="counter" type="button" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"></button>
      </div>
      <p class="read-the-docs mt-4 text-gray-600">
        Click on the Vite and TypeScript logos to learn more
      </p>
    </div>
  `

  setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
}

// 导出生命周期钩子
(window as any).microApp = {
  mount() {
    console.log('ts-app mounted')
    initApp()
  },
  unmount() {
    console.log('ts-app unmounted')
    // 应用卸载逻辑
  },
  update(data: any) {
    console.log('ts-app updated', data)
    // 应用更新逻辑
  },
}

// 独立运行时初始化
if (!(window as any).__MICRO_APP_ENVIRONMENT__) {
  initApp()
}
