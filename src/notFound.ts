/**
 * Strona 404: jeden samodzielny dokument HTML (inline CSS, fonty systemowe, ikony inline SVG,
 * linki absolutne). Używany jako `dist/404.html` (GitHub Pages) i w Workerze dla nxdeploy.dev.
 */
export const HOME_URL = "https://nxdeploy.com/"
export const EXPLORE_URL = "https://nxdeploy.com/projects/"
export const NOT_FOUND_MESSAGE =
  "The page you're looking for might have been moved or doesn't exist."

const CSS = `
*{box-sizing:border-box}
html{background:#0a0a0b;color-scheme:dark}
body{margin:0;min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:24px;background:#0a0a0b;color:#ededed;font-family:"Mona Sans","Inter",-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
main{display:flex;flex-direction:column;align-items:center;text-align:center;width:100%;max-width:560px}
h1{margin:0;font-size:clamp(96px,26vw,208px);font-weight:800;line-height:.8;letter-spacing:-.04em;color:#8e8e93;background:linear-gradient(180deg,#fff 0%,#d4d4d7 30%,#5c5c60 68%,#17171a 96%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;padding-bottom:.06em}
p{margin:20px 0 0;max-width:30ch;font-size:clamp(17px,4.4vw,22px);line-height:1.6;color:#a1a1a6;text-wrap:balance}
.actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:32px}
a{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 20px;border-radius:12px;font-size:18px;font-weight:500;text-decoration:none;border:1px solid transparent;transition:background-color .15s,border-color .15s}
a svg{width:22px;height:22px;flex:none}
.home{background:#e4e4e7;color:#0a0a0b}
.home:hover{background:#fff}
.explore{background:#141415;border-color:#2e2e31;color:#ededed}
.explore:hover{background:#1c1c1e;border-color:#3a3a3d}
a:focus-visible{outline:2px solid #61afef;outline-offset:3px}
@media (prefers-reduced-motion:reduce){a{transition:none}}
@media (forced-colors:active){h1{-webkit-text-fill-color:CanvasText;background:none}a{border-color:LinkText}}
`.trim()

const HOME_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>`
const COMPASS_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5z"/></svg>`

export function notFoundHtml(): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#0a0a0b">
<meta name="robots" content="noindex">
<title>404 — Page not found</title>
<style>${CSS}</style>
</head>
<body>
<main>
<h1>404</h1>
<p>${NOT_FOUND_MESSAGE.replaceAll("'", "&#39;")}</p>
<div class="actions">
<a class="home" href="${HOME_URL}">${HOME_ICON}Go Home</a>
<a class="explore" href="${EXPLORE_URL}">${COMPASS_ICON}Explore</a>
</div>
</main>
</body>
</html>
`
}
