import { useState } from 'react'
import { ARCH, Art, Border, Chhatri, Elephant, Flower } from './art.jsx'
import { projects } from './data.js'

function Leaf({ side }) {
  const x = side === 'left' ? 0 : 100
  return (
    <g className={`leaf ${side}`}>
      <path d={`M${x} 0h100v300H${x}z`} fill="#1f7a68" />
      <path d={`M${x} 0h8v300h-8zM${x + 92} 0h8v300h-8z`} fill="#14574c" />
      {[72, 146, 220].map((y) => (
        <g key={y}>
          <path d={`M${x + 18} ${y}h64v62H${x + 18}z`} fill="#14574c" />
          <path d={`M${x + 18} ${y}h64v5H${x + 23}v57h-5z`} fill="#0d3f37" />
          <path d={`M${x + 50} ${y + 10}l20 21-20 21-20-21z`} fill="#eda52f" />
        </g>
      ))}
    </g>
  )
}

function Opening({ project, gate, onOpen }) {
  const clip = `clip-${project.id}`
  return (
    <a className={`opening ${gate ? 'gate' : ''}`} href={`#/${project.id}`} onClick={onOpen}>
      <svg className={`arch wall-${project.wall}`} viewBox="-24 -14 248 334" aria-hidden="true">
        <defs><clipPath id={clip}><path d={ARCH} /></clipPath></defs>
        <path d="M-22-12h244v318H-22z" fill="#fff3d6" /><path d="M-14-4h228v310H-14z" fill="#9c2230" />
        <Flower x={6} y={18} s={0.95} a="#eda52f" b="#fff3d6" /><Flower x={194} y={18} s={0.95} a="#eda52f" b="#fff3d6" />
        <Flower x={8} y={58} s={0.5} a="#79c3c4" b="#fff3d6" /><Flower x={192} y={58} s={0.5} a="#79c3c4" b="#fff3d6" />
        <path d={ARCH} fill="none" stroke="#eda52f" strokeWidth="14" />
        <g clipPath={`url(#${clip})`}>
          <path className="recess" d="M-12 0h224v300H-12z" />
          <Art name={project.art} />
          <path d="M0 0h200v300h-10V10H0z" fill="#141f57" opacity=".25" />
          <Leaf side="left" /><Leaf side="right" />
        </g>
        <path d="M-24 300h248v10H-24z" fill="#fff3d6" /><path d="M-18 310h236l-10 10H-8z" fill="#c9791c" />
      </svg>
      <span className="plate"><strong>{project.name}</strong><span>{project.short}</span></span>
    </a>
  )
}

const SKIES = ['day', 'dusk', 'night']
function sikarSky() {
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Asia/Kolkata' }).format())
  return h >= 7 && h < 17 ? 'day' : (h >= 5 && h < 7) || (h >= 17 && h < 19) ? 'dusk' : 'night'
}

export default function Haveli({ onOpen }) {
  const [sky, setSky] = useState(sikarSky)
  const next = SKIES[(SKIES.indexOf(sky) + 1) % 3]
  const [gate, ...rest] = projects
  const open = (p) => <Opening key={p.id} project={p} onOpen={onOpen} />
  return (
    <div className={`haveli ${sky}`}>
      <div className="sky">
        <button className="orb" onClick={() => setSky(next)} aria-label={`Change the sky to ${next}`} title={`Change the sky to ${next}`} />
        <Chhatri className="c1" /><Chhatri className="c2" /><Chhatri className="c3" />
      </div>
      <Border tile="merlons" a="#eda52f" b="#9c2230" className="parapet" />
      <div className="facade">
        <Border tile="petals" a="#fff3d6" b="#1d2f7c" />
        <header className="name">
          <h1>Ayush Choudhary</h1>
          <p>I build full-stack web apps, and the security that keeps them standing. Open a window to see one.</p>
        </header>
        <Border tile="garland" a="#c9791c" b="#9c2230" />
        <section className="openings" id="work" aria-label="Projects">
          {rest.slice(0, 3).map(open)}
          <div className="ground">
            {open(rest[3])}
            <div className="gateway">
              <Elephant /><Opening project={gate} gate onOpen={onOpen} /><Elephant flip />
            </div>
            {open(rest[4])}
          </div>
        </section>
        <Border tile="diamonds" a="#eda52f" b="#9c2230" className="plinth" />
      </div>
    </div>
  )
}
