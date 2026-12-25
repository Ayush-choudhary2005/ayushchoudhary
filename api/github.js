// Vercel serverless function: recent public GitHub work, cached at the edge.
// Uses plain Node req/res so the Vite dev server can run the same file.
const USER = 'Ayush-choudhary2005'
const LIMIT = 10
const CACHE = 'public, s-maxage=1800, stale-while-revalidate=86400'

// Spares GitHub's hourly limit in local dev and on warm functions.
const KEEP_MS = 5 * 60 * 1000
let kept = { at: -Infinity, body: null }

async function gh(path) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-site',
  }
  // Optional: raises GitHub's limit from 60 to 5,000 requests an hour.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  const res = await fetch(`https://api.github.com${path}`, {
    headers,
    signal: AbortSignal.timeout(6000),
  })
  if (!res.ok) throw new Error(`GitHub responded ${res.status} for ${path}`)
  return res.json()
}

async function lastCommit(repo) {
  try {
    const [c] = await gh(`/repos/${USER}/${repo}/commits?per_page=1`)
    return c ? { message: c.commit.message.split('\n')[0], url: c.html_url } : null
  } catch {
    return null // One missing commit should not hide the repo.
  }
}

export default async function handler(req, res) {
  const send = (status, cache, body) => {
    res.statusCode = status
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.setHeader('Cache-Control', cache)
    res.end(JSON.stringify(body))
  }
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return send(405, 'no-store', { error: 'Method not allowed' })
  }
  if (Date.now() - kept.at < KEEP_MS) return send(200, CACHE, kept.body)
  try {
    const all = await gh(`/users/${USER}/repos?per_page=100&sort=pushed`)
    const recent = all.filter((r) => !r.fork && !r.archived && r.size > 0).slice(0, LIMIT)
    const repos = await Promise.all(
      recent.map(async (r) => ({
        name: r.name,
        url: r.html_url,
        language: r.language,
        pushedAt: r.pushed_at,
        commit: await lastCommit(r.name),
      })),
    )
    kept = { at: Date.now(), body: { repos } }
    send(200, CACHE, kept.body)
  } catch (err) {
    console.error(err)
    send(502, 'no-store', { error: 'GitHub is not reachable right now' })
  }
}
