import { useEffect, useRef, useState } from 'react'
import { Sun, Moon, Menu, Search, ChevronDown, Home, LayoutGrid, X, Info } from 'lucide-react'
import Link from './Link.jsx'
import { SearchSheet } from './ToolSearch.jsx'
import { TOOL_META, TOOL_GROUPS, MAIN_NAV, ToolIcon } from '../toolMeta.jsx'
import { routeById, TOOL_ROUTES, INFO_ROUTES } from '../routes.js'

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="logo-mark" aria-hidden="true">JS</span>
      <span className="logo-text">JanSuvidha<span>Studio</span></span>
    </span>
  )
}

export const NOT_GOVT_LINE = 'Independent free tool — not a government website. Always confirm on the official portal.'

/* Bottom sheet listing every tool by group (hamburger + bottom bar) */
function ToolsSheet({ open, onClose, activeTab, onNavigate }) {
  useEffect(() => {
    if (!open) return
    const onEsc = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onEsc)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onEsc); document.body.style.overflow = '' }
  }, [open, onClose])
  if (!open) return null
  const go = (id) => { onClose(); onNavigate(id) }
  return (
    <div className="sheet-backdrop" onMouseDown={onClose}>
      <nav className="sheet" aria-label="All tools" onMouseDown={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold text-lg" style={{ color:'var(--text)' }}>All tools</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close menu"><X size={20} /></button>
        </div>
        {TOOL_GROUPS.map(g => (
          <div key={g.id} className="mt-3">
            <p className="kicker mb-2">{g.title}</p>
            <div className="grid grid-cols-2 gap-2">
              {g.ids.map(id => (
                <Link key={id} to={id} onNavigate={go} className="sheet-link" aria-current={activeTab === id ? 'page' : undefined}>
                  <ToolIcon id={id} size={34} iconSize={17} /> <span>{routeById(id).name}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
        <div className="mt-4 pt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm" style={{ borderTop:'1px solid var(--border)' }}>
          {INFO_ROUTES.map(r => <Link key={r.id} to={r.id} onNavigate={go} className="text-link">{r.name}</Link>)}
        </div>
      </nav>
    </div>
  )
}

export default function Navbar({ isDark, toggleTheme, activeTab, setActiveTab }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [toolsOpen, setToolsOpen]   = useState(false)
  const [moreOpen, setMoreOpen]     = useState(false)
  const moreRef = useRef(null)

  useEffect(() => {
    if (!moreOpen) return
    const close = (e) => { if (!moreRef.current?.contains(e.target)) setMoreOpen(false) }
    const esc = (e) => e.key === 'Escape' && setMoreOpen(false)
    document.addEventListener('mousedown', close); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc) }
  }, [moreOpen])

  /* "/" opens search on desktop */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement?.tagName)) { e.preventDefault(); setSearchOpen(true) }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const moreIds = TOOL_ROUTES.map(r => r.id).filter(id => !MAIN_NAV.includes(id))
  const moreActive = moreIds.includes(activeTab)

  return (
    <>
      <header className="site-header">
        <div className="max-w-6xl mx-auto px-4 h-14 md:h-16 flex items-center gap-3">
          <Link to="home" onNavigate={setActiveTab} aria-label="JanSuvidhaStudio home" className="flex-shrink-0 tap"><Logo /></Link>

          {/* Desktop nav: 5 main tools + More */}
          <nav aria-label="Main" className="hidden lg:flex items-center gap-1 mx-auto">
            {MAIN_NAV.map(id => (
              <Link key={id} to={id} onNavigate={setActiveTab} className="nav-link" aria-current={activeTab === id ? 'page' : undefined}>
                {TOOL_META[id].short === 'Jobs' ? 'Govt Jobs' : routeById(id).name.replace(' Finder', '').replace(' Status', '').replace(' Services', '')}
              </Link>
            ))}
            <div className="relative" ref={moreRef}>
              <button className="nav-link" aria-expanded={moreOpen} aria-haspopup="true" aria-current={moreActive ? 'page' : undefined}
                onClick={() => setMoreOpen(o => !o)}>
                More tools <ChevronDown size={16} />
              </button>
              {moreOpen && (
                <div className="dropdown" role="menu">
                  {moreIds.map(id => (
                    <Link key={id} to={id} onNavigate={(t) => { setMoreOpen(false); setActiveTab(t) }} role="menuitem" className="dropdown-item">
                      <ToolIcon id={id} size={32} iconSize={16} />
                      <span><span className="block font-semibold text-sm">{routeById(id).name}</span>
                        <span className="block text-xs" style={{ color:'var(--muted)' }}>{TOOL_META[id].tagline}</span></span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-1.5 ml-auto lg:ml-0">
            <button className="icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search tools"><Search size={20} /></button>
            <button className="icon-btn hidden md:inline-flex" onClick={toggleTheme} aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="icon-btn lg:hidden" onClick={() => setToolsOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
          </div>
        </div>
      </header>

      {/* Clear "not a government website" line */}
      <p className="notice-bar"><Info size={14} aria-hidden="true" /> {NOT_GOVT_LINE}</p>

      {/* Mobile bottom bar */}
      <nav className="bottom-bar md:hidden" aria-label="Quick actions">
        <Link to="home" onNavigate={setActiveTab} aria-current={activeTab === 'home' ? 'page' : undefined}><Home size={22} /><span>Home</span></Link>
        <button onClick={() => setSearchOpen(true)}><Search size={22} /><span>Search</span></button>
        <button onClick={() => setToolsOpen(true)}><LayoutGrid size={22} /><span>Tools</span></button>
        <button onClick={toggleTheme} aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
          {isDark ? <Sun size={22} /> : <Moon size={22} />}<span>{isDark ? 'Light' : 'Dark'}</span>
        </button>
      </nav>

      <SearchSheet open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={setActiveTab} />
      <ToolsSheet open={toolsOpen} onClose={() => setToolsOpen(false)} activeTab={activeTab} onNavigate={setActiveTab} />
    </>
  )
}
