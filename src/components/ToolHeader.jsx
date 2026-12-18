import { ChevronRight } from 'lucide-react'
import { routeById } from '../routes.js'
import { TOOL_META, ToolIcon, toolColorVars } from '../toolMeta.jsx'
import Link from './Link.jsx'

/** Same header on every tool page: breadcrumb, icon, H1 and one-line purpose */
export default function ToolHeader({ id, title, subtitle, onNavigate }) {
  const route = routeById(id)
  return (
    <header className="tool-header" style={toolColorVars(id)}>
      <nav aria-label="Breadcrumb">
        <ol className="crumbs">
          <li>{onNavigate ? <Link to="home" onNavigate={onNavigate}>Home</Link> : <a href="/">Home</a>}</li>
          <li aria-hidden="true"><ChevronRight size={14} /></li>
          <li aria-current="page">{route.name}</li>
        </ol>
      </nav>
      <div className="flex items-start gap-3.5">
        <ToolIcon id={id} size={56} iconSize={28} />
        <div className="min-w-0">
          <h1 className="tool-title">{title || route.name}</h1>
          <p className="tool-sub">{subtitle || TOOL_META[id]?.tagline}</p>
        </div>
      </div>
    </header>
  )
}
