import { GUIDES } from '../content/guides.js'
import { INFO_PAGES } from '../content/infoPages.js'
import { CONTACT_EMAIL } from '../routes.js'
import Link from './Link.jsx'

/* Render text, turning the contact email into a mailto link */
function Text({ children }) {
  const parts = String(children).split(CONTACT_EMAIL)
  return parts.flatMap((part, i) => i === 0 ? [part] : [
    <a key={i} href={`mailto:${CONTACT_EMAIL}`} className="text-orange-500 font-semibold hover:underline">{CONTACT_EMAIL}</a>, part,
  ])
}

function Sections({ sections, isDark }) {
  const h  = `font-bold text-lg mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`
  const tx = `text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`
  return sections.map((s, i) => (
    <section key={i} className="flex flex-col gap-2">
      {s.h && <h2 className={h}>{s.h}</h2>}
      {s.p?.map((p, j) => <p key={j} className={tx}><Text>{p}</Text></p>)}
      {s.list && (
        <ul className={`list-disc pl-5 flex flex-col gap-1.5 ${tx}`}>
          {s.list.map((li, j) => <li key={j}><Text>{li}</Text></li>)}
        </ul>
      )}
    </section>
  ))
}

/** Explanatory guide + FAQs shown under each tool */
export function PageGuide({ id, isDark }) {
  const g = GUIDES[id]
  if (!g) return null
  const tx = `text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`
  return (
    <article className="card p-6 flex flex-col gap-5">
      <h2 className={`text-2xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{g.heading}</h2>
      {g.intro.map((p, i) => <p key={i} className={tx}>{p}</p>)}
      <Sections sections={g.sections} isDark={isDark} />
      {g.faqs?.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>Frequently asked questions</h2>
          {g.faqs.map(({ q, a }) => (
            <div key={q} className="p-4 rounded-xl" style={{ background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc', border: isDark ? '1px solid rgba(255,255,255,0.07)' : '1px solid #e5e7eb' }}>
              <h3 className={`font-semibold text-sm mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>{q}</h3>
              <p className={tx}>{a}</p>
            </div>
          ))}
        </section>
      )}
      <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Source: {g.source}</p>
    </article>
  )
}

/** About / Contact / Privacy / Terms / Disclaimer */
export function InfoPage({ id, isDark }) {
  const page = INFO_PAGES[id]
  if (!page) return null
  return (
    <article className="card p-6 md:p-8 flex flex-col gap-5 max-w-3xl mx-auto">
      <h1 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>{page.heading}</h1>
      {page.updated && <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Last updated: {page.updated}</p>}
      <Sections sections={page.sections} isDark={isDark} />
    </article>
  )
}

export function NotFound({ isDark, onNavigate }) {
  return (
    <div className="card p-10 text-center max-w-xl mx-auto flex flex-col gap-4 items-center">
      <div className="text-5xl">🧭</div>
      <h1 className={`text-3xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>Page not found</h1>
      <p className={isDark ? 'text-slate-400' : 'text-slate-500'}>The page you opened does not exist or has moved.</p>
      <Link to="home" onNavigate={onNavigate} className="btn-saffron px-6">Go to home page</Link>
    </div>
  )
}
