import assert from "node:assert/strict"
import { test } from "node:test"
import worker from "./worker.js"

const get = (path, method = "GET") =>
  worker.fetch(new Request(`https://nxdeploy.dev${path}`, { method }))

test("returns 404 html for any path", async () => {
  for (const path of ["/", "/a/b/c", "/projects/x?y=1"]) {
    const res = await get(path)
    assert.equal(res.status, 404)
    assert.equal(res.headers.get("content-type"), "text/html; charset=utf-8")
    assert.match(res.headers.get("cache-control"), /max-age=\d+/)
  }
})

test("body has 404, message and both absolute links", async () => {
  const body = await (await get("/x")).text()
  assert.match(body, />404</)
  assert.match(body, /you&#39;re looking for might have been moved or doesn&#39;t exist/)
  assert.ok(body.includes('href="https://nxdeploy.com/"'))
  assert.ok(body.includes('href="https://nxdeploy.com/projects/"'))
  assert.doesNotMatch(body, /<script|src=|@import|url\(/)
})

test("non-GET methods get 404 without caching", async () => {
  for (const method of ["POST", "PUT", "DELETE"]) {
    const res = await get("/x", method)
    assert.equal(res.status, 404)
    assert.equal(res.headers.get("cache-control"), "no-store")
    assert.equal(res.headers.get("x-content-type-options"), "nosniff")
  }
})

test("HEAD has no body but same status", async () => {
  const res = await get("/", "HEAD")
  assert.equal(res.status, 404)
  assert.equal(await res.text(), "")
})
