import { StrictMode } from "react"
import { hydrateRoot } from "react-dom/client"
import "@fontsource-variable/mona-sans"
import "@fontsource-variable/jetbrains-mono"
import "./styles.css"
import App from "./App.tsx"
import { findRoute } from "./routes.ts"

const route = findRoute(window.location.pathname)
const root = document.getElementById("root")!
if (route) {
  hydrateRoot(
    root,
    <StrictMode>
      <App route={route} />
    </StrictMode>,
  )
}
