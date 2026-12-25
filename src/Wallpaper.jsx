import { useEffect, useRef } from 'react'

// Each line shares a fixed amount of width between its letters. Letters near the pointer take more of it.
const LINES = ['Ayush', 'Choudhary']
const MEAN = 0.5

export default function Wallpaper() {
  const root = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lines = [...root.current.querySelectorAll('.line')].map((el) => [...el.children])
    const now = lines.map((l) => l.map(() => MEAN))
    let target = null, frame = 0
    const start = performance.now()

    function draw(t) {
      const intro = t - start < 2600
      const x = target?.x ?? (intro ? ((t - start) / 2600) * innerWidth : null)
      let moving = intro && !target
      const boxes = lines.map((l) => l.map((el) => { const b = el.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2] }))
      lines.forEach((letters, i) => {
        const pull = letters.map((_, j) => {
          if (x === null) return 1
          const dy = target ? (target.y - boxes[i][j][1]) / 1.6 : 0
          return 0.12 + Math.exp(-(((x - boxes[i][j][0]) ** 2 + dy ** 2) / (innerWidth * 0.13) ** 2))
        })
        const sum = pull.reduce((a, b) => a + b)
        letters.forEach((el, j) => {
          const want = Math.min(1, (pull[j] / sum) * MEAN * letters.length)
          const step = (want - now[i][j]) * 0.14
          now[i][j] += step
          if (Math.abs(step) > 0.0008) moving = true
          el.style.fontVariationSettings = `"wdth" ${(62 + 63 * now[i][j]).toFixed(1)}, "wght" ${(560 + 340 * now[i][j]).toFixed(0)}`
        })
      })
      frame = moving ? requestAnimationFrame(draw) : 0
    }
    const wake = () => { if (!frame) frame = requestAnimationFrame(draw) }
    const move = (e) => { if (e.pointerType !== 'touch') { target = { x: e.clientX, y: e.clientY }; wake() } }
    const leave = () => { target = null; wake() }
    wake()
    addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])
  return (
    <div className="wallpaper">
      <p>Full-stack developer from Sikar, Rajasthan. Graduating in 2027.</p>
      <h1 ref={root} aria-label="Ayush Choudhary">
      {LINES.map((l) => <span className="line" key={l} aria-hidden="true">{[...l].map((c, i) => <span key={i}>{c}</span>)}</span>)}
      </h1>
    </div>
  )
}
