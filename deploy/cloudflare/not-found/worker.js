import page from "./page.js"

const BASE = {
  "content-type": "text/html; charset=utf-8",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
}

export default {
  fetch(request) {
    const cacheable = request.method === "GET" || request.method === "HEAD"
    const headers = { ...BASE, "cache-control": cacheable ? "public, max-age=300" : "no-store" }
    return new Response(request.method === "HEAD" ? null : page, { status: 404, headers })
  },
}
