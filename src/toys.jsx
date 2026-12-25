import { useEffect, useMemo, useRef, useState } from 'react'

/* API security: an in-browser simulation using the platform's real thresholds */
const RULES = [
  { key: 'logins', label: 'Failed logins', limit: 5, name: 'Password guessing', stage: 'Credential access' },
  { key: 'paths', label: 'Different paths', limit: 15, name: 'Endpoint scan', stage: 'Reconnaissance' },
  { key: 'burst', label: 'Burst of requests', limit: 30, name: 'Request burst', stage: 'Impact' },
]
const MAX = 50
const MOVES = {
  normal: { label: 'Browse normally', add: { total: 1 }, req: 'GET /products' },
  brute: { label: 'Guess passwords', add: { total: 3, logins: 3 }, req: 'POST /login, 3 times' },
  scan: { label: 'Scan for pages', add: { total: 8, paths: 8 }, req: 'GET /admin, /backup, /.env and 5 more' },
  flood: { label: 'Flood the server', add: { total: 20, burst: 20 }, req: 'GET /products, 20 times' },
}
const CLEAN = { total: 0, logins: 0, paths: 0, burst: 0, log: [] }
function step(s, kind) {
  const m = MOVES[kind], id = s.log.length
  if (s.total > MAX) return { ...s, log: [{ id, req: m.req, code: 429, text: 'Refused' }, ...s.log] }
  const n = { ...s }
  for (const [k, v] of Object.entries(m.add)) n[k] += v
  const hit = RULES.find((r) => n[r.key] > r.limit && s[r.key] <= r.limit)
  const out = n.total > MAX
  const text = out ? 'Address blocked' : hit ? `Alert: ${hit.name}` : 'Allowed'
  return { ...n, log: [{ id, req: m.req, code: out ? 429 : kind === 'brute' ? 401 : kind === 'scan' ? 404 : 200, bad: out || !!hit, text }, ...s.log] }
}
function Security() {
  const [s, setS] = useState(CLEAN)
  const blocked = s.total > MAX
  const chain = RULES.filter((r) => s[r.key] > r.limit)
  return (
    <div className="toy">
      <h3>Attack it yourself</h3>
      <div className="row">{Object.entries(MOVES).map(([k, m]) => <button className="btn" key={k} onClick={() => setS((c) => step(c, k))}>{m.label}</button>)}</div>
      <dl className="meters">
        {[...RULES, { key: 'total', label: 'All requests', limit: MAX }].map((r) => (
          <div key={r.key} className={s[r.key] > r.limit ? 'over' : ''}><dt>{r.label}</dt><dd><i><u style={{ width: `${Math.min(100, (s[r.key] / r.limit) * 100)}%` }} /></i><b>{s[r.key]} / {r.limit}</b></dd></div>
        ))}
      </dl>
      <p className={`status ${blocked ? 'bad' : ''}`} role="status">
        {blocked ? 'Blocked for five minutes. Even normal browsing is refused now.' : chain.length ? `Caught: ${chain.map((r) => `${r.name} (${r.stage.toLowerCase()})`).join(', ')}.` : 'No alerts yet. Pass a limit to set one off.'}
        {s.log.length > 0 && <button className="link" onClick={() => setS(CLEAN)}>Start over</button>}
      </p>
      <ol className="log">
        {s.log.length === 0 && <li className="empty">Your requests will show up here.</li>}
        {s.log.slice(0, 4).map((r) => <li key={r.id} className={r.bad || r.text === 'Refused' ? 'bad' : ''}><b>{r.code}</b><code>{r.req}</code><span>{r.text}</span></li>)}
      </ol>
      <p className="hint">A simulation with the platform's real limits, treating every click as the same minute. Nothing is sent anywhere.</p>
    </div>
  )
}

/* Info Social: send made-up stories through the publishing checks */
const STORIES = [
  { t: 'A comet is visible this week', src: true },
  { t: 'You won\'t believe this one trick', src: false },
  { t: 'A new bridge opens in the city', src: true },
  { t: 'A comet is visible this week', src: true, seen: true },
  { t: 'A lost letter turns up after a century', src: true },
]
function Pipeline() {
  const [n, setN] = useState(0)
  const done = STORIES.slice(0, n), next = STORIES[n]
  const feed = done.filter((s) => s.src && !s.seen)
  const last = done.at(-1)
  return (
    <div className="toy">
      <h3>Run the morning script</h3>
      <div className="split">
        <div className="incoming">
          <h4>Incoming story</h4>
          {next ? <div className="feed-card"><p>{next.t}</p><span>{next.src ? 'Has a source link' : 'No source link'}</span></div> : <div className="feed-card"><p>That was the last one.</p><span>The next run is tomorrow</span></div>}
          <button className="btn main" onClick={() => setN(next ? n + 1 : 0)}>{next ? 'Check this story' : 'Run it again'}</button>
        </div>
        <div>
          <h4>Your feed</h4>
          <ul className="mini-feed">{feed.map((s) => <li key={s.t}>{s.t}</li>)}{!next && <li className="end">You're caught up. Go and do something else.</li>}{next && feed.length === 0 && <li className="end">Nothing published yet.</li>}</ul>
        </div>
      </div>
      <p className="status" role="status">{!last ? 'Five stories are waiting.' : !last.src ? 'Thrown away: no source link.' : last.seen ? 'Skipped: already published.' : 'Published, with a link to its source.'}</p>
      <p className="hint">These stories are made up. The checks work like the real ones.</p>
    </div>
  )
}

/* Bond engine: standard semi-annual pricing */
export function bondPrice(coupon, yld, years) {
  const n = years * 2, c = coupon / 2, r = yld / 200
  let p = 100 / (1 + r) ** n
  for (let k = 1; k <= n; k++) p += c / (1 + r) ** k
  return p
}
function Slider({ id, label, value, set, min, max, step, unit }) {
  return (
    <label className="slider" htmlFor={id}><span>{label}<b>{value}{unit}</b></span>
      <input id={id} type="range" {...{ min, max, step, value }} onChange={(e) => set(Number(e.target.value))} /></label>
  )
}
function Bond() {
  const [c, setC] = useState(7)
  const [y, setY] = useState(6)
  const [t, setT] = useState(10)
  const price = bondPrice(c, y, t)
  const top = bondPrice(c, 1, t), low = bondPrice(c, 14, t)
  const X = (v) => 10 + ((v - 1) / 13) * 280, Y = (p) => 110 - ((p - low) / (top - low)) * 100
  const line = Array.from({ length: 53 }, (_, i) => 1 + i / 4).map((v) => `${X(v)},${Y(bondPrice(c, v, t))}`).join(' ')
  const gap = price - 100
  return (
    <div className="toy">
      <h3>Price a bond</h3>
      <div className="split">
        <div>
          <Slider id="b-c" label="Coupon" value={c} set={setC} min={0} max={12} step={0.25} unit="%" />
          <Slider id="b-y" label="Yield" value={y} set={setY} min={1} max={14} step={0.25} unit="%" />
          <Slider id="b-t" label="Maturity" value={t} set={setT} min={1} max={30} step={1} unit={t === 1 ? ' year' : ' years'} />
        </div>
        <div>
          <output className="big" htmlFor="b-c b-y b-t">{price.toFixed(2)}</output>
          <p>{Math.abs(gap) < 0.005 ? 'Trades at par' : `Trades at a ${gap > 0 ? 'premium' : 'discount'}`}, per 100 of face value</p>
          <svg className="curve" viewBox="0 0 300 120" role="img" aria-label="Price falls as yield rises"><polyline points={line} /><circle cx={X(y)} cy={Y(price)} r="7" /></svg>
          <p className="hint">Price falls as yield rises, from 1% to 14%.</p>
        </div>
      </div>
      <p className="hint">Two coupons a year. A small version of the idea, not the engine itself.</p>
    </div>
  )
}

/* Summary assistant: frequency-based sentence picking */
const STOP = new Set('a an and are as at be been but by can for from had has have he her his i if in into is it its not of on or our she so than that the their them then there these they this to too was we were what when which who will with you your'.split(' '))
const words = (s) => (s.toLowerCase().match(/[\p{L}\p{N}']+/gu) ?? []).filter((w) => w.length > 2 && !STOP.has(w))
export function pickSentences(text, count) {
  const sentences = text.match(/[^.!?]+(?:[.!?]+(?=\s|$)|[.!?](?=\S)[^.!?]*)*[.!?]*\s*/g) ?? []
  const freq = {}
  for (const w of words(text)) freq[w] = (freq[w] ?? 0) + 1
  const ranked = sentences.map((s, i) => {
    const ws = words(s)
    return { i, score: ws.reduce((n, w) => n + freq[w], 0) / Math.sqrt(ws.length || 1) }
  }).sort((a, b) => b.score - a.score || a.i - b.i)
  const keep = new Set(ranked.slice(0, count).map((r) => r.i))
  return sentences.map((s, i) => ({ s, keep: keep.has(i) }))
}
const SAMPLE = 'A long document is slow to read. Most readers want the main points of the document first. A summary gives those main points, but a reader cannot tell where they came from. Highlighting the chosen sentences in the document solves that. The reader sees the summary and its source together. Trust comes from being able to check.'
function Summary() {
  const [text, setText] = useState(SAMPLE)
  const [n, setN] = useState(2)
  const parts = useMemo(() => pickSentences(text, n), [text, n])
  return (
    <div className="toy">
      <h3>Summarise something</h3>
      <label htmlFor="s-text">Your text</label>
      <textarea id="s-text" rows="4" value={text} onChange={(e) => setText(e.target.value)} />
      <Slider id="s-n" label="Keep" value={n} set={setN} min={1} max={5} step={1} unit={n === 1 ? ' sentence' : ' sentences'} />
      <p className="marked">{parts.length ? parts.map((p, i) => (p.keep ? <mark key={i}>{p.s}</mark> : <span key={i}>{p.s}</span>)) : 'Type or paste some text above.'}</p>
      <p className="hint">Runs in your browser with simple word counting. The real app also reads PDFs and photos.</p>
    </div>
  )
}

/* CollabFlow: roles, optimistic moves and rollback */
const COLS = ['To do', 'Doing', 'Done']
function Kanban() {
  const [cards, setCards] = useState([{ t: 'Design login', c: 2 }, { t: 'Check roles', c: 1 }, { t: 'Write tests', c: 0 }, { t: 'Deploy', c: 0 }])
  const [role, setRole] = useState('member')
  const [offline, setOffline] = useState(false)
  const [msg, setMsg] = useState('Move a card with its arrows, or drag it.')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  const place = (t, c) => setCards((all) => all.map((k) => (k.t === t ? { ...k, c } : k)))
  const move = (t, to) => {
    const from = cards.find((k) => k.t === t)?.c
    if (from === undefined || to === from || !COLS[to]) return
    if (role === 'guest') return setMsg('Guests can look but not move cards.')
    place(t, to)
    if (!offline) return setMsg(`Moved "${t}" to ${COLS[to]}.`)
    setMsg('Moved straight away. Saving...')
    timer.current = setTimeout(() => { place(t, from); setMsg(`The network failed, so "${t}" went back.`) }, 900)
  }
  return (
    <div className="toy">
      <h3>Move some work</h3>
      <div className="row">
        <label htmlFor="k-role">You are a <select id="k-role" value={role} onChange={(e) => setRole(e.target.value)}>{['owner', 'admin', 'member', 'guest'].map((r) => <option key={r}>{r}</option>)}</select></label>
        <label htmlFor="k-net"><input id="k-net" type="checkbox" checked={offline} onChange={(e) => setOffline(e.target.checked)} /> Break the network</label>
      </div>
      <div className="kanban">{COLS.map((name, c) => (
        <div key={name} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); move(e.dataTransfer.getData('text/plain'), c) }}>
          <h4>{name}</h4>
          {cards.filter((k) => k.c === c).map((k) => (
            <div className="card" key={k.t} draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', k.t)}>{k.t}
              <span>
                <button onClick={() => move(k.t, c - 1)} disabled={c === 0} aria-label={`Move ${k.t} back`}>←</button>
                <button onClick={() => move(k.t, c + 1)} disabled={c === 2} aria-label={`Move ${k.t} forward`}>→</button>
              </span>
            </div>
          ))}
        </div>
      ))}</div>
      <p className="status" role="status">{msg}</p>
    </div>
  )
}

/* RFM: figures from the project README */
const SEG = [['Recent, low engagement', 27, 26.0], ['At risk, once valuable', 21, 22.7], ['Regular', 22, 21.5], ['Champions', 15, 16.1], ['Lost', 15, 13.7]]
function Segments() {
  const [by, setBy] = useState('revenue')
  const col = by === 'revenue' ? 2 : 1
  return (
    <div className="toy">
      <h3>Who brings in the money?</h3>
      <div className="row" role="group" aria-label="Measure">
        <button className="btn" aria-pressed={by === 'revenue'} onClick={() => setBy('revenue')}>Share of revenue</button>
        <button className="btn" aria-pressed={by === 'customers'} onClick={() => setBy('customers')}>Number of customers</button>
      </div>
      <dl className="bars">{SEG.map((s) => (
        <div key={s[0]} className={s[0].startsWith('At risk') ? 'hot' : ''}><dt>{s[0]}</dt><dd><i style={{ width: `${s[col] * 2.6}%` }} /><b>{s[col]}{by === 'revenue' ? '%' : ''}</b></dd></div>
      ))}</dl>
    </div>
  )
}

/* Jaipur Club Foot: what "editing without coding" means */
export function AdminDemo() {
  const [draft, setDraft] = useState({ title: 'Volunteer day this Saturday', text: 'Join us at 10 am. No experience needed.', banner: true })
  const [live, setLive] = useState(draft)
  const changed = JSON.stringify(draft) !== JSON.stringify(live)
  const edit = (k) => (e) => setDraft({ ...draft, [k]: k === 'banner' ? e.target.checked : e.target.value })
  return (
    <div className="toy">
      <h3>Edit a website without code</h3>
      <div className="split">
        <div className="admin">
          <h4>Admin portal</h4>
          <label htmlFor="a-title">Heading<input id="a-title" type="text" maxLength="60" value={draft.title} onChange={edit('title')} /></label>
          <label htmlFor="a-text">Message<textarea id="a-text" rows="3" maxLength="160" value={draft.text} onChange={edit('text')} /></label>
          <label className="check" htmlFor="a-banner"><input id="a-banner" type="checkbox" checked={draft.banner} onChange={edit('banner')} /> Show it on the website</label>
          <button className="btn main" disabled={!changed} onClick={() => setLive(draft)}>Publish</button>
        </div>
        <div>
          <h4>Live website</h4>
          <div className="site">
            <div className="site-bar"><i /><i /><i /></div>
            {live.banner && <div className="site-news"><b>{live.title}</b><p>{live.text}</p></div>}
            <div className="site-fill"><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <p className="status" role="status">{changed ? 'You have changes that are not live yet.' : 'The website is up to date.'}</p>
      <p className="hint">A small example with made-up content, not the real portal.</p>
    </div>
  )
}

export const toys = {
  'api-security': Security, 'info-social': Pipeline, 'bond-engine': Bond,
  'document-summary': Summary, collabflow: Kanban, 'rfm-segmentation': Segments,
}
