import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { honours, jobs, links, projects, repoOf, skills } from './data.js'
import { Icon } from './icons.jsx'
import { AdminDemo, toys } from './toys.jsx'

const Markdown = lazy(() => import('./Markdown.jsx'))

const Out = ({ href, children, ...p }) => <a href={href} target="_blank" rel="noreferrer" {...p}>{children}</a>

function Detail({ d, open }) {
  return (
    <section>
      <h3>{d.title}</h3>
      {d.text && <p>{d.text}</p>}
      {d.open && <button className="btn" onClick={() => open(d.open)}>Open {projects.find((p) => p.id === d.open).name}</button>}
      {d.steps && <ol className="steps">{d.steps.map(([t, x]) => <li key={t}><b>{t}</b><span>{x}</span></li>)}</ol>}
      {d.points && <ul className="points">{d.points.map((x) => <li key={x}>{x}</li>)}</ul>}
      {d.demo && <AdminDemo />}
      {d.table && <table><thead><tr>{d.table[0].map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{d.table.slice(1).map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table>}
    </section>
  )
}

function Project({ project: p, open }) {
  const Toy = toys[p.id]
  return (
    <>
      <p className="lead">{p.about}</p>
      <div className="row">
        {p.demo && <Out className="btn main" href={p.demo}>Open the live demo</Out>}
        <Out className={`btn ${p.demo ? '' : 'main'}`} href={p.code}>Read the code</Out>
        <button className="btn" onClick={() => open('readmes', p.id)}>README</button>
      </div>
      {p.demoNote && <p className="hint">{p.demoNote}</p>}
      {Toy && <Toy project={p} />}
      {p.figures.length > 0 && <dl className="figures">{p.figures.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>}
      {p.shot && <Out className="shot" href={p.demo}><img src={p.shot.src} alt={p.shot.alt} width="1200" height="750" loading="lazy" /></Out>}
      {p.points && <Detail d={{ title: 'How it works', points: p.points }} />}
      {p.details?.map((d) => <Detail key={d.title} d={d} open={open} />)}
      <p><b>Built with</b> {p.stack.join(', ')}</p>
    </>
  )
}

function About({ open }) {
  return (
    <>
      <p className="lead">Hi, I'm Ayush. I build full-stack web apps, and the security that protects them.</p>
      <p>I'm from Sikar, Rajasthan, and I'm studying computer science at VIT-AP University, graduating in 2027.</p>
      <p>This is my desktop. The two projects I'm proudest of are API Security and Info Social. The rest are in the All projects folder.</p>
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

function Experience({ open }) {
  const [id, setId] = useState(jobs[0].id)
  const pane = useRef(null)
  const job = jobs.find((j) => j.id === id)
  useEffect(() => { pane.current.scrollTop = 0 }, [id])
  return (
    <div className="reader">
      <nav aria-label="Internships">{jobs.map((j) => (
        <button key={j.id} aria-current={j.id === id ? 'true' : undefined} onClick={() => setId(j.id)}><Icon name="experience" /><span>{j.org}</span></button>
      ))}</nav>
      <div className="paper job" ref={pane} tabIndex="0" role="region" aria-label={job.org}>
        <div><h3>{job.role}, {job.org}</h3><p className="when">{job.when}</p></div>
        <p className="lead">{job.about}</p>
        {job.sites && <div className="row">{job.sites.map(([n, u]) => <Out key={u} className="btn" href={u}>{n}</Out>)}</div>}
        {job.details.map((d) => <Detail key={d.title} d={d} open={open} />)}
      </div>
    </div>
  )
}

const units = [['year', 31536e3], ['month', 2592e3], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]]
const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
function ago(iso) {
  const s = (Date.now() - new Date(iso)) / 1000
  const [unit, size] = units.find(([, n]) => s >= n) ?? units.at(-1)
  return rtf.format(-Math.floor(s / size), unit)
}
function AllProjects({ open }) {
  const [live, setLive] = useState({ status: 'loading', repos: [] })
  useEffect(() => {
    const stop = new AbortController()
    fetch('/api/github', { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`Status ${r.status}`))))
      .then(({ repos }) => setLive({ status: 'ready', repos }))
      .catch((e) => e.name !== 'AbortError' && setLive({ status: 'error', repos: [] }))
    return () => stop.abort()
  }, [])
  const known = new Set(projects.map(repoOf))
  // Repositories pushed after this site was written still show up, straight from GitHub.
  const extra = live.repos.filter((r) => !known.has(r.name) && r.name !== 'ayushchoudhary')
  const last = (name) => { const r = live.repos.find((x) => x.name === name); return r && <small>Last pushed {ago(r.pushedAt)}{r.commit && `: ${r.commit.message}`}</small> }
  return (
    <>
      <ul className="files">
        {projects.map((p) => (
          <li key={p.id}>
            <Icon name={p.id} />
            <div><button className="link" onClick={() => open(p.id)}>{p.name}</button><p>{p.short}. {p.stack.slice(0, 4).join(', ')}.</p>{last(repoOf(p))}</div>
            <div className="row"><button className="btn" onClick={() => open('readmes', p.id)} aria-label={`README for ${p.name}`}>README</button><Out className="btn" href={p.code} aria-label={`Code for ${p.name}`}>Code</Out></div>
          </li>
        ))}
        {extra.map((r) => <li key={r.name}><Icon name="projects" /><div><Out href={r.url}>{r.name}</Out><p>{r.language}</p>{last(r.name)}</div></li>)}
      </ul>
      <p className="hint" role="status">{{ loading: 'Checking GitHub for the latest pushes...', ready: 'Last pushes come live from GitHub.', error: "GitHub can't be reached right now, so the latest pushes are missing." }[live.status]}</p>
      <Out className="btn" href={links.github}>Open my GitHub profile</Out>
    </>
  )
}

function Readmes({ arg }) {
  const [id, setId] = useState(arg?.value ?? projects[0].id)
  const [files, setFiles] = useState({})
  const pane = useRef(null)
  useEffect(() => { if (arg) setId(arg.value) }, [arg])
  const repo = repoOf(projects.find((p) => p.id === id))
  const file = files[repo]
  useEffect(() => {
    pane.current.scrollTop = 0
    if (typeof file === 'string') return
    const stop = new AbortController()
    fetch(`/api/readme?repo=${repo}`, { signal: stop.signal })
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`Status ${r.status}`))))
      .then((text) => setFiles((f) => ({ ...f, [repo]: text })))
      .catch((e) => e.name !== 'AbortError' && setFiles((f) => ({ ...f, [repo]: null })))
    return () => stop.abort()
    // Refetch only when the chosen file changes.
  }, [repo]) // eslint-disable-line react-hooks/exhaustive-deps
  const wait = <p role="status">Opening the file...</p>
  return (
    <div className="reader">
      <nav aria-label="README files">{projects.map((p) => (
        <button key={p.id} aria-current={p.id === id ? 'true' : undefined} onClick={() => setId(p.id)}><Icon name="readmes" /><span>{p.label ?? p.name}.md</span></button>
      ))}</nav>
      <div className="paper" ref={pane} tabIndex="0" role="region" aria-label={`${repo} README`}>
        <p className="where"><span>{repo}/README.md</span><Out href={`${links.github}/${repo}#readme`}>View on GitHub</Out></p>
        {file === undefined && wait}
        {file === null && <p role="status">This file couldn't be loaded. You can still read it on GitHub.</p>}
        {typeof file === 'string' && <Suspense fallback={wait}><Markdown key={repo} text={file} repo={repo} pane={pane} /></Suspense>}
      </div>
    </div>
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
open <app>       open one, e.g. open api-security
readme <app>     read its README
whoami           who is this
skills           what I work with
contact          how to reach me
wallpaper <c>    steel, night, blue or orange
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
      case 'readme': { const p = projects.find((x) => x.id === arg); if (!p) return `No README for "${arg}". Try ls.`; open('readmes', arg); return `Opening the ${p.name} README` }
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
  { id: 'about', name: 'About me', w: 510, h: 370, View: About },
  { id: 'experience', name: 'Experience', w: 860, h: 600, View: Experience },
  { id: 'resume', name: 'Resume', w: 660, h: 580, View: Resume },
  ...projects.map((p) => ({ id: p.id, name: p.name, label: p.label, featured: p.featured, inFolder: !p.featured, w: 680, h: 600, View: ({ open }) => <Project project={p} open={open} /> })),
  { id: 'projects', name: 'All projects', w: 720, h: 580, View: AllProjects },
  { id: 'readmes', name: 'README files', w: 860, h: 600, View: Readmes },
  { id: 'terminal', name: 'Terminal', w: 580, h: 380, View: Terminal },
  { id: 'contact', name: 'Contact', w: 500, h: 330, View: Contact },
]
