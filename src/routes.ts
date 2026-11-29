import { PRODUCTS, productPath } from "./data/products.ts"

export type Route =
  | { path: "/"; kind: "home"; title: string; description: string }
  | { path: "/projects/"; kind: "projects"; title: string; description: string }
  | { path: string; kind: "product"; slug: string; title: string; description: string }

export const ROUTES: readonly Route[] = [
  {
    path: "/",
    kind: "home",
    title: "Jakub Karwacki — strona główna",
    description:
      "Solution Architect w BookingHost. Modele AI, reverse engineering i IoT. Projekty, proces pracy i doświadczenie.",
  },
  {
    path: "/projects/",
    kind: "projects",
    title: "Jakub Karwacki — projekty",
    description: "Własne repozytoria i projekty, przy których pracuję.",
  },
  ...PRODUCTS.map((p): Route => ({
    path: productPath(p.slug),
    kind: "product",
    slug: p.slug,
    title: `${p.name} — Jakub Karwacki`,
    description: p.summary,
  })),
]

/** Ścieżka kanoniczna: bez query i hasha, z wiodącym i końcowym slashem. */
export function normalizePath(input: string): string {
  const bare = input.split(/[?#]/, 1)[0] ?? ""
  const parts = bare.split("/").filter(Boolean)
  return parts.length ? `/${parts.join("/")}/` : "/"
}

export function findRoute(input: string): Route | undefined {
  const path = normalizePath(input)
  return ROUTES.find((r) => r.path === path)
}

/** Plik w `dist` dla ścieżki: `/projects/yesgen/` → `projects/yesgen/index.html`. */
export function routeFile(path: string): string {
  const p = normalizePath(path)
  return p === "/" ? "index.html" : `${p.slice(1)}index.html`
}
