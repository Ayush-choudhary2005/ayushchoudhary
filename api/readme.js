// Vercel serverless function: the README of one of the portfolio's projects.
// raw.githubusercontent.com is used because it doesn't count against the GitHub API limit.
import { projects, repoOf } from '../src/data.js'

const ALLOWED = new Set(projects.map(repoOf))
const KEEP_MS = 10 * 60 * 1000
const kept = new Map()

export default async function handler(req, res) {
  const send = (status, cache, type, body) => {
    res.statusCode = status
    res.setHeader('Content-Type', `${type}; charset=utf-8`)
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Cache-Control', cache)
    res.end(body)
  }
  const fail = (status, message) => send(status, 'no-store', 'text/plain', message)
  if (req.method !== 'GET') return fail(405, 'Method not allowed')

  const repo = new URL(req.url, 'http://localhost').searchParams.get('repo')
  if (!ALLOWED.has(repo)) return fail(404, 'Unknown project')

  const hit = kept.get(repo)
  try {
    if (!hit || Date.now() - hit.at > KEEP_MS) {
      const r = await fetch(`https://raw.githubusercontent.com/Ayush-choudhary2005/${repo}/HEAD/README.md`, { signal: AbortSignal.timeout(6000) })
      if (!r.ok) throw new Error(`GitHub responded ${r.status} for the ${repo} README`)
      kept.set(repo, { at: Date.now(), text: await r.text() })
    }
    send(200, 'public, s-maxage=3600, stale-while-revalidate=86400', 'text/plain', kept.get(repo).text)
  } catch (err) {
    console.error(err)
    fail(502, 'GitHub is not reachable right now')
  }
}
