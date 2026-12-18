import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, ArrowRight, X } from 'lucide-react'
import { TOOL_ROUTES, routeById } from '../routes.js'
import { TOOL_META, ToolIcon, searchTools } from '../toolMeta.jsx'

/**
 * Search box that jumps straight to a tool. Understands Hindi words
 * (naukri, dak, rashan) and small typos (adhar, ifcs, pincod).
 * inline=true → results always listed below (used in the search sheet).
 */
export default function ToolSearch({ onNavigate, big = false, inline = false, autoFocus = false, placeholder = 'Search tools… e.g. IFSC, PIN, PNR' }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(inline)
  const [hi, setHi] = useState(0)
  const boxRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => { if (autoFocus) inputRef.current?.focus() }, [autoFocus])

  const matches = useMemo(() => searchTools(q, TOOL_ROUTES).map(routeById), [q])

  const go = (id) => { setQ(''); if (!inline) setOpen(false); inputRef.current?.blur(); onNavigate(id) }

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setHi(h => Math.min(h + 1, matches.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHi(h => Math.max(h - 1, 0)) }
    else if (e.key === 'Enter' && matches[hi]) { e.preventDefault(); go(matches[hi].id) }
    else if (e.key === 'Escape' && !inline) setOpen(false)
  }

  return (
    <div ref={boxRef} className={`tool-search ${big ? 'tool-search-big' : ''} ${inline ? 'tool-search-inline' : ''}`}
      onBlur={(e) => { if (!inline && !boxRef.current.contains(e.relatedTarget)) setOpen(false) }}>
      <label htmlFor={big ? 'search-big' : 'search-tools'} className="sr-only">Search tools</label>
      <Search size={big ? 22 : 18} className="tool-search-icon" aria-hidden="true" />
      <input
        ref={inputRef} id={big ? 'search-big' : 'search-tools'}
        type="search" value={q} placeholder={placeholder} enterKeyHint="go"
        role="combobox" aria-expanded={open} aria-controls={`${big ? 'big' : 'sm'}-search-list`} aria-autocomplete="list" autoComplete="off"
        onFocus={() => setOpen(true)}
        onChange={(e) => { setQ(e.target.value); setHi(0); setOpen(true) }}
        onKeyDown={onKey}
      />
      {open && (
        <ul id={`${big ? 'big' : 'sm'}-search-list`} role="listbox" className="tool-search-list">
          {matches.length === 0 && <li className="tool-search-empty">No tool found. Try “bank”, “post”, “train” or “job”.</li>}
          {matches.map((r, i) => (
            <li key={r.id} role="option" aria-selected={i === hi}>
              <button type="button" className={i === hi ? 'active' : ''}
                onMouseEnter={() => setHi(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => go(r.id)}>
                <ToolIcon id={r.id} size={36} iconSize={18} />
                <span className="flex-1 min-w-0 text-left">
                  <span className="block font-semibold text-[15px]">{r.name}</span>
                  <span className="block text-sm truncate tool-search-sub">{TOOL_META[r.id]?.tagline}</span>
                </span>
                <ArrowRight size={16} className="tool-search-sub" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/** Full-screen search sheet (header search icon + mobile bottom bar) */
export function SearchSheet({ open, onClose, onNavigate }) {
  useEffect(() => {
    if (!open) return
    const onEsc = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onEsc)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onEsc); document.body.style.overflow = '' }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className="sheet-backdrop" onMouseDown={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label="Search tools" onMouseDown={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-lg" style={{ color: 'var(--text)' }}>Find a tool</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close search"><X size={20} /></button>
        </div>
        <ToolSearch inline autoFocus onNavigate={(id) => { onClose(); onNavigate(id) }} placeholder="Type IFSC, aadhar, pin, pnr…" />
      </div>
    </div>
  )
}
