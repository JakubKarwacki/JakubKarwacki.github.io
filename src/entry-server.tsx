import { renderToString } from "react-dom/server"
import App from "./App.tsx"
import { findRoute } from "./routes.ts"

/** Renderuje stronę dla ścieżki (używane przez `scripts/prerender.ts`). */
export function render(path: string): { html: string; title: string; description: string } {
  const route = findRoute(path)
  if (!route) throw new Error(`No route for ${path}`)
  return {
    html: renderToString(<App route={route} />),
    title: route.title,
    description: route.description,
  }
}
