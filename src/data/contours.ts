export const COLS = 220
export const ROWS = 78

/**
 * Poziomice tła (znaki Braille'a) w chwili `t` sekund. Port 1:1 z makiety SkyHome:
 * pole jest sumą iloczynów funkcji x i y, więc osie liczymy raz, a siatkę samym mnożeniem.
 */
export function contours(t: number): { minor: string; major: string } {
  const SX = COLS * 2
  const SY = ROWS * 4
  const N = 18
  const p = t * 0.09
  const axis = (n: number, step: number, fn: (v: number) => number) => {
    const a = new Float64Array(n)
    for (let i = 0; i < n; i++) a[i] = fn(i * step)
    return a
  }
  const SXS = 0.3 / 40
  const SYS = 0.25 / 40
  const sin = Math.sin
  const cos = Math.cos
  const BUMPS: [number, number, number, number][] = [
    [0.7 + 0.05 * sin(p), 0.6, 0.3, 4],
    [1.8, 1.5 + 0.05 * cos(p), 0.26, 4.5],
    [2.9 - 0.05 * sin(p * 0.8), 0.5, 0.3, 3.5],
    [3.2, 1.7, 0.22, 5],
    [1.6, 0.4, -0.16, 5],
  ]
  type Term = [number, Float64Array, Float64Array]
  const TERMS: Term[] = [
    [
      0.1,
      axis(SX + 1, SXS, (x) => sin(x * 2.1 + p)),
      axis(SY + 1, SYS, (y) => cos(y * 3.1 - p * 0.7)),
    ],
    [
      0.06,
      axis(SX + 1, SXS, (x) => sin(x * 2.8 - p * 0.5)),
      axis(SY + 1, SYS, (y) => cos(y * 2.8)),
    ],
    [
      0.06,
      axis(SX + 1, SXS, (x) => cos(x * 2.8 - p * 0.5)),
      axis(SY + 1, SYS, (y) => sin(y * 2.8)),
    ],
  ]
  const W = SX + 1
  const H = SY + 1
  const bumps: Term[] = BUMPS.map(([cx, cy, h, w]) => [
    h,
    axis(W, SXS, (x) => Math.exp(-(x - cx) * (x - cx) * w)),
    axis(H, SYS, (y) => Math.exp(-(y - cy) * (y - cy) * w)),
  ])
  const terms = TERMS.concat(bumps)
  const K = terms.length
  const Z = new Float32Array(W * H)
  const yv = new Float64Array(K)
  for (let y = 0; y < H; y++) {
    for (let k = 0; k < K; k++) yv[k] = terms[k]![0] * terms[k]![2][y]!
    const row = y * W
    for (let x = 0; x < W; x++) {
      let s = 0.42
      for (let k = 0; k < K; k++) s += terms[k]![1][x]! * yv[k]!
      Z[row + x] = s * N
    }
  }
  const BIT = [
    [0x01, 0x08],
    [0x02, 0x10],
    [0x04, 0x20],
    [0x40, 0x80],
  ]
  const minor: string[] = []
  const major: string[] = []
  for (let r = 0; r < ROWS; r++) {
    let a = ""
    let b = ""
    for (let c = 0; c < COLS; c++) {
      let m1 = 0
      let m2 = 0
      for (let dy = 0; dy < 4; dy++) {
        for (let dx = 0; dx < 2; dx++) {
          const i = (r * 4 + dy) * W + c * 2 + dx
          const l = Math.floor(Z[i]!)
          const lr = Math.floor(Z[i + 1]!)
          const ld = Math.floor(Z[i + W]!)
          if (l !== lr || l !== ld) {
            if (Math.max(l, lr, ld) % 5 === 0) m2 |= BIT[dy]![dx]!
            else m1 |= BIT[dy]![dx]!
          }
        }
      }
      a += String.fromCharCode(0x2800 + m1)
      b += String.fromCharCode(0x2800 + m2)
    }
    minor.push(a)
    major.push(b)
  }
  return { minor: minor.join("\n"), major: major.join("\n") }
}
