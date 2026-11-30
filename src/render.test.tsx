import { describe, expect, it } from "vitest"
import { render } from "./entry-server.tsx"
import { PRODUCTS } from "./data/products.ts"
import { ROUTES } from "./routes.ts"

describe("server render", () => {
  it("renders every route with the shared header and footer", () => {
    for (const r of ROUTES) {
      const { html } = render(r.path)
      expect(html, r.path).toContain('aria-label="Główna nawigacja"')
      expect(html, r.path).toContain("nxdeploy.com")
      expect(html, r.path).toContain("<h1")
    }
  })

  it("links NoiseMon to its project page and never to noisemon.io", () => {
    for (const path of ["/", "/projects/"]) {
      const { html } = render(path)
      expect(html, path).toContain('href="/projects/noisemon/"')
      expect(html, path).not.toContain("noisemon.io")
    }
    const page = render("/projects/noisemon/").html
    expect(page).toContain("w trakcie przywracania")
    expect(page).not.toContain("noisemon.io")
  })

  it("renders the home stats from contributions.json", () => {
    const { html } = render("/")
    expect(html).toContain("KONTRYBUCJE / ROK")
    expect(html).toContain("Rok w kontrybucjach")
    expect(html).toContain('id="co-buduje"')
  })

  it("links project cards to the static product pages", () => {
    const { html } = render("/projects/")
    for (const p of PRODUCTS) expect(html).toContain(`href="/projects/${p.slug}/"`)
    expect(html).not.toContain('href="https://nxdeploy.com/BookingHost"')
    expect(html).toContain('aria-pressed="true"')
  })

  it("renders each product page with stack, role and a way back", () => {
    for (const p of PRODUCTS) {
      const { html } = render(`/projects/${p.slug}/`)
      expect(html).toContain(p.name)
      expect(html).toContain(p.role)
      expect(html).toContain('href="/projects/"')
      for (const t of p.stack) expect(html).toContain(t)
    }
    expect(render("/projects/bookinghost/").html).toContain(
      'href="https://nxdeploy.com/BookingHost/"',
    )
    expect(render("/projects/yesgen/").html).not.toContain("nxdeploy.com/YesGen")
  })

  it("throws for unknown paths", () => {
    expect(() => render("/missing/")).toThrow()
  })
})
