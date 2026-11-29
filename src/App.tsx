import { findProduct } from "./data/products.ts"
import { Home } from "./pages/Home.tsx"
import { Product } from "./pages/Product.tsx"
import { Projects } from "./pages/Projects.tsx"
import type { Route } from "./routes.ts"

export default function App({ route }: { route: Route }) {
  if (route.kind === "home") return <Home />
  if (route.kind === "projects") return <Projects />
  const product = findProduct(route.slug)
  if (!product) throw new Error(`Unknown product route: ${route.path}`)
  return <Product product={product} />
}
