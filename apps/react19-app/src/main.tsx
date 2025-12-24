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

initApp()

window.addEventListener('unmount', () => {
const root = createRoot(document.getElementById('root')!)
root.unmount()
})

