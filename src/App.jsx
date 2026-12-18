import { useState, useEffect } from 'react'
import Navbar                 from './components/Navbar.jsx'
import IFSCFinder             from './components/IFSCFinder.jsx'
import PincodeFinder          from './components/PincodeFinder.jsx'
import PANValidator           from './components/PANValidator.jsx'
import UPIChecker             from './components/UPIChecker.jsx'
import TrainPNR               from './components/TrainPNR.jsx'
import GovtJobs               from './components/GovtJobs.jsx'
import SarkariResult          from './components/SarkariResult.jsx'
import RationCard             from './components/RationCard.jsx'
import VoterID                from './components/VoterID.jsx'
import AadharServices         from './components/AadharServices.jsx'
import AdBanner               from './components/AdBanner.jsx'
import Footer                 from './components/Footer.jsx'
import ChatBot                from './components/ChatBot.jsx'
import ToolSearch             from './components/ToolSearch.jsx'
import { PageGuide, InfoPage, NotFound } from './components/PageGuide.jsx'
import { HowToSteps, OfficialLinkBox, SafetyTips, RelatedTools, FaqAccordion, ToolCard, AssistantPromo, openAssistant } from './components/ui.jsx'
import { Gift, UserX, EyeOff, BadgeCheck, Sparkles } from 'lucide-react'
import { TOOL_GROUPS } from './toolMeta.jsx'
import { GUIDES } from './content/guides.js'
import { TOOL_EXTRAS, HOME_FAQS } from './content/toolExtras.js'
import { SITE_URL, routeById, pathForId, idForPath } from './routes.js'

/* ── Home page ─────────────────────────────────────────────── */
function HomePage({ setActiveTab }) {
  return (
    <div className="flex flex-col gap-10">
      <section className="hero">
        <span className="hero-badge">✨ 10 free tools · No login · Works on any phone</span>
        <h1 className="hero-title">Free tools for everyday Indian paperwork</h1>
        <p className="hero-sub">
          Find IFSC and PIN codes, check PAN and UPI IDs, and reach the right official website for railways, jobs, results, Aadhaar, voter ID and ration cards.
        </p>
        <div className="max-w-xl mx-auto w-full">
          <ToolSearch big onNavigate={setActiveTab} placeholder="What do you need? e.g. IFSC, aadhar, pin code" />
        </div>
        <button type="button" className="hero-ai" onClick={openAssistant}>
          <Sparkles size={18} /> Or ask our AI assistant
        </button>
      </section>

      {TOOL_GROUPS.map(g => (
        <section key={g.id} aria-labelledby={`g-${g.id}`} className="flex flex-col gap-3">
          <h2 id={`g-${g.id}`} className="h-section group-title">{g.title}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {g.ids.map(id => <ToolCard key={id} id={id} onNavigate={setActiveTab} />)}
          </div>
        </section>
      ))}

      <section aria-labelledby="trust-h" className="trust-strip">
        <h2 id="trust-h" className="sr-only">Why trust us</h2>
        {[
          { Icon: Gift,       t: 'Free',              d: 'Every tool is free to use.' },
          { Icon: UserX,      t: 'No login',          d: 'No account or app needed.' },
          { Icon: EyeOff,     t: 'Nothing stored',    d: 'We don’t save your searches.' },
          { Icon: BadgeCheck, t: 'Official links only', d: 'Government services link to .gov.in / .nic.in sites.' },
        ].map(({ Icon, t, d }) => (
          <div key={t} className="trust-item">
            <Icon size={22} aria-hidden="true" />
            <div><p className="font-bold" style={{ color:'var(--text)' }}>{t}</p><p className="text-sm" style={{ color:'var(--muted)' }}>{d}</p></div>
          </div>
        ))}
      </section>

      <AdBanner size="in-article" />

      <FaqAccordion faqs={HOME_FAQS} />
    </div>
  )
}

/* ── Route map ─────────────────────────────────────────────── */
const PAGES = {
  home:    (p) => <HomePage      {...p} />,
  ifsc:    (p) => <IFSCFinder    {...p} />,
  pin:     (p) => <PincodeFinder {...p} />,
  pan:     (p) => <PANValidator  {...p} />,
  upi:     (p) => <UPIChecker    {...p} />,
  pnr:     (p) => <TrainPNR      {...p} />,
  jobs:    (p) => <GovtJobs      {...p} />,
  sarkari: (p) => <SarkariResult {...p} />,
  ration:  (p) => <RationCard    {...p} />,
  voter:   (p) => <VoterID       {...p} />,
  aadhar:  (p) => <AadharServices {...p} />,
}

/* ── Per-page <head> tags (titles/descriptions live in routes.js) ── */
function applyPageSEO(tabId) {
  const r   = routeById(tabId)
  const url = r.path ? SITE_URL + r.path : null
  document.title = r.title
  const set = (sel, val) => { const el = document.querySelector(sel); if (el) el.setAttribute('content', val) }
  set('meta[name="description"]',          r.desc)
  set('meta[property="og:title"]',         r.title)
  set('meta[property="og:description"]',   r.desc)
  set('meta[name="twitter:title"]',        r.title)
  set('meta[name="twitter:description"]',  r.desc)
  set('meta[name="robots"]', url ? 'index, follow, max-image-preview:large, max-snippet:-1' : 'noindex, follow')
  if (url) {
    set('meta[property="og:url"]', url)
    const canon = document.querySelector('link[rel="canonical"]')
    if (canon) canon.setAttribute('href', url)
  }
}

/* Old links used /#ifsc style hashes — map them to the new page */
function initialTab() {
  const hash = window.location.hash.replace('#', '')
  if (window.location.pathname === '/' && hash && routeById(hash).path) {
    window.history.replaceState(null, '', pathForId(hash))
    return hash
  }
  return idForPath(window.location.pathname)
}

/* Saved choice first, otherwise follow the phone/computer setting */
function initialDark() {
  const saved = localStorage.getItem('js-theme')
  if (saved) return saved === 'dark'
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

/* ── App ───────────────────────────────────────────────────── */
export default function App() {
  const [isDark, setIsDark]       = useState(initialDark)
  const [activeTab, setActiveTab] = useState(initialTab)

  const toggleTheme = () => setIsDark(d => {
    const next = !d
    localStorage.setItem('js-theme', next ? 'dark' : 'light')
    return next
  })

  useEffect(() => { document.documentElement.classList.toggle('dark', isDark) }, [isDark])

  useEffect(() => {
    const onPop = () => setActiveTab(idForPath(window.location.pathname))
    window.addEventListener('popstate', onPop)
    /* follow system theme changes until the user picks one */
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
    const onScheme = (e) => { if (!localStorage.getItem('js-theme')) setIsDark(e.matches) }
    mq?.addEventListener?.('change', onScheme)
    return () => { window.removeEventListener('popstate', onPop); mq?.removeEventListener?.('change', onScheme) }
  }, [])

  useEffect(() => { applyPageSEO(activeTab) }, [activeTab])

  const navigate = (tab) => {
    const path = pathForId(tab)
    if (window.location.pathname !== path) window.history.pushState(null, '', path)
    setActiveTab(tab)
    window.scrollTo(0, 0)
  }

  const route  = routeById(activeTab)
  const extras = TOOL_EXTRAS[activeTab]
  const props  = { isDark, setActiveTab: navigate }
  let page
  if (PAGES[activeTab])           page = PAGES[activeTab](props)
  else if (route.kind === 'info') page = <InfoPage id={activeTab} />
  else                            page = <NotFound onNavigate={navigate} />

  return (
    <div className="app-shell">
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar isDark={isDark} toggleTheme={toggleTheme} activeTab={activeTab} setActiveTab={navigate} />

      <main id="main" key={activeTab} className="page-anim max-w-6xl w-full mx-auto px-4 pt-5 pb-12 flex flex-col gap-6">
        {page}
        {route.kind === 'tool' && extras && (
          <>
            <HowToSteps steps={extras.howTo} />
            <AssistantPromo topic={route.name} />
            <PageGuide id={activeTab} />
            <OfficialLinkBox official={extras.official} />
            <SafetyTips tips={extras.safety} />
            <AdBanner size="in-article" />
            <RelatedTools ids={extras.related} onNavigate={navigate} />
            <FaqAccordion faqs={GUIDES[activeTab]?.faqs} />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />
      <ChatBot isDark={isDark} />
    </div>
  )
}
