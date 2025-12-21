import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const initApp = () => {
  const root = createRoot(document.getElementById('root')!)
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
}

// microApp 生命周期钩子
;(window as any).microApp = {
  mount() {
    initApp()
  },
  unmount() {
    const root = createRoot(document.getElementById('root')!)
    root.unmount()
  },
  update(data: any) {
    console.log('react19-app update:', data)
  }
}

// 独立运行时直接初始化
if (!(window as any).__MICRO_APP_ENVIRONMENT__) {
  initApp()
}
