import { useEffect, useRef } from 'react'
import { calm, ghost } from './pointer.js'

const FONT = "'Archivo Variable', Arial, sans-serif"
const REACH = 130 // how far the cursor pushes dots, in pixels
const INTRO = 1500

export default function Wallpaper({ wall }) {
  const box = useRef(null), canvas = useRef(null)
  const paint = useRef(() => {})

  useEffect(() => {
    const cv = canvas.current, ctx = cv.getContext('2d'), still = calm()
    let W = 0, H = 0, cell = 8, dots = [], back = null, colors = {}, frame = 0, gone = false
    const born = performance.now()
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, power: 0, seen: -1e9 }
    let ripples = []

    function build() {
      const dpr = Math.min(2, devicePixelRatio || 1), css = getComputedStyle(document.documentElement)
      colors = { dot: css.getPropertyValue('--dot'), name: css.getPropertyValue('--name'), accent: css.getPropertyValue('--accent') }
      W = box.current.clientWidth; H = box.current.clientHeight
      if (!W || !H) return
      cv.width = W * dpr; cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const small = W < 720, lines = small ? ['Ayush', 'Choudhary'] : ['Ayush Choudhary']
      cell = small ? 5 : 7

      // Draw the name small, then read how much of each cell it covers.
      const k = 4 / cell, off = document.createElement('canvas')
      off.width = Math.ceil(W / cell) * 4; off.height = Math.ceil(H / cell) * 4
      const o = off.getContext('2d', { willReadFrequently: true })
      o.scale(k, k)
      o.font = `900 100px ${FONT}`
      const widest = Math.max(...lines.map((l) => o.measureText(l).width))
      const size = Math.min(((W - (small ? 28 : 52)) / widest) * 100, H * (small ? 0.14 : 0.25))
      o.font = `900 ${size}px ${FONT}`
      const base = H - size * 0.22 - 14
      lines.forEach((l, i) => o.fillText(l, small ? 14 : 24, base - (lines.length - 1 - i) * size * 0.94))
      box.current.style.setProperty('--name-h', `${H - base + (lines.length - 1) * size * 0.94 + size * 0.76}px`)
      const px = o.getImageData(0, 0, off.width, off.height).data

      back = document.createElement('canvas'); back.width = cv.width; back.height = cv.height
      const b = back.getContext('2d'); b.scale(dpr, dpr); b.fillStyle = colors.dot; b.beginPath()
      dots = []
      for (let cy = 0; cy * cell < H; cy++) for (let cx = 0; cx * cell < W; cx++) {
        let sum = 0
        for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) sum += px[((cy * 4 + y) * off.width + cx * 4 + x) * 4 + 3] ?? 0
        const cover = sum / 4080, x = (cx + 0.5) * cell, y = (cy + 0.5) * cell
        if (cover > 0.1) dots.push(x, y, cell * 0.49 * Math.sqrt(cover))
        else { b.moveTo(x + 1.1, y); b.arc(x, y, 1.1, 0, 7) }
      }
      b.fill()
    }

    function draw(now) {
      frame = 0
      if (!back) return
      const age = now - born, intro = !still && age < INTRO
      if (!still) {
        mouse.x += (mouse.tx - mouse.x) * 0.25; mouse.y += (mouse.ty - mouse.y) * 0.25
        mouse.power += ((now - mouse.seen < 900 ? 1 : 0) - mouse.power) * 0.09
      }
      ripples = ripples.filter((r) => now - r.t < 1100)
      const pushers = []
      if (mouse.power > 0.01) pushers.push([mouse.x, mouse.y, mouse.power])
      if (ghost.on && !still) pushers.push([ghost.x, ghost.y, 1])

      ctx.clearRect(0, 0, W, H)
      ctx.drawImage(back, 0, 0, W, H)
      const plain = new Path2D(), lit = new Path2D()
      const dot = (path, x, y, r) => { path.moveTo(x + r, y); path.arc(x, y, r, 0, 7) }

      for (let i = 0; i < dots.length; i += 3) {
        let x = dots[i], y = dots[i + 1], r = dots[i + 2], heat = 0
        const ox = x, oy = y
        if (intro) { r *= Math.max(0, Math.min(1, ((age / INTRO) * 1.6 - ox / W) / 0.5)); if (r < 0.3) continue }
        for (const [px, py, power] of pushers) {
          const dx = ox - px, dy = oy - py, d = Math.hypot(dx, dy)
          if (d < REACH) { const f = (1 - d / REACH) ** 2 * power; x += (dx / (d || 1)) * f * 30; y += (dy / (d || 1)) * f * 30; heat = Math.max(heat, f) }
        }
        for (const p of ripples) {
          const a = (now - p.t) / 1100, d = Math.hypot(ox - p.x, oy - p.y), f = Math.max(0, 1 - Math.abs(d - a * 620) / 55) * (1 - a)
          if (f > 0) { x += ((ox - p.x) / (d || 1)) * f * 12; y += ((oy - p.y) / (d || 1)) * f * 12; heat = Math.max(heat, f * 0.7) }
        }
        dot(heat > 0.12 ? lit : plain, x, y, r)
      }
      // Empty-wallpaper dots swell under the cursor.
      for (const [px, py, power] of pushers) {
        const from = (v) => Math.max(0, Math.floor((v - REACH) / cell))
        for (let cy = from(py); (cy + 0.5) * cell < Math.min(H, py + REACH); cy++) for (let cx = from(px); (cx + 0.5) * cell < Math.min(W, px + REACH); cx++) {
          const x = (cx + 0.5) * cell, y = (cy + 0.5) * cell, d = Math.hypot(x - px, y - py)
          if (d < REACH) { const r = (1 - d / REACH) ** 2 * power * cell * 0.36; if (r > 0.9) dot(lit, x, y, r) }
        }
      }
      ctx.fillStyle = colors.name; ctx.fill(plain)
      ctx.fillStyle = colors.accent; ctx.fill(lit)
      if (intro || pushers.length || ripples.length || now - mouse.seen < 900) ask()
    }
    const ask = () => { if (!frame && !gone) frame = requestAnimationFrame(draw) }
    const redo = () => { if (!gone) { build(); ask() } }
    paint.current = redo

    const move = (e) => {
      if (still || e.pointerType === 'touch') return
      if (mouse.power < 0.02) { mouse.x = e.clientX; mouse.y = e.clientY }
      mouse.tx = e.clientX; mouse.ty = e.clientY; mouse.seen = performance.now(); ask()
    }
    const splash = (x, y) => { if (!still) { ripples.push({ x, y, t: performance.now() }); ask() } }
    const down = (e) => splash(e.clientX, e.clientY)
    const rip = (e) => splash(e.detail.x, e.detail.y)
    redo()
    document.fonts.load(`900 100px ${FONT}`).then(redo, () => {})
    const ro = new ResizeObserver(redo); ro.observe(box.current)
    addEventListener('pointermove', move); addEventListener('pointerdown', down)
    addEventListener('ripple', rip); addEventListener('wake-dots', ask)
    return () => {
      gone = true; cancelAnimationFrame(frame); ro.disconnect()
      removeEventListener('pointermove', move); removeEventListener('pointerdown', down)
      removeEventListener('ripple', rip); removeEventListener('wake-dots', ask)
    }
  }, [])
  useEffect(() => { paint.current() }, [wall])

  return (
    <div className="wallpaper" ref={box}>
      <canvas ref={canvas} aria-hidden="true" />
      <h1 className="unseen">Ayush Choudhary</h1>
      <p>Full-stack developer from Sikar, Rajasthan. Graduating in 2027.</p>
    </div>
  )
}
