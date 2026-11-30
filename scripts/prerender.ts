import { access, mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { pathToFileURL } from "node:url"
import { notFoundHtml } from "../src/notFound.ts"
import { ROUTES, routeFile } from "../src/routes.ts"
import { WORKER_PAGE, workerPageModule } from "./not-found-worker.ts"

/** GitHub Pages serwuje ten plik ze statusem 404 dla nieznanych ścieżek. */
export const NOT_FOUND_FILE = "404.html"

type Render = (path: string) => { html: string; title: string; description: string }

const escapeAttr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")
const escapeText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;")

/** Wstawia wyrenderowaną stronę do szablonu `index.html` z buildu klienta. */
export function fillTemplate(
  template: string,
  page: { html: string; title: string; description: string },
): string {
  for (const marker of ["<!--app-title-->", "<!--app-description-->", "<!--app-html-->"]) {
    if (!template.includes(marker)) throw new Error(`Template is missing ${marker}`)
  }
  return template
    .replace("<!--app-title-->", () => escapeText(page.title))
    .replace("<!--app-description-->", () => escapeAttr(page.description))
    .replace("<!--app-html-->", () => page.html)
}

/** Sprawdza, że `dist` ma `index.html` każdej trasy, `404.html` oraz `CNAME`; inaczej rzuca błąd z listą braków. */
export async function verifyDist(distDir: string): Promise<string[]> {
  const expected = [...ROUTES.map((r) => routeFile(r.path)), NOT_FOUND_FILE, "CNAME"]
  const missing: string[] = []
  for (const f of expected) {
    try {
      await access(join(distDir, f))
    } catch {
      missing.push(f)
    }
  }
  if (missing.length) throw new Error(`dist is missing: ${missing.join(", ")}`)
  return expected
}

async function main() {
  const dist = new URL("../dist/", import.meta.url)
  const ssr = new URL("../dist-ssr/entry-server.js", import.meta.url)
  const { render } = (await import(pathToFileURL(ssr.pathname).href)) as { render: Render }
  const template = await readFile(new URL("index.html", dist), "utf8")
  for (const route of ROUTES) {
    const file = join(dist.pathname, routeFile(route.path))
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, fillTemplate(template, render(route.path)))
    console.log(`prerender ${route.path} -> ${routeFile(route.path)}`)
  }
  await writeFile(join(dist.pathname, NOT_FOUND_FILE), notFoundHtml())
  console.log(`prerender 404 -> ${NOT_FOUND_FILE}`)
  await writeFile(WORKER_PAGE, workerPageModule())
  const files = await verifyDist(dist.pathname)
  console.log(`dist ok: ${files.length} files (${files.join(", ")})`)
}

if (import.meta.main) await main()
