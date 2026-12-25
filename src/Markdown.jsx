import { useEffect, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'
import { links } from './data.js'

// Loaded only when a README is opened. react-markdown never inserts raw HTML.
export default function Markdown({ text, repo, pane }) {
  const root = useRef(null)
  const [heads, setHeads] = useState([])
  useEffect(() => { setHeads([...root.current.querySelectorAll('h2')].map((h) => h.textContent)) }, [text])
  const jump = (i) => {
    const h = root.current.querySelectorAll('h2')[i]
    pane.current.scrollTop += h.getBoundingClientRect().top - pane.current.getBoundingClientRect().top - 12
  }
  const base = `${links.github}/${repo}`
  const url = (u, key) => {
    if (/^(https?:|mailto:)/i.test(u)) return u
    if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return ''
    if (u.startsWith('#')) return `${base}${u}`
    return `${base}/${key === 'src' ? 'raw' : 'blob'}/HEAD/${u.replace(/^\.?\//, '')}`
  }
  return (
    <>
      {heads.length > 3 && (
        <label className="jump" htmlFor="jump">Jump to
          <select id="jump" value="" onChange={(e) => jump(Number(e.target.value))}><option value="" disabled>a section</option>{heads.map((h, i) => <option key={i} value={i}>{h}</option>)}</select>
        </label>
      )}
      <div className="md" ref={root}>
        <ReactMarkdown
          remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[[rehypeKatex, { strict: false, errorColor: 'inherit' }]]} urlTransform={url}
          components={{
            a: ({ node, ...p }) => <a {...p} target="_blank" rel="noreferrer" />,
            table: ({ node, ...p }) => <div className="wide"><table {...p} /></div>,
            pre: ({ node, children }) => (node.children[0]?.properties?.className?.includes('language-mermaid')
              ? <p className="diagram"><a href={`${base}#readme`} target="_blank" rel="noreferrer">See this diagram on GitHub</a></p>
              : <pre>{children}</pre>),
          }}
        >{text}</ReactMarkdown>
      </div>
    </>
  )
}
