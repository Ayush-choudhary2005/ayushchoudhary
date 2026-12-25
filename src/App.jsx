import { useCallback, useEffect, useRef, useState } from 'react'
import { Border } from './art.jsx'
import Haveli from './Haveli.jsx'
import Room from './Room.jsx'
import Train from './Train.jsx'
import { honours, jobs, links, projects, skills } from './data.js'

const fromHash = () => projects.find((p) => `#/${p.id}` === window.location.hash) ?? null

export default function App() {
  const [room, setRoom] = useState(fromHash)
  const [origin, setOrigin] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const opener = useRef(null)

  useEffect(() => {
    const sync = () => setRoom(fromHash())
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  const onOpen = useCallback((e) => {
    const b = e.currentTarget.getBoundingClientRect()
    setOrigin({ x: b.left + b.width / 2, y: b.top + b.height / 2 })
    opener.current = e.currentTarget
  }, [])
  const onClose = useCallback(() => {
    window.history.pushState(null, '', window.location.pathname + window.location.search)
    setRoom(null)
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }))
  }, [])

  return (
    <>
      <nav className="top" aria-label="Main">
        <a href="#work">Work</a><a href="#experience">Experience</a><a href="#github">GitHub</a><a href="#contact">Contact</a>
      </nav>
      <main>
        <Haveli onOpen={onOpen} />

        <section className="band about" id="about">
          <div className="wrap">
            <h2>Why a painted house?</h2>
            <div>
              <p className="lead">I'm from Sikar, in Shekhawati, where merchants had their havelis painted inside and out with gods, elephants, trains and motor cars. This one is mine.</p>
              <p>I'm studying computer science at VIT-AP University, graduating in 2027, with a CGPA of 8.41 out of 10 as of my sixth semester.</p>
            </div>
          </div>
        </section>

        <section className="band ledger-band" id="experience">
          <div className="ledger">
            <div className="page">
              <h2>Experience</h2>
              {jobs.map((j) => (
                <article key={j.org}>
                  <h3>{j.role}, {j.org}</h3>
                  <p className="when">{j.when}</p>
                  <ul>{j.points.map((parts, i) => (
                    <li key={i}>{parts.map((t) => (Array.isArray(t)
                      ? <a key={t[1]} href={t[1]} target="_blank" rel="noreferrer">{t[0]}</a> : t))}</li>
                  ))}</ul>
                </article>
              ))}
            </div>
            <div className="page">
              <h2>Also on the books</h2>
              <dl>{honours.map(([n, text]) => <div key={n}><dt>{n}</dt><dd>{text}</dd></div>)}</dl>
            </div>
          </div>
        </section>

        <section className="band skills" aria-labelledby="skills-title">
          <div className="wrap">
            <h2 id="skills-title">What I work with</h2>
            <div className="arches">{skills.map(([k, list]) => (
              <div className="niche" key={k}><h3>{k}</h3><ul>{list.map((s) => <li key={s}>{s}</li>)}</ul></div>
            ))}</div>
          </div>
        </section>

        <Train />
      </main>

      <footer id="contact">
        <Border tile="diamonds" a="#eda52f" b="#6d1424" />
        <div className="band"><div className="wrap">
          <h2>The door is open</h2>
          <p><a className="mail" href={`mailto:${links.email}`}>{links.email}</a></p>
          <div className="actions">
            <a className="btn" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            {links.resume && <a className="btn" href={links.resume}>Resume (PDF)</a>}
          </div>
        </div></div>
      </footer>
      {room && <Room project={room} origin={origin} onClose={onClose} />}
    </>
  )
}
