import raw from "../../public/contributions.json"
import {
  chartPoints,
  computeStats,
  pathD,
  weeklyCumulative,
  type ContributionDay,
} from "./contributions.ts"

const days = raw as ContributionDay[]

/** Dane aktywności zbudowane z `public/contributions.json` (odświeżanego codziennie przez cron). */
export const STATS = computeStats(days)
export const POINTS = chartPoints(weeklyCumulative(days))
export const PATH = pathD(POINTS)
