import { useEffect, useRef } from 'react'
import { Icon } from './icons.jsx'

const BAR = 56 // taskbar height
export default function Window({ app, win, z, active, dispatch, children }) {
  const ref = useRef(null)
  useEffect(() => { if (active && !win.min) ref.current.contains(document.activeElement) || (ref.current.querySelector('#term-in') ?? ref.current).focus({ preventScroll: true }) }, [active, win.min])

  // One handler for moving and resizing; pointer capture keeps it working outside the window.
  const drag = (mode) => (e) => {
    if (e.button !== 0 || e.target.closest('button') || win.max || innerWidth < 720) return
    const el = e.currentTarget, from = { x: e.clientX, y: e.clientY }
    el.setPointerCapture(e.pointerId)
    const move = (m) => {
      const dx = m.clientX - from.x, dy = m.clientY - from.y
      dispatch({ type: 'set', id: app.id, to: mode === 'move'
        ? { x: Math.max(120 - win.w, Math.min(innerWidth - 120, win.x + dx)), y: Math.max(0, Math.min(innerHeight - BAR - 44, win.y + dy)) }
        : { w: Math.max(340, win.w + dx), h: Math.max(220, win.h + dy) } })
    }
    const stop = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', stop); el.removeEventListener('pointercancel', stop) }
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', stop); el.addEventListener('pointercancel', stop)
  }
  const act = (type) => () => dispatch({ type, id: app.id })
  return (
    <section
      ref={ref} className={`window ${active ? 'active' : ''} ${win.max ? 'max' : ''} app-${app.id}`} hidden={win.min}
      style={{ left: win.x, top: win.y, width: win.w, height: win.h, zIndex: z }} role="dialog" aria-label={app.name} tabIndex="-1"
      onPointerDown={() => !active && dispatch({ type: 'focus', id: app.id })}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); act('close')() } }}
    >
      <header onPointerDown={drag('move')} onDoubleClick={(e) => !e.target.closest('button') && act('max')()}>
        <Icon name={app.id} /><h2>{app.name}</h2>
        <button className="only-big" onClick={act('min')} aria-label={`Minimise ${app.name}`}><svg viewBox="0 0 16 16"><path d="M3 12h10" /></svg></button>
        <button className="only-big" onClick={act('max')} aria-label={`${win.max ? 'Restore' : 'Maximise'} ${app.name}`}><svg viewBox="0 0 16 16"><path d={win.max ? 'M3 6h7v7H3zM6 6V3h7v7h-3' : 'M3 3h10v10H3z'} /></svg></button>
        <button onClick={act('close')} aria-label={`Close ${app.name}`}><svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13" /></svg></button>
      </header>
      <div className="body">{children}</div>
      <div className="grip only-big" onPointerDown={drag('size')} aria-hidden="true" />
    </section>
  )
}
