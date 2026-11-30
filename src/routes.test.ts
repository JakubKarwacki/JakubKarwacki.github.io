import { describe, expect, it } from "vitest"
import { PRODUCTS } from "./data/products.ts"
import { PROJECTS, isInternal } from "./data/projects.ts"
import { ROUTES, findRoute, normalizePath, routeFile } from "./routes.ts"

describe("routes", () => {
  it("lists home, projects and one page per product", () => {
    expect(ROUTES.map((r) => r.path)).toEqual([
      "/",
      "/projects/",
      "/projects/bookinghost/",
      "/projects/yesgen/",
      "/projects/freshspin/",
      "/projects/noisemon/",
    ])
  })

  it("maps every route to a static index.html file", () => {
    expect(ROUTES.map((r) => routeFile(r.path))).toEqual([
      "index.html",
      "projects/index.html",
      "projects/bookinghost/index.html",
      "projects/yesgen/index.html",
      "projects/freshspin/index.html",
      "projects/noisemon/index.html",
    ])
  })

  it("never claims production app paths", () => {
    for (const r of ROUTES) expect(r.path).not.toMatch(/^\/(BookingHost|YesGen)/i)
  })

  it("normalizes paths", () => {
    expect(normalizePath("")).toBe("/")
    expect(normalizePath("/projects")).toBe("/projects/")
    expect(normalizePath("//projects//yesgen?x=1#top")).toBe("/projects/yesgen/")
    expect(findRoute("/projects/freshspin")?.kind).toBe("product")
    expect(findRoute("/nope/")).toBeUndefined()
  })

  it("resolves every internal project link to a route", () => {
    const internal = PROJECTS.filter((p) => isInternal(p.href))
    expect(internal).toHaveLength(PRODUCTS.length)
    for (const p of internal) expect(findRoute(p.href), p.href).toBeDefined()
  })

  it("keeps titles and descriptions non-empty and unique", () => {
    const titles = ROUTES.map((r) => r.title)
    expect(new Set(titles).size).toBe(titles.length)
    for (const r of ROUTES) expect(r.description.length).toBeGreaterThan(10)
  })
})

describe("product data", () => {
  it("does not link to private repositories", () => {
    const text = JSON.stringify(PRODUCTS)
    expect(text).not.toMatch(/github\.com\/JakubKarwacki\/(bookinghost|yesgen|freshspin|noisemon)/i)
    expect(text).not.toMatch(/noisemon\.io/i)
  })

  it("only offers the app link for BookingHost", () => {
    const withLinks = PRODUCTS.filter((p) => p.links?.length)
    expect(withLinks.map((p) => p.slug)).toEqual(["bookinghost"])
    expect(withLinks[0]?.links?.[0]?.href).toBe("https://nxdeploy.com/BookingHost/")
  })
})
