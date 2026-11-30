import { writeFile } from "node:fs/promises"
import { notFoundHtml } from "../src/notFound.ts"

/** Moduł z HTML-em 404 dla Workera (zaszyty, bez fetchu z Pages). */
export function workerPageModule(): string {
  return `// Plik generowany: node scripts/not-found-worker.ts (źródło: src/notFound.ts). Nie edytuj ręcznie.\nexport default ${JSON.stringify(notFoundHtml())}\n`
}

export const WORKER_PAGE = new URL("../deploy/cloudflare/not-found/page.js", import.meta.url)

if (import.meta.main) {
  await writeFile(WORKER_PAGE, workerPageModule())
  console.log("not-found worker page ->", WORKER_PAGE.pathname)
}
