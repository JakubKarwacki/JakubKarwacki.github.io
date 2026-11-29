import { describe, expect, it } from "vitest"
import { fillTemplate } from "./prerender.ts"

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
