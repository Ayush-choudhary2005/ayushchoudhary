// Fresco illustrations. Light comes from the upper left everywhere.
const C = {
  ink: '#1b1a3a', indigo: '#1d2f7c', deep: '#141f57', madder: '#9c2230', wine: '#6d1424',
  ochre: '#eda52f', amber: '#c9791c', lime: '#fff3d6', sand: '#f3d391',
  green: '#1f7a68', leaf: '#14574c', sky: '#79c3c4', skin: '#a8623a',
}

export const ARCH =
  'M0 300V130a26 26 0 0 1 22-42a28 28 0 0 1 34-36C60 24 90 26 100 0C110 26 140 24 144 52a28 28 0 0 1 34 36a26 26 0 0 1 22 42V300Z'

const petals = (n, r, rx, ry) =>
  Array.from({ length: n }, (_, i) => (
    <ellipse key={i} cy={-r} rx={rx} ry={ry} transform={`rotate(${(360 / n) * i})`} />
  ))

export function Flower({ x = 0, y = 0, s = 1, a = C.madder, b = C.ochre }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g fill={a}>{petals(8, 9, 4.5, 8)}</g>
      <circle r="6" fill={b} /><circle r="2.5" fill={a} />
    </g>
  )
}

function Shield() {
  return (
    <>
      <g transform="translate(100 165)" fill={C.amber}>{petals(16, 74, 7, 26)}</g>
      <g stroke={C.lime} strokeWidth="7" strokeLinecap="round">
        <path d="M34 254 164 92M166 254 36 92" />
      </g>
      <g stroke={C.ochre} strokeWidth="9" strokeLinecap="round">
        <path d="M28 236l24 20M172 236l-24 20M30 262l-9 11M170 262l9 11" />
      </g>
      <circle cx="100" cy="170" r="62" fill={C.wine} />
      <circle cx="100" cy="167" r="60" fill={C.madder} />
      <path d="M52 131a60 60 0 0 1 72-19a70 70 0 0 0-72 19" fill="#cf4a4c" />
      <circle cx="100" cy="167" r="50" fill="none" stroke={C.ochre} strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" />
      <g fill={C.ochre}>
        <circle cx="76" cy="143" r="8" /><circle cx="124" cy="143" r="8" />
        <circle cx="76" cy="191" r="8" /><circle cx="124" cy="191" r="8" />
      </g>
      <Flower x={100} y={167} s={1.25} a={C.lime} b={C.ochre} />
    </>
  )
}

function Gramophone() {
  return (
    <>
      <path d="M30 262h140v18H30z" fill={C.wine} />
      <path d="M44 214h112v50H44z" fill={C.amber} /><path d="M44 214h26v50H44z" fill={C.ochre} />
      <path d="M38 206h124v12H38z" fill={C.lime} />
      <Flower x={112} y={241} s={0.95} a={C.madder} b={C.lime} />
      <ellipse cx="92" cy="203" rx="44" ry="9" fill={C.ink} /><ellipse cx="92" cy="201" rx="13" ry="3" fill={C.madder} />
      <path d="M150 208c22-18 16-48-10-52-22-4-30 12-40-6" fill="none" stroke={C.ochre} strokeWidth="10" strokeLinecap="round" />
      <path d="M108 162C92 146 62 150 26 158c-8-34 6-76 40-92 14 32 36 62 50 82Z" fill={C.green} />
      <path d="M108 162C92 146 62 150 26 158c-3-12-3-26 1-40 26 8 58 22 84 36Z" fill={C.sky} />
      <path d="M112 156C88 130 60 124 27 118M112 154C88 122 66 102 40 87" stroke={C.lime} strokeWidth="2.5" fill="none" />
      <ellipse cx="46" cy="112" rx="17" ry="50" transform="rotate(24 46 112)" fill={C.ink} />
      <ellipse cx="46" cy="112" rx="17" ry="50" transform="rotate(24 46 112)" fill="none" stroke={C.ochre} strokeWidth="5" />
      <Flower x={150} y={112} s={0.7} a={C.lime} /><Flower x={128} y={78} s={0.5} a={C.ochre} b={C.lime} /><Flower x={98} y={48} s={0.6} a={C.lime} />
    </>
  )
}

function Scales() {
  const pan = (x, y) => (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0-28 70M0 0l28 70" stroke={C.lime} strokeWidth="2.5" />
      <g fill={C.ochre} stroke={C.amber} strokeWidth="2">
        <ellipse cx="-10" cy="66" rx="10" ry="4" /><ellipse cx="9" cy="66" rx="10" ry="4" />
        <ellipse cx="0" cy="59" rx="10" ry="4" />{x < 100 && <ellipse cx="0" cy="52" rx="10" ry="4" />}
      </g>
      <path d="M-34 70h68c-4 20-18 28-34 28s-30-8-34-28" fill={C.madder} />
      <path d="M-34 70h20c0 14 6 24 14 28-16 0-30-8-34-28" fill="#cf4a4c" />
    </g>
  )
  return (
    <>
      <path d="M48 284c6-20 28-24 44-26h16c16 2 38 6 44 26z" fill={C.amber} /><path d="M48 284c6-20 28-24 44-26-10 8-18 14-20 26z" fill={C.ochre} />
      <path d="M94 88h12v174H94z" fill={C.ochre} /><path d="M101 88h5v174h-5z" fill={C.amber} />
      <path d="M40 124C66 112 78 96 100 96s36 6 62 14" fill="none" stroke={C.ochre} strokeWidth="9" strokeLinecap="round" />
      {pan(42, 124)}{pan(160, 110)}
      <Flower x={100} y={92} s={1.2} a={C.lime} /><path d="M100 48l8 22h-16z" fill={C.lime} />
    </>
  )
}

function Scroll() {
  const lines = [112, 128, 144, 160, 176, 192, 208, 224]
  return (
    <>
      <path d="M46 88h108v160H46z" fill={C.lime} /><path d="M140 88h14v160h-14z" fill={C.sand} />
      {[1, 4, 5].map((i) => <path key={i} d={`M58 ${lines[i] - 6}h${i === 5 ? 48 : 76}v12H58z`} fill={C.ochre} />)}
      {lines.map((y, i) => <path key={y} d={`M60 ${y}h${[70, 72, 58, 72, 72, 44, 68, 36][i]}`} stroke={C.ink} strokeWidth="3" strokeLinecap="round" />)}
      {[[74, 1], [244, 0]].map(([y]) => (
        <g key={y}>
          <path d={`M36 ${y}h128v22H36z`} fill={C.wine} /><path d={`M36 ${y}h128v8H36z`} fill="#cf4a4c" />
          <circle cx="34" cy={y + 11} r="8" fill={C.ochre} /><circle cx="166" cy={y + 11} r="8" fill={C.amber} />
        </g>
      ))}
      <path d="M172 118c14 26 0 70-44 100 0-40 14-78 44-100" fill={C.green} />
      <path d="M170 124c-14 34-26 60-48 104" stroke={C.sky} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Flower x={100} y={48} s={0.8} a={C.lime} />
    </>
  )
}

function Rider({ x, y, t }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-13 38c0-18 5-24 13-24s13 6 13 24z" fill={t === C.madder ? C.lime : C.sky} />
      <circle cy="4" r="10" fill={C.skin} /><path d="M1 9c4 3 8 1 10-1" stroke={C.ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="5" cy="2" r="1.6" fill={C.ink} />
      <path d="M-13 0C-15-14 10-19 13-3 4-7-4-5-13 0" fill={t} /><path d="M-11-2C-4-9 4-10 12-5" stroke={C.ochre} strokeWidth="2" fill="none" />
    </g>
  )
}

function Wheel({ x, y, r = 25 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={C.ochre} stroke={C.ink} strokeWidth="6" />
      <g stroke={C.madder} strokeWidth="3">{[0, 45, 90, 135].map((a) => <path key={a} d={`M${-r + 3} 0H${r - 3}`} transform={`rotate(${a})`} />)}</g>
      <circle r="5" fill={C.lime} />
    </g>
  )
}

function Car() {
  return (
    <>
      <path d="M0 270h200v30H0z" fill={C.amber} /><path d="M0 270h200v5H0z" fill={C.ochre} />
      <path d="M30 112c26-16 88-16 112 0l2 10H26z" fill={C.madder} /><path d="M34 118v84M138 118v84" stroke={C.ochre} strokeWidth="4" />
      <path d="M26 122h118" stroke={C.lime} strokeWidth="5" strokeDasharray="1 8" strokeLinecap="round" />
      <Rider x={56} y={158} t={C.madder} /><Rider x={87} y={158} t={C.green} /><Rider x={118} y={158} t={C.ochre} />
      <path d="M14 194h128l6 8h36c6 0 8 6 8 14v24H14z" fill={C.green} /><path d="M14 194h128l3 6H22v40h-8z" fill={C.sky} />
      <path d="M26 212h52v20H26zM86 212h50v20H86z" fill="none" stroke={C.lime} strokeWidth="2.5" />
      <path d="M156 208v26M165 208v26M174 208v26" stroke={C.lime} strokeWidth="2.5" />
      <circle cx="190" cy="212" r="8" fill={C.ochre} stroke={C.lime} strokeWidth="2" /><path d="M128 194l14-22" stroke={C.ink} strokeWidth="4" />
      <Wheel x={48} y={250} /><Wheel x={156} y={250} /><Flower x={88} y={72} s={0.9} a={C.ochre} b={C.madder} />
    </>
  )
}

function Pots() {
  const pot = (x, w, h, a, b) => (
    <g transform={`translate(${x} 278)`} key={x}>
      <path d={`M${-w * 0.35} ${-h}C${-w * 1.2} ${-h * 0.72} ${-w * 0.9} 0 0 0S${w * 1.2} ${-h * 0.72} ${w * 0.35} ${-h}Z`} fill={a} />
      <path d={`M${-w * 0.35} ${-h}C${-w * 1.2} ${-h * 0.72} ${-w * 0.9} 0 0 0C${-w * 0.7} ${-h * 0.2} ${-w * 0.6} ${-h * 0.7} ${-w * 0.1} ${-h}Z`} fill={b} />
      <path d={`M${-w * 0.8} ${-h * 0.5}Q0 ${-h * 0.36} ${w * 0.8} ${-h * 0.5}`} stroke={C.lime} strokeWidth="4" strokeDasharray="1 8" strokeLinecap="round" fill="none" />
      <path d={`M${-w * 0.5} ${-h - 7}h${w}v9h${-w}z`} fill={C.lime} />
    </g>
  )
  return (
    <>
      <path d="M0 274h200v26H0z" fill={C.wine} /><path d="M0 274h200v5H0z" fill={C.madder} />
      {pot(62, 42, 150, C.madder, '#cf4a4c')}{pot(140, 40, 130, C.amber, C.ochre)}
      {pot(100, 32, 88, C.indigo, '#4159b5')}{pot(34, 24, 54, C.amber, C.ochre)}{pot(168, 22, 48, C.madder, '#cf4a4c')}
      <g fill={C.ochre}><circle cx="62" cy="112" r="8" /><circle cx="50" cy="117" r="7" /><circle cx="74" cy="117" r="7" /></g>
      <Flower x={128} y={84} s={0.8} a={C.lime} /><Flower x={92} y={56} s={0.6} a={C.ochre} b={C.lime} />
    </>
  )
}

const ART = { shield: Shield, gramophone: Gramophone, scales: Scales, scroll: Scroll, car: Car, pots: Pots }
export const Art = ({ name }) => { const A = ART[name]; return <A /> }

export function Elephant({ flip }) {
  return (
    <svg className="elephant" viewBox="0 0 330 290" aria-hidden="true" style={flip && { transform: 'scaleX(-1)' }}>
      <g fill={C.deep}><path d="M92 170h38v96H92zM182 170h36v96h-36z" /></g>
      <path d="M36 150C28 92 78 66 138 68c40 0 66 6 84 24 20 30 14 78 4 104v72h-42v-62c-24 8-60 8-84 0v62H56v-70c-12-14-18-30-20-48" fill={C.indigo} />
      <path d="M36 150C28 92 78 66 138 68c-50 8-82 36-80 86 2 20 8 34 12 44v70H56v-70c-12-14-18-30-20-48" fill="#4159b5" />
      <path d="M38 132c-18 18-16 46-20 70" stroke={C.indigo} strokeWidth="7" fill="none" strokeLinecap="round" /><path d="M11 200h14l-4 20-10-4z" fill={C.deep} />
      <path d="M206 112c-4-40 24-62 52-58 30 4 42 30 40 58 0 34-4 56 2 84 4 16 18 14 18-2l10 4c2 28-34 36-46 10-8-20-4-40-14-56-26 8-58-4-62-40" fill={C.indigo} />
      <path d="M258 54c30 4 42 30 40 58 0 34-4 56 2 84-14-24-8-62-12-88-2-26-10-44-30-54" fill={C.deep} />
      <path d="M264 148c4 22 24 30 46 20-14-2-24-10-28-24z" fill={C.lime} />
      <path d="M212 78c-30-8-46 16-42 48 4 30 26 42 40 28 16-18 18-56 2-76" fill={C.deep} /><path d="M208 90c-20-4-28 14-26 36 2 20 14 28 22 20 12-14 14-40 4-56" fill={C.madder} />
      <circle cx="266" cy="104" r="5" fill={C.lime} /><circle cx="267" cy="104" r="2.6" fill={C.ink} />
      <path d="M228 66c14-16 40-18 58 0l-22 26z" fill={C.ochre} /><Flower x={258} y={68} s={0.7} />
      <path d="M80 72c30-10 62-10 90 0l10 100H70z" fill={C.madder} /><path d="M80 72c8-3 16-5 24-6l-8 106H70z" fill="#cf4a4c" />
      <path d="M71 160h108l2 14H69z" fill={C.ochre} /><path d="M72 178h108" stroke={C.ochre} strokeWidth="7" strokeDasharray="1 10" strokeLinecap="round" />
      <Flower x={125} y={118} s={1.6} a={C.lime} />
      <path d="M84 70c0-14 82-14 82 0l-6 6H90z" fill={C.amber} />
      <path d="M92 72V30M158 72V30" stroke={C.wine} strokeWidth="5" /><path d="M82 32C88 4 162 4 168 32z" fill={C.green} /><path d="M82 32C88 4 118 8 124 10c-14 4-22 12-24 22z" fill={C.sky} /><path d="M125 12V0" stroke={C.ochre} strokeWidth="5" strokeLinecap="round" />
      <path d="M56 246h42M184 246h42M92 252h38M184 252h34" stroke={C.ochre} strokeWidth="6" />
    </svg>
  )
}

// Repeating painted borders. Each tile is 48 wide and stretches to any width.
const TILES = {
  petals: (a, b) => (<><path d="M0 0h48v40H0z" fill={b} /><path d="M24 4c16 10 18 24 0 36C6 28 8 14 24 4M0 4c14 10 16 24 0 36M48 4c-14 10-16 24 0 36" fill={a} /><path d="M24 14c6 6 6 12 0 20-6-8-6-14 0-20" fill={b} /></>),
  diamonds: (a, b) => (<><path d="M0 0h48v40H0z" fill={b} /><path d="M24 4l18 16-18 16L6 20z" fill={a} /><circle cx="24" cy="20" r="5" fill={b} /><path d="M0 12l7 8-7 8M48 12l-7 8 7 8" fill={a} /></>),
  merlons: (a, b) => (<><path d="M3 40V20C3 8 16 10 24 0c8 10 21 8 21 20v20z" fill={a} /><path d="M16 40V24c0-6 5-6 8-11 3 5 8 5 8 11v16z" fill={b} /></>),
  garland: (a, b) => (<><path d="M0 4Q24 44 48 4" fill="none" stroke={a} strokeWidth="9" strokeDasharray="1 9" strokeLinecap="round" /><circle cy="5" r="6" fill={b} /><circle cx="48" cy="5" r="6" fill={b} /></>),
}
export function Border({ tile, a, b, className = '' }) {
  const id = `t-${tile}-${a}-${b}`.replace(/#/g, '')
  return (
    <svg className={`border ${className}`} height="40" width="100%" aria-hidden="true">
      <defs><pattern id={id} width="48" height="40" patternUnits="userSpaceOnUse">{TILES[tile](a, b)}</pattern></defs>
      <rect width="100%" height="40" fill={`url(#${id})`} />
    </svg>
  )
}

export function Chhatri({ className }) {
  return (
    <svg className={`chhatri ${className}`} viewBox="0 0 200 190" aria-hidden="true">
      <path d="M100 0v34" stroke={C.amber} strokeWidth="6" strokeLinecap="round" /><circle cx="100" cy="16" r="7" fill={C.ochre} />
      <path d="M32 92C30 48 74 34 100 26c26 8 70 22 68 66z" fill={C.madder} /><path d="M32 92C30 48 74 34 100 26 78 44 66 62 66 92z" fill="#cf4a4c" />
      <path d="M100 28v64M100 28c22 18 32 38 34 64" stroke={C.ochre} strokeWidth="3" fill="none" />
      <path d="M14 92h172l-12 16H26z" fill={C.lime} /><path d="M120 92h66l-12 16h-54z" fill={C.sand} />
      <path d="M34 108h132v82H34z" fill={C.deep} opacity=".45" />
      <path d="M34 190v-82h132v82h-14v-38c0-18-16-18-23-32-7 14-23 14-23 32v38H94v-38c0-18-16-18-23-32-7 14-23 14-23 32v38z" fill={C.ochre} />
      <path d="M152 108h14v82h-14zM100 152h6v38h-6z" fill={C.amber} />
    </svg>
  )
}

export function Engine() {
  return (
    <svg className="engine" viewBox="0 0 300 210" aria-hidden="true">
      <g fill={C.lime}><circle cx="226" cy="24" r="16" /><circle cx="198" cy="16" r="13" /><circle cx="172" cy="22" r="10" /></g>
      <path d="M212 44h40l-8 14v34h-24V58z" fill={C.ink} /><path d="M210 40h44v8h-44z" fill={C.ochre} />
      <path d="M12 52h100v14H12z" fill={C.ochre} /><path d="M22 66h80v104H22z" fill={C.madder} /><path d="M22 66h20v104H22z" fill="#cf4a4c" />
      <path d="M50 120V96c0-10 10-10 13-18 3 8 13 8 13 18v24z" fill={C.sky} />
      <path d="M102 92h160c14 0 20 14 20 34s-6 34-20 34H102z" fill={C.green} /><path d="M102 92h160c8 0 13 5 16 12H102z" fill={C.sky} />
      <path d="M140 92v68M188 92v68M236 92v68" stroke={C.ochre} strokeWidth="6" /><path d="M150 92c0-24 32-24 32 0z" fill={C.ochre} />
      <circle cx="284" cy="116" r="11" fill={C.lime} stroke={C.ochre} strokeWidth="5" />
      <path d="M14 162h260l22 34h-40l-10-18H14z" fill={C.wine} />
      <Wheel x={60} y={180} r={24} /><Wheel x={130} y={184} r={20} /><Wheel x={184} y={184} r={20} /><Wheel x={236} y={184} r={20} />
      <path d="M130 184h106" stroke={C.lime} strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}
export const Wheels = () => (
  <svg viewBox="0 0 240 50" aria-hidden="true"><path d="M0 12h240" stroke={C.ink} strokeWidth="6" /><Wheel x={50} y={25} r={19} /><Wheel x={190} y={25} r={19} /></svg>
)
