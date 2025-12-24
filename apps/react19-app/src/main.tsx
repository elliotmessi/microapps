import React from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import "./index.css"
import App from "./App.tsx"

const initApp = () => {
  const root = createRoot(document.getElementById("root")!)
  root.render(
    <React.StrictMode>
      <BrowserRouter basename="/react19/">
        <App />
      </BrowserRouter>
    </React.StrictMode>
  )
}

initApp()

window.addEventListener("unmount", () => {
  const root = createRoot(document.getElementById("root")!)
  root.unmount()
})
