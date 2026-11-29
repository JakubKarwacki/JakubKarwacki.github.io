import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { ContributionCard, nowMarker } from "./ContributionCard.tsx"
import type { Stats } from "../data/contributions.ts"

const STATS = {
  total: 100,
  peak: 9,
  peakDate: "2026-03-01",
  longest: { days: 5 },
  asOf: "2026-11-29",
} as unknown as Stats

describe("ContributionCard now marker", () => {
  it("places line, dot and label at the last data point", () => {
    const points = [
      { x: 4, y: 90 },
      { x: 50, y: 50 },
      { x: 91.5, y: 12 },
    ]
    const html = renderToStaticMarkup(
      <ContributionCard stats={STATS} points={points} path="M0 0" />,
    )
    expect(html).toContain('x1="91.5"')
    expect(html).toContain('x2="91.5"')
    expect(html.match(/left:91\.5%/g)).toHaveLength(4)
    expect(html).toContain("now-end")
    expect(html).not.toContain("left:82%")
  })

  it("keeps the label on the left side only near the right edge", () => {
    expect(nowMarker([{ x: 96, y: 10 }]).alignEnd).toBe(true)
    expect(nowMarker([{ x: 40, y: 10 }]).alignEnd).toBe(false)
    expect(nowMarker([]).x).toBe(96)
  })
})
