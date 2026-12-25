import { useCallback, useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react'
import { apps } from './apps.jsx'
import { Icon } from './icons.jsx'
import Tour from './Tour.jsx'
import Wallpaper from './Wallpaper.jsx'
import Window from './Window.jsx'

const WALLS = ['steel', 'night', 'blue', 'orange']
const find = (id) => apps.find((a) => a.id === id)
const fromHash = () => find(location.hash.slice(2))?.id

// The space above the name, right of the icons, holds the two featured projects.
const wide = () => innerWidth >= 1000
function spawnFeatured() {
  const x = 256, gap = 20, w = Math.floor((innerWidth - x - gap - 28) / 2)
  const h = Math.max(300, innerHeight - 64 - 24 - Math.min(innerWidth * 0.12, innerHeight * 0.23) - 64)
  return apps.filter((a) => a.featured).map((a, i) => ({ id: a.id, x: x + i * (w + gap), y: 24, w, h, max: false, min: false })).reverse()
}
function spawn(id, n) {
  const star = wide() && spawnFeatured().find((w) => w.id === id)
  if (star) return star
  const a = find(id), W = innerWidth, H = innerHeight - 64
  const w = Math.min(a.w, W - 24), h = Math.min(a.h, H - 24)
  const at = { x: Math.round((W - w) / 2 + (n % 5) * 34 - 90), y: Math.round((H - h) / 2 + (n % 5) * 26 - 40) }
  return { id, w, h, x: Math.max(12, Math.min(at.x, W - w - 12)), y: Math.max(12, Math.min(at.y, H - h - 12)), max: false, min: false }
}

// wins is in stacking order: the last one is on top.
function reducer(wins, { type, id, to, arg }) {
  const win = wins.find((w) => w.id === id)
  const rest = wins.filter((w) => w.id !== id)
  switch (type) {
    case 'open': return [...rest, { ...(win ?? spawn(id, wins.length)), min: false, ...(arg && { arg: { value: arg } }) }]
    case 'focus': return win ? [...rest, win] : wins
    case 'close': return rest
    case 'closeAll': return []
    case 'min': return [{ ...win, min: true }, ...rest]
    case 'max': return [...rest, { ...win, max: !win.max }]
    case 'set': return wins.map((w) => (w.id === id ? { ...w, ...to } : w))
    default: return wins
  }
}
function boot() {
  const id = fromHash()
  if (id) return [spawn(id, 0)]
  return wide() ? spawnFeatured() : innerWidth >= 720 ? [spawn('api-security', 0)] : []
}

const clock = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' })
function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 10000); return () => clearInterval(t) }, [])
  return <time className="clock" title="Time in Sikar, India">{clock.format(now)}<span> in Sikar</span></time>
}

export default function App() {
  const [wins, dispatch] = useReducer(reducer, null, boot)
  const [menu, setMenu] = useState(false)
  const [wall, setWall] = useState(() => { try { const w = localStorage.getItem('wall'); return WALLS.includes(w) ? w : WALLS[0] } catch { return WALLS[0] } })
  const bar = useRef(null), tour = useRef(null)
  const [invite] = useState(() => !fromHash())
  const clear = useCallback(() => dispatch({ type: 'closeAll' }), [])
  const open = useCallback((id, arg) => { setMenu(false); dispatch({ type: 'open', id, arg }) }, [])

  // Before other effects, so the wallpaper reads the new colours.
  useLayoutEffect(() => {
    document.documentElement.dataset.wall = wall
    try { localStorage.setItem('wall', wall) } catch { /* Private mode: the choice lasts for this visit. */ }
  }, [wall])

  // The address always names the top window, so any app can be shared as a link.
  const top = wins.findLast((w) => !w.min)?.id
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    history.replaceState(null, '', top ? `#/${top}` : location.pathname + location.search)
  }, [top])
  useEffect(() => {
    const go = () => { const id = fromHash(); if (id) open(id) }
    addEventListener('hashchange', go)
    return () => removeEventListener('hashchange', go)
  }, [open])
  useEffect(() => {
    if (!menu) return
    const away = (e) => { if (!bar.current.contains(e.target)) setMenu(false) }
    const esc = (e) => { if (e.key === 'Escape') { setMenu(false); bar.current.querySelector('.start').focus() } }
    addEventListener('pointerdown', away); addEventListener('keydown', esc)
    return () => { removeEventListener('pointerdown', away); removeEventListener('keydown', esc) }
  }, [menu])

  // Keep DOM order fixed while stacking changes, so inputs and iframes keep their state.
  const stable = apps.filter((a) => wins.some((w) => w.id === a.id))
  return (
    <>
      <main className="desktop">
        <Wallpaper wall={wall} />
        <nav className="icons" aria-label="Apps">
          {apps.filter((a) => a.featured).map((a) => <button className="star" key={a.id} data-app={a.id} onClick={() => open(a.id)}><Icon name={a.id} /><span>{a.name}</span></button>)}
          {apps.filter((a) => !a.featured && !a.inFolder).map((a) => <button key={a.id} data-app={a.id} onClick={() => open(a.id)}><Icon name={a.id} /><span>{a.label ?? a.name}</span></button>)}
        </nav>
        {stable.map((a) => {
          const z = wins.findIndex((w) => w.id === a.id)
          return (
            <Window key={a.id} app={a} win={wins[z]} z={z + 2} active={a.id === top} dispatch={dispatch}>
              <a.View open={open} arg={wins[z].arg} close={() => dispatch({ type: 'close', id: a.id })} setWall={setWall} walls={WALLS} />
            </Window>
          )
        })}
      </main>
      <footer className="taskbar" ref={bar}>
        <button className="start" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
        <button className="tour" onClick={() => { setMenu(false); tour.current.start() }}>Tour</button>
        {menu && (
          <div className="menu">
            {apps.filter((a) => !a.inFolder).map((a) => <button key={a.id} onClick={() => open(a.id)}><Icon name={a.id} />{a.name}</button>)}
            <fieldset><legend>Wallpaper</legend>{WALLS.map((w) => <button key={w} className={`swatch ${w}`} aria-label={w} aria-pressed={w === wall} onClick={() => setWall(w)} />)}</fieldset>
            {wins.length > 0 && <button className="close-all" onClick={() => { dispatch({ type: 'closeAll' }); setMenu(false) }}>Close all windows</button>}
          </div>
        )}
        <div className="tasks">{stable.map((a) => (
          <button key={a.id} aria-pressed={a.id === top} aria-label={a.name} title={a.name} onClick={() => dispatch({ type: a.id === top ? 'min' : 'open', id: a.id })}><Icon name={a.id} /><span>{a.label ?? a.name}</span></button>
        ))}</div>
        <Clock />
      </footer>
      <Tour ref={tour} invite={invite} clear={clear} />
    </>
  )
}
