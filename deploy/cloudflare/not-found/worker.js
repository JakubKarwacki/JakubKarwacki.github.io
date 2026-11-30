import page from "./page.js"

const HEADERS = {
  "content-type": "text/html; charset=utf-8",
  "cache-control": "public, max-age=300",
  "x-content-type-options": "nosniff",
}

export default {
  fetch(request) {
    return new Response(request.method === "HEAD" ? null : page, { status: 404, headers: HEADERS })
  },
}
