import Link from './Link.jsx'
import { Logo, NOT_GOVT_LINE } from './Navbar.jsx'
import { TOOL_ROUTES, INFO_ROUTES } from '../routes.js'

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-[1.2fr_2fr_1fr]">
        <div>
          <Logo />
          <p className="text-sm mt-3 leading-relaxed" style={{ color:'var(--muted)' }}>
            Free tools and plain-language guides for IFSC and PIN codes, PAN, UPI and everyday government services in India.
          </p>
        </div>

        <nav aria-label="Tools">
          <h2 className="footer-h">Tools</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
            {TOOL_ROUTES.map(r => (
              <li key={r.id}><Link to={r.id} onNavigate={onNavigate} className="footer-link">{r.name}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Information">
          <h2 className="footer-h">Information</h2>
          <ul className="flex flex-col gap-1">
            {INFO_ROUTES.map(r => (
              <li key={r.id}><Link to={r.id} onNavigate={onNavigate} className="footer-link">{r.name}</Link></li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer-bottom">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col gap-2">
          <p className="font-semibold text-sm" style={{ color:'var(--text)' }}>{NOT_GOVT_LINE}</p>
          <p className="text-sm" style={{ color:'var(--muted)' }}>
            Names and trademarks of banks, apps and government bodies belong to their owners and are used only to identify them.
          </p>
          <p className="text-sm" style={{ color:'var(--muted)' }}>
            © {new Date().getFullYear()} JanSuvidhaStudio · A <a className="text-link" href="https://mantrikatech.com/">MantrikaTech Solutions</a> project
          </p>
        </div>
      </div>
    </footer>
  )
}
