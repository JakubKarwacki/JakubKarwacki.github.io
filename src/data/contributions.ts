export type ContributionDay = { date: string; count: number }

export type Streak = { days: number; end: string }

export type Stats = {
  total: number
  peak: number
  peakDate: string
  longest: Streak
  current: Streak
  /** Ostatni dzień w danych (ISO). */
  asOf: string
}

const MONTHS = ["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"]

/** Okno statystyk: ostatnie 365 dni z danych. */
export const WINDOW_DAYS = 365
export const WEEK_POINTS = 53

/** Geometria wykresu w układzie viewBox 100×100 (jak w makiecie SkyHome). */
export const CHART = { x0: 2, x1: 96, yBase: 88, yTop: 14 } as const

export function lastYear(days: readonly ContributionDay[]): ContributionDay[] {
  const sorted = [...days].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
  return sorted.slice(-WINDOW_DAYS)
}

export function plural(n: number, one: string, few: string, many: string): string {
  if (n === 1) return one
  const m10 = n % 10
  const m100 = n % 100
  return m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14) ? few : many
}

/** Liczba ze spacją (twardą) jako separatorem tysięcy: 3844 → „3 844”. */
export function formatInt(n: number): string {
  return String(Math.trunc(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")
}

export function formatDay(iso: string): string {
  const [, m, d] = iso.split("-")
  return `${Number(d)} ${MONTHS[Number(m) - 1] ?? ""}`
}

export function formatDayYear(iso: string): string {
  return `${formatDay(iso)} ${iso.slice(0, 4)}`
}

export function formatStreak(n: number): string {
  return `${n} ${plural(n, "dzień", "dni", "dni")}`
}

export function computeStats(input: readonly ContributionDay[]): Stats {
  const days = lastYear(input)
  if (!days.length) {
    const none = { days: 0, end: "" }
    return { total: 0, peak: 0, peakDate: "", longest: none, current: none, asOf: "" }
  }
  let total = 0
  let peak = days[0]!
  let longest: Streak = { days: 0, end: "" }
  let run = 0
  for (const d of days) {
    total += d.count
    if (d.count > peak.count) peak = d
    run = d.count > 0 ? run + 1 : 0
    if (run > longest.days) longest = { days: run, end: d.date }
  }
  // Seria bieżąca: kończy się dziś albo wczoraj (dzień bez wkładu nie przerywa jej przed północą).
  let i = days.length - 1
  if (days[i]!.count === 0) i -= 1
  let cur = 0
  const end = i >= 0 ? days[i]!.date : ""
  while (i >= 0 && days[i]!.count > 0) {
    cur += 1
    i -= 1
  }
  return {
    total,
    peak: peak.count,
    peakDate: peak.date,
    longest,
    current: { days: cur, end },
    asOf: days[days.length - 1]!.date,
  }
}

/** Skumulowana liczba kontrybucji co tydzień (53 punkty: dzień 0, 7, … 364). */
export function weeklyCumulative(input: readonly ContributionDay[]): number[] {
  const days = lastYear(input)
  if (!days.length) return Array.from({ length: WEEK_POINTS }, () => 0)
  const cum: number[] = []
  let sum = 0
  for (const d of days) {
    sum += d.count
    cum.push(sum)
  }
  return Array.from({ length: WEEK_POINTS }, (_, i) => cum[Math.min(i * 7, cum.length - 1)]!)
}

export type Point = { x: number; y: number }

export function chartPoints(cum: readonly number[]): Point[] {
  const max = cum[cum.length - 1] ?? 0
  const span = CHART.yBase - CHART.yTop
  const step = (CHART.x1 - CHART.x0) / Math.max(cum.length - 1, 1)
  return cum.map((v, i) => ({
    x: CHART.x0 + i * step,
    y: CHART.yBase - (max > 0 ? (v / max) * span : 0),
  }))
}

export function pathD(points: readonly Point[]): string {
  return points.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ")
}
