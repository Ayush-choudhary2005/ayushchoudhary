import { useEffect, useRef, useState } from 'react'
import { honours, jobs, links, projects, skills } from './data.js'
import { toys } from './toys.jsx'

const Out = ({ href, children, ...p }) => <a href={href} target="_blank" rel="noreferrer" {...p}>{children}</a>

function Project({ project: p }) {
  const Toy = toys[p.id]
  return (
    <>
      <p className="lead">{p.about}</p>
      <div className="row">
        {p.demo && <Out className="btn main" href={p.demo}>Open the live demo</Out>}
        <Out className={`btn ${p.demo ? '' : 'main'}`} href={p.code}>Read the code</Out>
      </div>
      {p.demoNote && <p className="hint">{p.demoNote}</p>}
      <Toy project={p} />
      <h3>How it works</h3>
      <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
      <dl className="figures">{p.figures.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>
      <p><b>Built with</b> {p.stack.join(', ')}</p>
    </>
  )
}

function About({ open }) {
  return (
    <>
      <p className="lead">Hi, I'm Ayush. I build full-stack web apps, and the security that protects them.</p>
      <p>I'm from Sikar, Rajasthan, and I'm studying computer science at VIT-AP University, graduating in 2027.</p>
      <p>This is my desktop. Every project here is an app you can play with.</p>
      <div className="row">
        <button className="btn main" onClick={() => open('api-security')}>Try to hack something</button>
        <button className="btn" onClick={() => open('resume')}>Just show the resume</button>
      </div>
    </>
  )
}

function Resume({ open }) {
  return (
    <>
      {links.resume && <a className="btn main" href={links.resume}>Download PDF</a>}
      <h3>Experience</h3>
      {jobs.map((j) => (
        <article key={j.org}>
          <h4>{j.role}, {j.org}</h4><p className="when">{j.when}</p>
          <ul className="points">{j.points.map((parts, i) => <li key={i}>{parts.map((t) => (Array.isArray(t) ? <Out key={t[1]} href={t[1]}>{t[0]}</Out> : t))}</li>)}</ul>
        </article>
      ))}
      <h3>Projects</h3>
      <ul className="points">{projects.map((p) => <li key={p.id}><button className="link" onClick={() => open(p.id)}>{p.name}</button> {p.short}.</li>)}</ul>
      <h3>Education</h3>
      <h4>B.Tech in Computer Science, VIT-AP University</h4>
      <p className="when">Expected 2027</p><p>CGPA 8.41 out of 10, as of the sixth semester.</p>
      <h3>Achievements</h3>
      <dl className="wins">{honours.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
      <h3>Skills</h3>
      <dl className="skills">{skills.map(([k, l]) => <div key={k}><dt>{k}</dt><dd>{l.join(', ')}</dd></div>)}</dl>
    </>
  )
}

const units = [['year', 31536e3], ['month', 2592e3], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]]
const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
function ago(iso) {
  const s = (Date.now() - new Date(iso)) / 1000
  const [unit, size] = units.find(([, n]) => s >= n) ?? units.at(-1)
  return rtf.format(-Math.floor(s / size), unit)
}
function GitHub() {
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
    <>
      <p className="lead">What I pushed most recently, straight from GitHub.</p>
      {state.status === 'loading' && <p role="status">Fetching my repositories...</p>}
      {state.status === 'error' && <p role="status">GitHub can't be reached right now. Try again later, or see my profile there.</p>}
      {state.status === 'ready' && <ul className="repos">{state.repos.map((r) => (
        <li key={r.name}><Out href={r.url}>{r.name}</Out><span>{r.commit?.message}</span><small>{[r.language, `pushed ${ago(r.pushedAt)}`].filter(Boolean).join(' · ')}</small></li>
      ))}</ul>}
      <Out className="btn" href={links.github}>Open my GitHub profile</Out>
    </>
  )
}

function Contact() {
  const [copied, setCopied] = useState('')
  const copy = () => navigator.clipboard.writeText(links.email).then(() => setCopied('Copied.'), () => setCopied('Copying failed. Select the address instead.'))
  return (
    <>
      <p className="lead">Email is the best way to reach me.</p>
      <p className="mail"><a href={`mailto:${links.email}`}>{links.email}</a></p>
      <div className="row"><button className="btn main" onClick={copy}>Copy address</button><Out className="btn" href={links.linkedin}>LinkedIn</Out><Out className="btn" href={links.github}>GitHub</Out></div>
      <p role="status">{copied}</p>
    </>
  )
}

const HELP = `ls               list the apps
open <app>       open one, e.g. open bond-engine
whoami           who is this
skills           what I work with
contact          how to reach me
wallpaper <c>    orange, yellow, blue or pink
clear            clear the screen
exit             close the terminal`
function Terminal({ open, close, setWall, walls }) {
  const [lines, setLines] = useState(['Type "help" to see what you can do here.'])
  const [value, setValue] = useState('')
  const past = useRef([]), at = useRef(0), end = useRef(null)
  useEffect(() => { end.current.scrollIntoView({ block: 'nearest' }) }, [lines])
  const ids = apps.map((a) => a.id)

  function run(raw) {
    const [cmd = '', ...rest] = raw.trim().split(/\s+/)
    const arg = rest.join(' ').toLowerCase()
    switch (cmd.toLowerCase()) {
      case '': return ''
      case 'help': return HELP
      case 'ls': return ids.join('\n')
      case 'open': if (!ids.includes(arg)) return `No app called "${arg}". Try ls.`; open(arg); return `Opening ${arg}`
      case 'whoami': return 'Ayush Choudhary, full-stack developer from Sikar, Rajasthan'
      case 'skills': return skills.map(([k, l]) => `${k}: ${l.join(', ')}`).join('\n')
      case 'contact': return `${links.email}\n${links.linkedin}\n${links.github}`
      case 'wallpaper': if (!walls.includes(arg)) return `Pick one of: ${walls.join(', ')}`; setWall(arg); return `Wallpaper is now ${arg}`
      case 'exit': close(); return ''
      case 'sudo': if (arg === 'hire ayush') { open('contact'); return 'Permission granted.' } return 'Nice try. The only thing sudo can do here is "hire ayush".'
      default: return `${cmd}: command not found. Try help.`
    }
  }
  function submit(e) {
    e.preventDefault()
    if (value.trim()) past.current.push(value)
    at.current = past.current.length
    if (value.trim().toLowerCase() === 'clear') setLines([])
    else { const out = run(value); setLines((l) => [...l, `$ ${value}`, out].filter(Boolean).slice(-200)) }
    setValue('')
  }
  function key(e) {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      at.current = Math.max(0, Math.min(past.current.length, at.current + (e.key === 'ArrowUp' ? -1 : 1)))
      setValue(past.current[at.current] ?? '')
    } else if (e.key === 'Tab' && value.startsWith('open ')) {
      const hit = ids.find((i) => i.startsWith(value.slice(5)))
      if (hit && value !== `open ${hit}`) { e.preventDefault(); setValue(`open ${hit}`) }
    }
  }
  return (
    <div className="term">
      <div role="log">{lines.map((l, i) => <pre key={i} className={l.startsWith('$ ') ? 'cmd' : ''}>{l}</pre>)}</div>
      <form onSubmit={submit}><label htmlFor="term-in">$</label><input id="term-in" aria-label="Command" value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={key} autoComplete="off" autoCapitalize="off" spellCheck="false" /></form>
      <div ref={end} />
    </div>
  )
}

export const apps = [
  { id: 'about', name: 'About me', w: 510, h: 344, View: About },
  { id: 'resume', name: 'Resume', w: 660, h: 580, View: Resume },
  ...projects.map((p) => ({ id: p.id, name: p.name, label: p.label, w: 680, h: 600, View: () => <Project project={p} /> })),
  { id: 'github', name: 'GitHub', w: 540, h: 540, View: GitHub },
  { id: 'terminal', name: 'Terminal', w: 580, h: 380, View: Terminal },
  { id: 'contact', name: 'Contact', w: 500, h: 330, View: Contact },
]
