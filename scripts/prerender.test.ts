import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { describe, expect, it } from "vitest"
import { ROUTES, routeFile } from "../src/routes.ts"
import { NOT_FOUND_FILE, fillTemplate, verifyDist } from "./prerender.ts"

const template =
  '<title><!--app-title--></title><meta content="<!--app-description-->"><div id="root"><!--app-html--></div>'

describe("fillTemplate", () => {
  it("injects title, description and html and escapes attributes", () => {
    const out = fillTemplate(template, {
      html: "<h1>Hi $&</h1>",
      title: "A & B",
      description: 'say "x"',
    })
    expect(out).toContain("<title>A &amp; B</title>")
    expect(out).toContain('content="say &quot;x&quot;"')
    expect(out).toContain('<div id="root"><h1>Hi $&</h1></div>')
  })

  it("fails when a marker is missing", () => {
    expect(() => fillTemplate("<div></div>", { html: "", title: "", description: "" })).toThrow()
  })
})

describe("verifyDist", () => {
  const make = (files: string[]) => {
    const dir = mkdtempSync(join(tmpdir(), "dist-"))
    for (const f of files) {
      mkdirSync(dirname(join(dir, f)), { recursive: true })
      writeFileSync(join(dir, f), "x")
    }
    return dir
  }
  const all = [...ROUTES.map((r) => routeFile(r.path)), NOT_FOUND_FILE, "CNAME"]

  it("expects 6 index.html pages plus 404.html and CNAME", () => {
    expect(ROUTES).toHaveLength(6)
    expect(all.filter((f) => f.endsWith("index.html"))).toHaveLength(6)
    expect(all).toContain("404.html")
    expect(all).toContain("CNAME")
  })

  it("passes when every page and CNAME exist", async () => {
    await expect(verifyDist(make(all))).resolves.toEqual(all)
  })

  it("fails and names the missing files", async () => {
    await expect(verifyDist(make(all.filter((f) => f !== "CNAME")))).rejects.toThrow(/CNAME/)
    await expect(verifyDist(make(all.slice(1)))).rejects.toThrow(/index\.html/)
    await expect(verifyDist(make(all.filter((f) => f !== "404.html")))).rejects.toThrow(/404\.html/)
  })
})
