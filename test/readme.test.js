import test from 'node:test'
import assert from 'node:assert/strict'

let n = 0
async function call(url, fetchImpl) {
  const { default: handler } = await import(`../api/readme.js?${n++}`)
  const real = [globalThis.fetch, console.error]
  globalThis.fetch = fetchImpl
  console.error = () => {}
  const res = { headers: {}, setHeader(k, v) { this.headers[k] = v }, end(b) { this.body = b } }
  try { await handler({ method: 'GET', url }, res) } finally { [globalThis.fetch, console.error] = real }
  return res
}

test('returns a project README', async () => {
  const r = await call('/api/readme?repo=Info_Social', async (u) => new Response(`# from ${u}`))
  assert.equal(r.statusCode, 200)
  assert.match(r.body, /Ayush-choudhary2005\/Info_Social\/HEAD\/README\.md/)
  assert.match(r.headers['Content-Type'], /text\/plain/)
})

test('refuses repositories outside the portfolio without fetching', async () => {
  for (const repo of ['', '?repo=../../someone/else', '?repo=other']) {
    const r = await call(`/api/readme${repo}`, async () => { throw new Error('should not fetch') })
    assert.equal(r.statusCode, 404)
  }
})

test('reports GitHub failures without caching them', async () => {
  const r = await call('/api/readme?repo=Info_Social', async () => new Response('', { status: 500 }))
  assert.equal(r.statusCode, 502)
  assert.equal(r.headers['Cache-Control'], 'no-store')
})
