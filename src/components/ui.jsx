import { useMemo, useState } from 'react'
import { Copy, Check, ExternalLink, ShieldAlert, ChevronDown, ArrowRight, Search, Sparkles } from 'lucide-react'
import { routeById } from '../routes.js'
import { TOOL_META, ToolIcon, toolColorVars } from '../toolMeta.jsx'
import Link from './Link.jsx'

/* ── Copy button ─────────────────────────────────────────── */
export function CopyButton({ text, label = 'Copy' }) {
  const [done, setDone] = useState(false)
  if (!text || text === 'N/A') return null
  const copy = async () => {
    try { await navigator.clipboard.writeText(text) } catch { /* old browsers: ignore */ }
    setDone(true); setTimeout(() => setDone(false), 1600)
  }
  return (
    <button type="button" className="copy-btn" onClick={copy} aria-label={`${label} ${text}`}>
      {done ? <><Check size={14} /> Copied</> : <><Copy size={14} /> {label}</>}
    </button>
  )
}

/* ── WhatsApp share ──────────────────────────────────────── */
const WaIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/>
  </svg>
)
export function WhatsAppShare({ text }) {
  const href = `https://wa.me/?text=${encodeURIComponent(`${text}\n\nvia ${window.location.origin}${window.location.pathname}`)}`
  return (
    <a className="wa-btn" href={href} target="_blank" rel="noopener noreferrer">
      <WaIcon /> Share on WhatsApp
    </a>
  )
}

/* ── Result card (success / error) with aria-live ─────────── */
export function ResultAlert({ type = 'error', children }) {
  return (
    <div className={`alert alert-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  )
}

/* ── How to use: 3 numbered steps ────────────────────────── */
export function HowToSteps({ steps }) {
  if (!steps?.length) return null
  return (
    <section className="card p-5 sm:p-6" aria-labelledby="howto-h">
      <h2 id="howto-h" className="h-section mb-4">How to use</h2>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={i}><span className="step-num">{i + 1}</span><span>{s}</span></li>
        ))}
      </ol>
    </section>
  )
}

/* ── Official link box ───────────────────────────────────── */
export function OfficialLinkBox({ official }) {
  if (!official) return null
  const domain = new URL(official.url).hostname.replace(/^www\./, '')
  return (
    <section className="official-box" aria-labelledby="official-h">
      <div className="flex-1 min-w-0">
        <p className="kicker">Official portal</p>
        <h2 id="official-h" className="text-lg font-bold mt-1" style={{ color: 'var(--text)' }}>{official.label}</h2>
        <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>{official.note}</p>
        <p className="domain mt-1">{domain}</p>
      </div>
      <a className="btn btn-outline" href={official.url} target="_blank" rel="noopener noreferrer">
        Open official site <ExternalLink size={16} />
      </a>
    </section>
  )
}

/* ── Safety tips (yellow) ────────────────────────────────── */
export function SafetyTips({ tips }) {
  if (!tips?.length) return null
  return (
    <section className="safety-box" aria-labelledby="safety-h">
      <h2 id="safety-h" className="flex items-center gap-2 font-bold text-base"><ShieldAlert size={20} /> Stay safe</h2>
      <ul>{tips.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </section>
  )
}

/* ── Tool card (home grid + related) ─────────────────────── */
export function ToolCard({ id, onNavigate }) {
  const r = routeById(id)
  return (
    <Link to={id} onNavigate={onNavigate} className="card tool-card" style={toolColorVars(id)}>
      <ToolIcon id={id} size={44} iconSize={22} />
      <span className="tool-card-name">{r.name}</span>
      <span className="tool-card-desc">{TOOL_META[id]?.tagline}</span>
      <span className="tool-card-open">Open <ArrowRight size={15} /></span>
    </Link>
  )
}

export function RelatedTools({ ids, onNavigate }) {
  if (!ids?.length) return null
  return (
    <section aria-labelledby="related-h">
      <h2 id="related-h" className="h-section mb-3">Related tools</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {ids.map(id => <ToolCard key={id} id={id} onNavigate={onNavigate} />)}
      </div>
    </section>
  )
}

/* ── FAQ accordion (native <details>: no JS, accessible) ─── */
export function FaqAccordion({ faqs, title = 'Frequently asked questions' }) {
  if (!faqs?.length) return null
  return (
    <section className="card p-5 sm:p-6" aria-labelledby="faq-h">
      <h2 id="faq-h" className="h-section mb-3">{title}</h2>
      <div className="faq">
        {faqs.map(({ q, a }, i) => (
          <details key={q} open={i === 0}>
            <summary><span>{q}</span><ChevronDown size={18} className="faq-chev" /></summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/* ── Filter chips ────────────────────────────────────────── */
export function FilterChips({ options, value, onChange, label = 'Filter' }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map(o => (
        <button key={o} type="button" className="chip" aria-pressed={value === o} onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  )
}

/* ── Directory of official sites ─────────────────────────── */
export const domainOf = (url) => url.startsWith('tel:') ? `Call ${url.slice(4)}` : new URL(url).hostname.replace(/^www\./, '')

export function DirectoryCard({ item }) {
  const isTel = item.url.startsWith('tel:')
  return (
    <div className="card dir-card">
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-[15px]" style={{ color: 'var(--text)' }}>{item.name}</h3>
        <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>{item.desc}</p>
        <p className="domain mt-2">{domainOf(item.url)}</p>
      </div>
      <a className="btn btn-outline btn-sm" href={item.url} {...(isTel ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
        {isTel ? 'Call now' : <>Visit official site <ExternalLink size={14} /></>}
      </a>
    </div>
  )
}

/**
 * items: [{ name, desc, url, cat }]. Shows "All" + each category as chips,
 * plus a text filter when the list is long.
 */
export function Directory({ items, title = 'Official websites', searchable = items.length > 12 }) {
  const cats = useMemo(() => ['All', ...Array.from(new Set(items.map(i => i.cat)))], [items])
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const shown = items.filter(i =>
    (cat === 'All' || i.cat === cat) &&
    (!q || `${i.name} ${i.desc}`.toLowerCase().includes(q.toLowerCase())))
  return (
    <section className="flex flex-col gap-4" aria-labelledby="dir-h">
      <h2 id="dir-h" className="h-section">{title}</h2>
      <FilterChips options={cats} value={cat} onChange={setCat} label="Filter by category" />
      {searchable && (
        <div className="field">
          <label htmlFor="dir-q" className="sr-only">Filter list</label>
          <div className="relative">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }} />
            <input id="dir-q" className="inp" style={{ paddingLeft: 44 }} placeholder="Type to filter…" value={q} onChange={e => setQ(e.target.value)} />
          </div>
        </div>
      )}
      <p className="text-sm" style={{ color: 'var(--muted)' }} aria-live="polite">{shown.length} official site{shown.length !== 1 ? 's' : ''}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {shown.map(i => <DirectoryCard key={i.name + i.url} item={i} />)}
      </div>
    </section>
  )
}

/* ── AI assistant highlight card ─────────────────────────── */
export const openAssistant = () => window.dispatchEvent(new Event('open-chat'))

export function AssistantPromo({ topic }) {
  return (
    <section className="assist-card" aria-labelledby="assist-h">
      <span className="assist-icon" aria-hidden="true"><Sparkles size={26} /></span>
      <div className="flex-1 min-w-0">
        <h2 id="assist-h" className="font-bold text-lg">Still confused? Ask our AI assistant</h2>
        <p className="text-sm mt-1" style={{ opacity: 0.92 }}>
          Ask anything about {topic || 'these services'} in English or Hindi. Free, instant answers.
        </p>
      </div>
      <button type="button" className="assist-btn" onClick={openAssistant}>
        <Sparkles size={18} /> Ask AI now
      </button>
    </section>
  )
}
