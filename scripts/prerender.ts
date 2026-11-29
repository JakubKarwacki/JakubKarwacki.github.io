import { access, mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { pathToFileURL } from "node:url"
import { ROUTES, routeFile } from "../src/routes.ts"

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

/** Sprawdza, że `dist` ma `index.html` każdej trasy oraz `CNAME`; inaczej rzuca błąd z listą braków. */
export async function verifyDist(distDir: string): Promise<string[]> {
  const expected = [...ROUTES.map((r) => routeFile(r.path)), "CNAME"]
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
  const files = await verifyDist(dist.pathname)
  console.log(`dist ok: ${files.length} files (${files.join(", ")})`)
}

if (import.meta.main) await main()
