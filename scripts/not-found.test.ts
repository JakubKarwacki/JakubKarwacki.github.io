import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { EXPLORE_URL, HOME_URL, notFoundHtml } from "../src/notFound.ts"
import { WORKER_PAGE, workerPageModule } from "./not-found-worker.ts"

describe("404 page", () => {
  const html = notFoundHtml()
  it("has message, 404, both absolute links and inline icons", () => {
    expect(html).toContain("<h1>404</h1>")
    expect(html).toContain("might have been moved or doesn&#39;t exist.")
    expect(html).toContain(`href="${HOME_URL}"`)
    expect(html).toContain(`href="${EXPLORE_URL}"`)
    expect(html.match(/<svg/g)).toHaveLength(2)
  })
  it("is self-contained and needs no JS", () => {
    expect(html).not.toMatch(/<script|<link|src=|@import|url\(/)
    expect(html).toContain("prefers-reduced-motion")
    expect(html).toContain("#0a0a0b")
  })
  it("keeps the committed worker page in sync with the source", () => {
    expect(readFileSync(WORKER_PAGE, "utf8")).toBe(workerPageModule())
  })
})
