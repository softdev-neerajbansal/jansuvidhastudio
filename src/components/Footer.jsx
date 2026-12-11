import AdBanner from './AdBanner.jsx'
import Link from './Link.jsx'
import { TOOL_ROUTES, INFO_ROUTES } from '../routes.js'

export default function Footer({ isDark, onNavigate }) {
  const linkCls = `text-xs hover:text-orange-500 transition-colors ${isDark ? 'text-slate-400' : 'text-slate-500'}`
  const headCls = `text-xs font-black uppercase tracking-widest mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`
  const half = Math.ceil(TOOL_ROUTES.length / 2)

  const Column = ({ title, routes }) => (
    <nav aria-label={title}>
      <h2 className={headCls}>{title}</h2>
      <ul className="flex flex-col gap-2">
        {routes.map(r => (
          <li key={r.id}><Link to={r.id} onNavigate={onNavigate} className={linkCls}>{r.name}</Link></li>
        ))}
      </ul>
    </nav>
  )

  return (
    <footer style={{ background: isDark ? '#07090f' : '#fff', borderTop: isDark ? '1px solid rgba(249,115,22,0.1)' : '1px solid #e5e7eb' }}>
      {/* Bottom leaderboard ad */}
      <div className="max-w-6xl mx-auto px-4 pt-8">
        <AdBanner size="leaderboard" />
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-black text-sm"
                style={{ background: 'linear-gradient(135deg,#f97316,#16a34a)' }}>JS</div>
              <span className="font-black"><span className="grad-text">JanSuvidha</span><span className={isDark?'text-white':'text-slate-900'}>Studio</span></span>
            </div>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Free tools and plain-language guides for IFSC and PIN codes, PAN, UPI and everyday government services in India.
            </p>
            <div className="flex h-1.5 rounded-full overflow-hidden mt-4 w-24">
              <div className="flex-1 bg-orange-500" />
              <div className="flex-1" style={{ background: isDark ? '#e5e7eb' : '#d1d5db' }} />
              <div className="flex-1 bg-green-600" />
            </div>
          </div>

          <Column title="Tools"       routes={TOOL_ROUTES.slice(0, half)} />
          <Column title="More Tools"  routes={TOOL_ROUTES.slice(half)} />
          <Column title="Information" routes={INFO_ROUTES} />
        </div>

        <div className="flex flex-col gap-3 pt-6"
          style={{ borderTop: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid #f1f5f9' }}>
          <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            ⚠️ JanSuvidhaStudio is an independent website and is not affiliated with any government body, bank or payment app.
            Information is for general guidance only. Always confirm with the official source.
            Names and trademarks belong to their respective owners.
          </p>
          <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            © {new Date().getFullYear()} JanSuvidhaStudio · A <a href="https://mantrikatech.com/" className="hover:text-orange-500">MantrikaTech Solutions</a> project
          </p>
        </div>
      </div>
    </footer>
  )
}
