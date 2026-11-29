import type { Point, Stats } from "../data/contributions.ts"
import { formatDay, formatDayYear, formatInt, formatStreak, plural } from "../data/contributions.ts"

/** Oś „TERAZ” w makiecie SkyHome stoi na 82% szerokości wykresu. */
export const NOW_X = 82

/**
 * Karta „Rok w kontrybucjach”. Wykres to SVG o viewBox 100×100 rozciągany na całą szerokość karty
 * (`preserveAspectRatio="none"`, stała grubość linii przez `vector-effect`); znaczniki są elementami HTML
 * w procentach, więc kropka i etykieta nie ulegają zniekształceniu przy żadnej szerokości.
 */
export function ContributionCard({
  stats,
  points,
  path,
}: {
  stats: Stats
  points: readonly Point[]
  path: string
}) {
  const end = points[points.length - 1]
  const pos = end ? { left: `${end.x}%`, top: `${end.y}%` } : { left: "96%", top: "14%" }
  return (
    <div className="jk-surface jk-chart-card">
      <div aria-hidden="true" className="jk-chart">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <line
            x1={NOW_X}
            y1="0"
            x2={NOW_X}
            y2="100"
            stroke="#2E2E31"
            strokeWidth="1"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <svg className="reveal" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d={path}
            fill="none"
            stroke="#EDEDED"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className="ring" style={pos} />
        <span className="dot" style={pos} />
        <span className="core" style={pos} />
        <span className="tag jk-mono">{formatInt(stats.total)} / rok</span>
        <span className="now jk-mono" style={{ left: `${NOW_X}%` }}>
          TERAZ
        </span>
      </div>
      <div className="jk-chart-copy">
        <h3>Rok w kontrybucjach</h3>
        <p>
          {formatInt(stats.total)}{" "}
          {plural(stats.total, "kontrybucja", "kontrybucje", "kontrybucji")} narastająco, tydzień po
          tygodniu. Rekord {formatInt(stats.peak)} jednego dnia ({formatDay(stats.peakDate)}),
          najdłuższa seria {formatStreak(stats.longest.days)}. Stan na {formatDayYear(stats.asOf)}.
        </p>
      </div>
    </div>
  )
}
