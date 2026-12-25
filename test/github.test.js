import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../api/github.js'

const repo = (name, extra) => ({
  name, html_url: `https://github.com/x/${name}`, language: 'Java',
  pushed_at: '2026-01-01T00:00:00Z', size: 5, fork: false, archived: false, ...extra,
})

async function call(fetchImpl, method = 'GET') {
  const realFetch = globalThis.fetch
  const realError = console.error
  globalThis.fetch = fetchImpl
  console.error = () => {}
  const headers = {}
  let body
  const res = { statusCode: 0, setHeader: (k, v) => { headers[k] = v }, end: (b) => { body = JSON.parse(b) } }
  try {
    await handler({ method }, res)
  } finally {
    globalThis.fetch = realFetch
    console.error = realError
  }
  return { status: res.statusCode, headers, body }
}

test('lists own, non-empty repos with the first line of the last commit', async () => {
  const r = await call(async (url) => Response.json(
    url.includes('/commits')
      ? [{ html_url: 'https://github.com/c', commit: { message: 'Fix login\n\nDetails' } }]
      : [repo('a'), repo('forked', { fork: true }), repo('empty', { size: 0 })],
  ))
  assert.equal(r.status, 200)
  assert.deepEqual(r.body.repos.map((x) => x.name), ['a'])
  assert.equal(r.body.repos[0].commit.message, 'Fix login')
  assert.match(r.headers['Cache-Control'], /s-maxage/)
})

test('keeps a repo when its commit lookup fails', async () => {
  const r = await call(async (url) =>
    url.includes('/commits') ? new Response('', { status: 409 }) : Response.json([repo('a')]))
  assert.equal(r.status, 200)
  assert.equal(r.body.repos[0].commit, null)
})

test('reports GitHub failures without caching them', async () => {
  const r = await call(async () => new Response('', { status: 403 }))
  assert.equal(r.status, 502)
  assert.equal(r.headers['Cache-Control'], 'no-store')
})

test('rejects other methods', async () => {
  assert.equal((await call(async () => { throw new Error('unused') }, 'POST')).status, 405)
})
