import { describe, expect, it } from "vitest"
import {
  CHART,
  WEEK_POINTS,
  chartPoints,
  computeStats,
  formatDay,
  formatDayYear,
  formatInt,
  formatStreak,
  lastYear,
  pathD,
  plural,
  weeklyCumulative,
  type ContributionDay,
} from "./contributions.ts"

function series(counts: number[], start = "2026-01-01"): ContributionDay[] {
  const t = Date.parse(`${start}T00:00:00Z`)
  return counts.map((count, i) => ({
    date: new Date(t + i * 86_400_000).toISOString().slice(0, 10),
    count,
  }))
}

describe("formatting", () => {
  it("formats numbers with a non-breaking thousands separator", () => {
    expect(formatInt(3844)).toBe("3 844")
    expect(formatInt(306)).toBe("306")
    expect(formatInt(1234567)).toBe("1 234 567")
  })

  it("formats Polish dates and plurals", () => {
    expect(formatDay("2026-11-05")).toBe("5 lis")
    expect(formatDay("2026-10-26")).toBe("26 paź")
    expect(formatDayYear("2026-11-26")).toBe("26 lis 2026")
    expect(formatStreak(1)).toBe("1 dzień")
    expect(formatStreak(14)).toBe("14 dni")
    expect(plural(3844, "a", "b", "c")).toBe("b")
    expect(plural(12, "a", "b", "c")).toBe("c")
    expect(plural(22, "a", "b", "c")).toBe("b")
    expect(plural(5, "a", "b", "c")).toBe("c")
  })
})

describe("computeStats", () => {
  it("computes total, peak and streaks", () => {
    const s = computeStats(series([0, 2, 3, 0, 1, 1, 9, 1, 1]))
    expect(s.total).toBe(18)
    expect(s.peak).toBe(9)
    expect(s.peakDate).toBe("2026-01-07")
    expect(s.longest).toEqual({ days: 5, end: "2026-01-09" })
    expect(s.current).toEqual({ days: 5, end: "2026-01-09" })
    expect(s.asOf).toBe("2026-01-09")
  })

  it("keeps the current streak alive when only today is empty", () => {
    const s = computeStats(series([5, 1, 1, 0]))
    expect(s.current).toEqual({ days: 3, end: "2026-01-03" })
  })

  it("resets the current streak after an empty day", () => {
    const s = computeStats(series([5, 1, 0, 0]))
    expect(s.current.days).toBe(0)
    expect(s.longest.days).toBe(2)
  })

  it("only looks at the last 365 days", () => {
    const s = computeStats(series([1000, ...Array.from({ length: 365 }, () => 1)]))
    expect(s.total).toBe(365)
    expect(s.peak).toBe(1)
    expect(lastYear(series([1, 2, 3])).length).toBe(3)
  })

  it("handles empty data", () => {
    const s = computeStats([])
    expect(s).toMatchObject({ total: 0, peak: 0, asOf: "" })
  })
})

describe("chart", () => {
  it("builds 53 weekly cumulative points ending at the total", () => {
    const days = series(Array.from({ length: 365 }, () => 2))
    const cum = weeklyCumulative(days)
    expect(cum).toHaveLength(WEEK_POINTS)
    expect(cum[0]).toBe(2)
    expect(cum[cum.length - 1]).toBe(730)
    expect(cum).toEqual([...cum].sort((a, b) => a - b))
  })

  it("maps points into the viewBox and fills the width", () => {
    const pts = chartPoints(weeklyCumulative(series([0, 0, 0, 5, 5, 5])))
    expect(pts[0]!.x).toBe(CHART.x0)
    expect(pts[pts.length - 1]).toEqual({ x: CHART.x1, y: CHART.yTop })
    for (const p of pts) {
      expect(p.x).toBeGreaterThanOrEqual(CHART.x0)
      expect(p.y).toBeLessThanOrEqual(CHART.yBase)
      expect(p.y).toBeGreaterThanOrEqual(CHART.yTop)
    }
  })

  it("draws a flat baseline when there is no activity", () => {
    const pts = chartPoints(weeklyCumulative(series([0, 0, 0])))
    expect(new Set(pts.map((p) => p.y))).toEqual(new Set([CHART.yBase]))
  })

  it("serializes a path", () => {
    expect(
      pathD([
        { x: 2, y: 88 },
        { x: 96, y: 14 },
      ]),
    ).toBe("M2.0 88.0 L96.0 14.0")
  })
})
