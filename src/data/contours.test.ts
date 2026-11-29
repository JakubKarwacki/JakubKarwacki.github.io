import { describe, expect, it } from "vitest"
import { COLS, ROWS, contours } from "./contours.ts"

describe("contours", () => {
  it("renders a Braille grid of the expected size", () => {
    const { minor, major } = contours(0)
    for (const layer of [minor, major]) {
      const rows = layer.split("\n")
      expect(rows).toHaveLength(ROWS)
      for (const row of rows) {
        expect(row).toHaveLength(COLS)
        for (const ch of row) {
          const code = ch.charCodeAt(0)
          expect(code).toBeGreaterThanOrEqual(0x2800)
          expect(code).toBeLessThanOrEqual(0x28ff)
        }
      }
    }
  })

  it("is deterministic, draws both layers and changes over time", () => {
    const a = contours(0)
    expect(contours(0)).toEqual(a)
    expect(a.minor).not.toEqual(a.major)
    expect(contours(12.5).minor).not.toEqual(a.minor)
    expect(/[⠁-⣿]/.test(a.minor)).toBe(true)
    expect(/[⠁-⣿]/.test(a.major)).toBe(true)
  })
})
