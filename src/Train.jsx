import { useEffect, useState } from 'react'
import { Engine, Wheels } from './art.jsx'
import { links } from './data.js'

const units = [['year', 31536e3], ['month', 2592e3], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]]
const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
function ago(iso) {
  const s = (Date.now() - new Date(iso)) / 1000
  const [unit, size] = units.find(([, n]) => s >= n) ?? ['minute', 60]
  return rtf.format(-Math.floor(s / size), unit)
}

export default function Train() {
  const [state, setState] = useState({ status: 'loading' })
  useEffect(() => {
    const stop = new AbortController()
    fetch('/api/github', { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`Status ${r.status}`))))
      .then(({ repos }) => setState({ status: 'ready', repos }))
      .catch((e) => e.name !== 'AbortError' && setState({ status: 'error' }))
    return () => stop.abort()
  }, [])

  return (
    <section className="band train-band" id="github" aria-labelledby="train-title">
      <div className="wrap">
        <h2 id="train-title">Latest from my GitHub</h2>
        <p>Each carriage is a repository, with the newest push up front. This is live.</p>
      </div>
      <div className="track" tabIndex="0" role="region" aria-label="Recent repositories, scrolls sideways">
        <div className="train" aria-busy={state.status === 'loading'}>
          <Engine />
          {state.status === 'ready' ? state.repos.map((r) => (
            <div className="carriage" key={r.name}>
              <a href={r.commit?.url ?? r.url} target="_blank" rel="noreferrer">
                <strong>{r.name.replace(/[-_]/g, ' ')}</strong>
                <span className="msg">{r.commit?.message ?? 'Open the repository'}</span>
                <span className="meta">{[r.language, `pushed ${ago(r.pushedAt)}`].filter(Boolean).join(', ')}</span>
              </a>
              <Wheels />
            </div>
          )) : (
            <div className="carriage">
              <a href={links.github} target="_blank" rel="noreferrer">
                <strong>{state.status === 'loading' ? 'Arriving' : 'Running late'}</strong>
                <span className="msg">{state.status === 'loading' ? 'Fetching recent work from GitHub.' : 'GitHub could not be reached. See my repositories there instead.'}</span>
              </a>
              <Wheels />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
