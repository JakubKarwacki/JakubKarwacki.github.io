import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"

describe("GitHub Pages domain", () => {
  it("ships public/CNAME with nxdeploy.com", () => {
    expect(readFileSync(new URL("../public/CNAME", import.meta.url), "utf8").trim()).toBe(
      "nxdeploy.com",
    )
  })
})
