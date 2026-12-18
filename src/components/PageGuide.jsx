import { GUIDES } from '../content/guides.js'
import { INFO_PAGES } from '../content/infoPages.js'
import { CONTACT_EMAIL } from '../routes.js'
import Link from './Link.jsx'

/* Render text, turning the contact email into a mailto link */
function Text({ children }) {
  const parts = String(children).split(CONTACT_EMAIL)
  return parts.flatMap((part, i) => i === 0 ? [part] : [
    <a key={i} href={`mailto:${CONTACT_EMAIL}`} className="text-link">{CONTACT_EMAIL}</a>, part,
  ])
}

function Sections({ sections }) {
  return sections.map((s, i) => (
    <section key={i} className="flex flex-col gap-2">
      {s.h && <h2 className="h-sub">{s.h}</h2>}
      {s.p?.map((p, j) => <p key={j}><Text>{p}</Text></p>)}
      {s.list && <ul>{s.list.map((li, j) => <li key={j}><Text>{li}</Text></li>)}</ul>}
    </section>
  ))
}

/** Explainer text under each tool (FAQs are rendered separately as an accordion) */
export function PageGuide({ id }) {
  const g = GUIDES[id]
  if (!g) return null
  return (
    <article className="card prose-card">
      <h2 className="h-section">{g.heading}</h2>
      {g.intro.map((p, i) => <p key={i}>{p}</p>)}
      <Sections sections={g.sections} />
      <p className="source">Source: {g.source}</p>
    </article>
  )
}

/** About / Contact / Privacy / Terms / Disclaimer */
export function InfoPage({ id }) {
  const page = INFO_PAGES[id]
  if (!page) return null
  return (
    <article className="card prose-card max-w-3xl w-full mx-auto">
      <h1 className="tool-title">{page.heading}</h1>
      {page.updated && <p className="source">Last updated: {page.updated}</p>}
      <Sections sections={page.sections} />
    </article>
  )
}

export function NotFound({ onNavigate }) {
  return (
    <div className="card p-10 text-center max-w-xl mx-auto flex flex-col gap-4 items-center">
      <h1 className="tool-title">Page not found</h1>
      <p style={{ color:'var(--muted)' }}>The page you opened does not exist or has moved.</p>
      <Link to="home" onNavigate={onNavigate} className="btn btn-primary">Go to home page</Link>
    </div>
  )
}
