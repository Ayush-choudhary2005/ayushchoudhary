import { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { calm, ghost, ripple, wake } from './pointer.js'

const $ = (s) => document.querySelector(s)
const button = (root, text) => [...document.querySelectorAll(`${root} button`)].find((b) => b.textContent.trim() === text)

// The tour uses the real page: it finds buttons, moves to them and presses them.
async function script({ say, wait, press, type, launch, reveal, aside, home }) {
  await say("Hi, I'm Ayush. Watch my cursor.", 1500)
  await launch('api-security')
  await say('This one I am proudest of. It catches attacks on APIs.', 2300)
  await reveal('.app-api-security .toy')
  say("Let's attack it. First, guessing passwords.")
  const hit = (t) => press(() => button('.app-api-security .toy', t))
  await hit('Guess passwords'); await wait(350); await hit('Guess passwords'); await wait(900)
  say('Caught. Now I flood it with requests.')
  await hit('Flood the server'); await wait(300); await hit('Flood the server'); await wait(300); await hit('Flood the server')
  await aside('api-security')
  await say('And I am locked out, by the same limits the real one uses.', 2600)

  await launch('info-social')
  await say('Info Social is a news feed that ends, so you can stop scrolling.', 2400)
  await reveal('.app-info-social .toy')
  await press(() => $('.app-info-social .incoming .btn')); await wait(700)
  await press(() => $('.app-info-social .incoming .btn'))
  await aside('info-social')
  await say('No source link? Then it never gets published.', 2300)

  await launch('terminal')
  say('Here is what I work with.')
  await type('#term-in', 'skills')
  await aside('terminal')
  await wait(2800)

  await launch('experience')
  await say('At Jaipur Club Foot I built an admin portal, so the team edits their site without code.', 3200)
  await launch('contact')
  await say("That's the tour. The computer is yours now.", 2600)
  await home()
}

export default function Tour({ ref, invite, clear }) {
  const [mode, setMode] = useState(invite ? 'invite' : 'off') // off, invite, run
  const [text, setText] = useState('')
  const [side, setSide] = useState('')
  const el = useRef(null), run = useRef(null)

  const place = useCallback((x, y) => {
    ghost.x = x; ghost.y = y
    if (el.current) el.current.style.transform = `translate(${x}px, ${y}px)`
    setSide(`${x > innerWidth - 320 ? 'left' : ''} ${y > innerHeight - 230 ? 'up' : ''}`)
    wake()
  }, [])
  const stop = useCallback(() => { run.current?.abort(); run.current = null; ghost.on = false; setMode('off'); wake() }, [])

  const start = useCallback(async () => {
    run.current?.abort()
    const ctl = new AbortController(), { signal } = ctl
    run.current = ctl
    const phone = () => innerWidth < 1000
    const check = () => { if (signal.aborted) throw signal.reason }
    const wait = (ms) => new Promise((ok, no) => {
      if (signal.aborted) return no(signal.reason)
      const t = setTimeout(ok, ms)
      signal.addEventListener('abort', () => { clearTimeout(t); no(signal.reason) }, { once: true })
    })
    const glide = (x, y) => new Promise((ok, no) => {
      const a = { x: ghost.x, y: ghost.y }, far = Math.hypot(x - a.x, y - a.y)
      if (calm() || far < 4) { place(x, y); return ok() }
      const ms = Math.min(1050, 320 + far * 0.75), bend = Math.min(70, far * 0.14), t0 = performance.now()
      const go = (now) => {
        if (signal.aborted) return no(signal.reason)
        const t = Math.min(1, (now - t0) / ms), e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, arc = Math.sin(Math.PI * e) * bend
        place(a.x + (x - a.x) * e + ((y - a.y) / far) * arc, a.y + (y - a.y) * e - ((x - a.x) / far) * arc)
        t < 1 ? requestAnimationFrame(go) : ok()
      }
      requestAnimationFrame(go)
    })
    async function press(find) {
      check()
      const b = typeof find === 'function' ? find() : $(find)
      if (!b) return
      const r = b.getBoundingClientRect()
      await glide(r.left + r.width * 0.6, r.top + r.height * 0.6)
      b.classList.add('pressed'); ripple(ghost.x, ghost.y)
      await wait(130); b.classList.remove('pressed'); b.click()
      await wait(220)
    }
    const say = async (t, ms) => { check(); setText(t); if (ms) await wait(ms) }
    const home = async () => { if (phone()) { const x = $('.window.active header button:last-of-type'); if (x) await press(() => x) } }
    const launch = async (id) => { await home(); await press(`[data-app="${id}"]`); await wait(250) }
    async function reveal(sel) {
      check()
      const t = $(sel), body = t?.closest('.body')
      if (!t) return
      body.scrollTo({ top: body.scrollTop + t.getBoundingClientRect().top - body.getBoundingClientRect().top - 14, behavior: calm() ? 'auto' : 'smooth' })
      await wait(750)
    }
    // Step off the content so the speech bubble doesn't hide it.
    async function aside(id) {
      const r = $(`.app-${id}`)?.getBoundingClientRect()
      if (!r) return
      if (innerWidth < 720) return glide(36, innerHeight - 236)
      if (r.right + 290 < innerWidth) return glide(r.right - 14, r.top + r.height * 0.5)
      return glide(r.left + 40, r.bottom - 26)
    }
    async function type(sel, word) {
      const input = $(sel)
      if (!input) return
      const r = input.getBoundingClientRect()
      await glide(r.left + 60, r.top + 14)
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
      for (let i = 1; i <= word.length; i++) { await wait(95); set.call(input, word.slice(0, i)); input.dispatchEvent(new Event('input', { bubbles: true })) }
      await wait(260); input.form.requestSubmit()
    }

    ghost.on = true; clear(); setMode('run'); setText('')
    try { await script({ say, wait, press, type, launch, reveal, aside, home }) } catch (e) { if (!signal.aborted) console.error(e) }
    if (run.current === ctl) stop()
  }, [clear, place, stop])
  useImperativeHandle(ref, () => ({ start, stop, running: () => !!run.current }), [start, stop])

  useEffect(() => {
    if (mode !== 'invite') return
    ghost.on = true
    const put = () => place(innerWidth < 720 ? 40 : innerWidth * 0.52, innerHeight * (innerWidth < 720 ? 0.5 : 0.42))
    put(); addEventListener('resize', put)
    return () => removeEventListener('resize', put)
  }, [mode, place])

  // Any real click, key or scroll hands the computer back. Scripted clicks are never trusted events.
  useEffect(() => {
    if (mode !== 'run') return
    const take = (e) => { if (e.isTrusted && !['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) stop() }
    const names = ['pointerdown', 'keydown', 'wheel']
    names.forEach((n) => addEventListener(n, take, { capture: true, passive: true }))
    return () => names.forEach((n) => removeEventListener(n, take, { capture: true }))
  }, [mode, stop])
  useEffect(() => () => { run.current?.abort(); ghost.on = false }, [])

  if (mode === 'off') return null
  return (
    <div className={`ghost ${mode} ${side}`} ref={(n) => { el.current = n; if (n) n.style.transform = `translate(${ghost.x}px, ${ghost.y}px)` }}>
      <svg viewBox="0 0 28 32" width="30" height="34" aria-hidden="true"><path d="M3 2l21 14.500-9.500 1.800L9.500 28z" /></svg>
      <div className="bubble">
        <b>Ayush</b>
        {mode === 'invite' ? (
          <>
            <p>Want me to show you around? It takes about 40 seconds.</p>
            <div className="row"><button className="btn main" onClick={start}>Show me</button><button className="btn" onClick={stop}>I'll look around</button></div>
          </>
        ) : <><p role="status">{text}</p><small>Click anywhere to take over</small></>}
      </div>
    </div>
  )
}
