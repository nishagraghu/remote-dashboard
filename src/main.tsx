import React from "react"
import ReactDOM from "react-dom/client"
import { Provider } from "react-redux"
import { createStore } from "@mfe/shared"
import { GlassProvider } from "@nishag619/glass-ui"
import { RemoteDashboardApp } from "./remote-app"
// import "./index.css"

const store = createStore()

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <GlassProvider>
        <RemoteDashboardApp />
      </GlassProvider>
    </Provider>
  </React.StrictMode>
)
