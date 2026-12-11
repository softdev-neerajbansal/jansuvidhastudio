import { useState, useEffect } from 'react'
import Navbar, { ALL_TABS }  from './components/Navbar.jsx'
import IFSCFinder            from './components/IFSCFinder.jsx'
import PincodeFinder         from './components/PincodeFinder.jsx'
import PANValidator          from './components/PANValidator.jsx'
import UPIChecker            from './components/UPIChecker.jsx'
import TrainPNR              from './components/TrainPNR.jsx'
import GovtJobs              from './components/GovtJobs.jsx'
import SarkariResult         from './components/SarkariResult.jsx'
import RationCard            from './components/RationCard.jsx'
import VoterID               from './components/VoterID.jsx'
import AadharServices        from './components/AadharServices.jsx'
import AdBanner              from './components/AdBanner.jsx'
import Footer                from './components/Footer.jsx'
import ChatBot                from './components/ChatBot.jsx'
import Link                   from './components/Link.jsx'
import { PageGuide, InfoPage, NotFound } from './components/PageGuide.jsx'
import { SITE_URL, TOOL_ROUTES, routeById, pathForId, idForPath } from './routes.js'
import { ChevronRight } from 'lucide-react'

/* ── Home page ─────────────────────────────────────────────── */
function HomePage({ isDark, setActiveTab }) {
  const tools = ALL_TABS.filter(t => t.id !== 'home')
  const COLORS = {
    ifsc:'#f97316', pin:'#16a34a', pan:'#6366f1', upi:'#10b981',
    pnr:'#3b82f6', jobs:'#8b5cf6', sarkari:'#ef4444',
    ration:'#f59e0b', voter:'#6366f1', aadhar:'#10b981',
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Hero */}
      <section className="text-center py-10 relative overflow-hidden"
        style={{ background: isDark
          ? 'radial-gradient(ellipse at 50% 0%,rgba(249,115,22,0.08) 0%,transparent 65%)'
          : 'radial-gradient(ellipse at 50% 0%,rgba(249,115,22,0.05) 0%,transparent 65%)' }}>
        <div className="flex h-1 w-28 mx-auto rounded-full overflow-hidden mb-8">
          <div className="flex-1 bg-orange-500" />
          <div className="flex-1" style={{ background: isDark?'#e2e8f0':'#94a3b8' }} />
          <div className="flex-1 bg-green-600" />
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-5"
          style={{ background:'rgba(249,115,22,0.1)', border:'1px solid rgba(249,115,22,0.2)', color:'#f97316' }}>
          🇮🇳 Free Tools & Official Links — 10 Services
        </div>
        <h1 className={`text-4xl lg:text-5xl font-black mb-4 leading-tight ${isDark?'text-white':'text-slate-900'}`}>
          All Indian Services<br /><span className="grad-text">One Place, Free!</span>
        </h1>
        <p className={`text-lg max-w-2xl mx-auto ${isDark?'text-slate-400':'text-slate-500'}`}>
          IFSC codes, PIN codes, PAN validation, UPI checker, Train PNR, Govt Jobs, Voter ID, Aadhaar and more.
        </p>
      </section>

      <AdBanner size="leaderboard" />

      {/* Tools grid */}
      <section>
        <h2 className={`text-xl font-black mb-5 ${isDark?'text-white':'text-slate-900'}`}>🛠 All Services</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {tools.map(tab => {
            const color = COLORS[tab.id] || '#f97316'
            return (
              <Link key={tab.id} to={tab.id} onNavigate={setActiveTab}
                className="card p-5 flex flex-col items-center gap-3 text-center hover:scale-[1.04] transition-all group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                  style={{ background:`${color}15`, border:`1.5px solid ${color}30` }}>
                  {tab.icon}
                </div>
                <div>
                  <div className={`font-bold text-sm leading-tight ${isDark?'text-white':'text-slate-900'}`}>{tab.label}</div>
                </div>
                <ChevronRight size={14} style={{ color }} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            )
          })}
        </div>
      </section>

      <AdBanner size="in-article" />

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { val:'10+', lbl:'Free Services',     icon:'⚡', c:'#f97316' },
          { val:'1L+', lbl:'IFSC Codes',        icon:'🏦', c:'#16a34a' },
          { val:'1.5L+',lbl:'Post Offices',     icon:'📮', c:'#3b82f6' },
          { val:'100%',lbl:'Free Forever',      icon:'✅', c:'#8b5cf6' },
        ].map(({ val, lbl, icon, c }) => (
          <div key={lbl} className="card p-5 text-center">
            <div className="text-3xl mb-2">{icon}</div>
            <div className="font-black text-2xl" style={{ color:c }}>{val}</div>
            <div className={`text-xs mt-1 ${isDark?'text-slate-400':'text-slate-500'}`}>{lbl}</div>
          </div>
        ))}
      </section>

      {/* What each tool does — real text + crawlable links */}
      <section className="card p-6 flex flex-col gap-4">
        <h2 className={`text-xl font-black ${isDark?'text-white':'text-slate-900'}`}>What you can do here</h2>
        <p className={`text-sm leading-relaxed ${isDark?'text-slate-300':'text-slate-600'}`}>
          JanSuvidhaStudio is a free, independent website, not a government portal. Some tools work right here,
          like the IFSC, PIN code, PAN and UPI checks. For services only a government body can provide, we explain
          the process in plain language and link you to the official website.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {TOOL_ROUTES.map(r => (
            <div key={r.id}>
              <Link to={r.id} onNavigate={setActiveTab} className="font-bold text-sm text-orange-500 hover:underline">{r.name}</Link>
              <p className={`text-sm mt-1 ${isDark?'text-slate-400':'text-slate-500'}`}>{r.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

/* ── Route map ─────────────────────────────────────────────── */
const PAGES = {
  home:    (p) => <HomePage     {...p} />,
  ifsc:    (p) => <IFSCFinder   {...p} />,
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

/* ── App ───────────────────────────────────────────────────── */
export default function App() {
  const [isDark, setIsDark]       = useState(() => localStorage.getItem('js-theme') === 'dark')
  const [activeTab, setActiveTab] = useState(initialTab)

  const toggleTheme = () => setIsDark(d => {
    const next = !d
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('js-theme', next ? 'dark' : 'light')
    return next
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    const onPop = () => setActiveTab(idForPath(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => { applyPageSEO(activeTab) }, [activeTab])

  const navigate = (tab) => {
    const path = pathForId(tab)
    if (window.location.pathname !== path) window.history.pushState(null, '', path)
    setActiveTab(tab)
    window.scrollTo(0, 0)
  }

  const route = routeById(activeTab)
  const props = { isDark, setActiveTab: navigate }
  let page
  if (PAGES[activeTab])        page = PAGES[activeTab](props)
  else if (route.kind === 'info') page = <InfoPage id={activeTab} isDark={isDark} />
  else                         page = <NotFound isDark={isDark} onNavigate={navigate} />

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen" style={{ background: isDark ? '#07090f' : '#f8fafc' }}>
        <Navbar isDark={isDark} toggleTheme={toggleTheme} activeTab={activeTab} setActiveTab={navigate} />

        {/* Offset for 2-row sticky header */}
        <main className="max-w-6xl mx-auto px-4 pb-12 flex flex-col gap-6" style={{ paddingTop: '110px' }}>
          {page}
          {route.kind === 'tool' && <PageGuide id={activeTab} isDark={isDark} />}
        </main>

        <Footer isDark={isDark} onNavigate={navigate} />
        <ChatBot isDark={isDark} />
      </div>
    </div>
  )
}
