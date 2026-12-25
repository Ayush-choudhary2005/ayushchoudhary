import { useEffect, useRef } from 'react'
import { ARCH, Art, Border } from './art.jsx'
import { projects } from './data.js'

export default function Room({ project, origin, onClose }) {
  const ref = useRef(null)
  const title = useRef(null)
  useEffect(() => {
    const d = ref.current
    d.showModal()
    document.documentElement.classList.add('in-room')
    return () => {
      document.documentElement.classList.remove('in-room')
      d.close()
    }
  }, [])
  useEffect(() => {
    ref.current.scrollTop = 0
    title.current.focus({ preventScroll: true })
  }, [project])

  const i = projects.indexOf(project)
  const next = projects[(i + 1) % projects.length]
  return (
    <dialog
      ref={ref} className={`room wall-${project.wall}`} aria-labelledby="room-title"
      style={{ '--x': `${origin.x}px`, '--y': `${origin.y}px` }}
      onCancel={(e) => { e.preventDefault(); onClose() }}
    >
      <Border tile="petals" a="#eda52f" b="#141f57" />
      <div className="room-in">
        <svg className="room-art" viewBox="-18 -18 236 328" aria-hidden="true">
          <defs><clipPath id="room-clip"><path d={ARCH} /></clipPath></defs>
          <path d={ARCH} fill="none" stroke="#eda52f" strokeWidth="14" />
          <g clipPath="url(#room-clip)"><path className="recess" d="M-12 0h224v300H-12z" /><Art name={project.art} /></g>
        </svg>
        <div className="room-text">
          <h2 id="room-title" ref={title} tabIndex="-1">{project.name}</h2>
          <p className="lead">{project.about}</p>
          <dl className="figures">
            {project.figures.map(([n, label]) => <div key={label}><dt>{label}</dt><dd>{n}</dd></div>)}
          </dl>
          <div className="actions">
            {project.demo && <a className="btn solid" href={project.demo} target="_blank" rel="noreferrer">Open the live demo</a>}
            <a className="btn" href={project.code} target="_blank" rel="noreferrer">Read the code</a>
          </div>
          {project.demoNote && <p className="note">{project.demoNote}</p>}
          <ul className="points">{project.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="stack"><strong>Built with</strong> {project.stack.join(', ')}</p>
        </div>
      </div>
      <nav className="room-nav" aria-label="Rooms">
        <button className="btn" onClick={onClose}>Back to the haveli</button>
        <a className="btn" href={`#/${next.id}`}>Next: {next.name}</a>
      </nav>
    </dialog>
  )
}
