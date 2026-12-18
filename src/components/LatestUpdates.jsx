import { useEffect, useMemo, useState } from 'react'
import { Bell, BellRing, Check, ExternalLink, RefreshCw, Share2, Smartphone } from 'lucide-react'
import { pushSupported, needsIOSInstall, permissionState, savedCats, subscribe, isSubscribed, unsubscribe, loadPush } from '../lib/push.js'

const CATS = {
  upsc: 'UPSC', ssc: 'SSC', railway: 'Railway', bank: 'Bank & Insurance', defence: 'Defence & Police',
  teaching: 'Teaching', state: 'State Jobs', other: 'Other Central',
}
const RESULT_RE = /result|admit|answer key|marks|merit|cut.?off|call letter|score|परिणाम|प्रवेश पत्र/i
const DAY = 86400

function ago(at) {
  const s = Math.max(0, Date.now() / 1000 - at)
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))} min ago`
  if (s < DAY) return `${Math.round(s / 3600)} hours ago`
  if (s < DAY * 30) return `${Math.round(s / DAY)} days ago`
  return new Date(at * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

/* ── Notification opt-in card ──────────────────────────── */
export function NotifyCard() {
  const [state, setState] = useState('idle')        // idle | on | denied | ios | unsupported | busy | error
  const [cats, setCats] = useState(savedCats())
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    if (needsIOSInstall()) return setState('ios')
    if (!pushSupported()) return setState('unsupported')
    if (permissionState() === 'denied') return setState('denied')
    loadPush().catch(() => {})                       // warm up in the background
    isSubscribed().then(on => on && setState('on'))
  }, [])

  const toggle = (c) => setCats(cs => cs.includes(c) ? cs.filter(x => x !== c) : [...cs, c])
  const turnOn = async () => {
    setState('busy')
    try {
      const ok = await subscribe(cats, Object.keys(CATS))
      setState(ok ? 'on' : (permissionState() === 'denied' ? 'denied' : 'idle'))
      setEditing(false)
    } catch { setState('error') }
  }
  const turnOff = async () => { setState('busy'); try { await unsubscribe() } catch {} setState('idle') }

  const picker = (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold">Which updates? <span className="font-normal opacity-80">(none selected = all)</span></p>
      <div className="flex flex-wrap gap-2">
        {Object.entries(CATS).map(([k, v]) => (
          <button key={k} type="button" className="notify-chip" aria-pressed={cats.includes(k)} onClick={() => toggle(k)}>
            {cats.includes(k) && <Check size={14} />} {v}
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <section className="notify-card" aria-labelledby="notify-h">
      <div className="flex items-start gap-3">
        <span className="notify-bell">{state === 'on' ? <BellRing size={26} /> : <Bell size={26} />}</span>
        <div className="flex-1 min-w-0">
          <h2 id="notify-h" className="text-lg font-extrabold">
            {state === 'on' ? 'Job alerts are ON ✓' : 'Get free job alerts on your phone'}
          </h2>
          <p className="text-sm opacity-90 mt-0.5">
            {state === 'on'
              ? 'You will get a notification when a new recruitment, admit card or result notice appears on an official site.'
              : 'New recruitment, admit card and result notices from official sites. No login, no app needed. Turn off anytime.'}
          </p>
        </div>
      </div>

      {state === 'ios' && (
        <div className="notify-help">
          <p className="font-bold flex items-center gap-2"><Smartphone size={16} /> iPhone par alerts ke liye:</p>
          <ol className="list-decimal pl-5 mt-1 space-y-0.5">
            <li>Safari mein neeche <b>Share</b> <Share2 size={13} className="inline" /> button dabaiye</li>
            <li><b>Add to Home Screen</b> chuniye</li>
            <li>Home Screen se JanSuvidha kholiye aur yahan <b>Turn on alerts</b> dabaiye</li>
          </ol>
        </div>
      )}
      {state === 'unsupported' && <p className="notify-help">This browser does not support notifications. Please open the site in Chrome.</p>}
      {state === 'denied' && (
        <p className="notify-help">Notifications are blocked for this site. Tap the 🔒 lock icon next to the address bar → <b>Notifications</b> → <b>Allow</b>, then reload the page.</p>
      )}
      {state === 'error' && <p className="notify-help">Something went wrong. Please try again in a moment.</p>}

      {(state === 'idle' || state === 'busy' || state === 'error' || (state === 'on' && editing)) && picker}

      <div className="flex flex-wrap gap-2">
        {(state === 'idle' || state === 'error') && (
          <button type="button" className="notify-btn" onClick={turnOn}><Bell size={18} /> Turn on alerts</button>
        )}
        {state === 'busy' && <button type="button" className="notify-btn" disabled><RefreshCw size={18} className="animate-spin" /> Please wait…</button>}
        {state === 'on' && !editing && (
          <>
            <button type="button" className="notify-btn-ghost" onClick={() => setEditing(true)}>Change categories</button>
            <button type="button" className="notify-btn-ghost" onClick={turnOff}>Turn off</button>
          </>
        )}
        {state === 'on' && editing && <button type="button" className="notify-btn" onClick={turnOn}><Check size={18} /> Save</button>}
      </div>
    </section>
  )
}

/* ── Latest headlines from official sites ──────────────── */
export default function LatestUpdates({ mode = 'jobs' }) {
  const [data, setData] = useState(null)
  const [err, setErr] = useState(false)
  const initialCat = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('cat') : null
  const [cat, setCat] = useState(initialCat && CATS[initialCat] ? initialCat : 'all')
  const [limit, setLimit] = useState(15)

  useEffect(() => {
    let live = true
    fetch('/api/news.php').then(r => r.ok ? r.json() : Promise.reject())
      .then(d => live && setData(d)).catch(() => live && setErr(true))
    return () => { live = false }
  }, [])

  useEffect(() => {
    if (window.location.hash === '#latest') document.getElementById('latest')?.scrollIntoView({ behavior: 'smooth' })
  }, [data])

  const items = useMemo(() => {
    let list = data?.items || []
    if (mode === 'results') list = list.filter(i => RESULT_RE.test(i.title))
    return list
  }, [data, mode])
  const present = useMemo(() => Object.keys(CATS).filter(c => items.some(i => i.cat === c)), [items])
  const shown = items.filter(i => cat === 'all' || i.cat === cat)
  const title = mode === 'results' ? 'Latest results, admit cards & answer keys' : 'Latest govt job updates'

  return (
    <section id="latest" className="flex flex-col gap-4 scroll-mt-24" aria-labelledby="latest-h">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div>
          <h2 id="latest-h" className="h-section flex items-center gap-2"><span className="live-dot" aria-hidden="true" /> {title}</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--muted)' }}>
            Headlines from official websites, checked every hour. Always read the full notice on the official site.
          </p>
        </div>
        {data?.updated > 0 && <span className="text-xs" style={{ color: 'var(--muted)' }}>Checked {ago(data.updated)}</span>}
      </div>

      {present.length > 1 && (
        <div className="chips" role="group" aria-label="Filter updates by category">
          <button type="button" className="chip" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>All</button>
          {present.map(c => (
            <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{CATS[c]}</button>
          ))}
        </div>
      )}

      {!data && !err && (
        <div className="flex flex-col gap-2" aria-busy="true">
          {[0, 1, 2, 3].map(i => <div key={i} className="news-skel" />)}
        </div>
      )}
      {err && <p className="card p-4 text-sm">Latest updates could not be loaded right now. Please use the official websites listed below.</p>}
      {data && !shown.length && <p className="card p-4 text-sm">No updates in this category yet.</p>}

      {shown.length > 0 && (
        <ul className="news-list">
          {shown.slice(0, limit).map(i => {
            const fresh = i.isNew && Date.now() / 1000 - i.at < 2 * DAY
            return (
              <li key={i.id}>
                <a className="news-item" href={i.url} target="_blank" rel="noopener noreferrer nofollow">
                  <span className="flex-1 min-w-0">
                    <span className="news-meta">
                      <span className="news-src">{i.src}</span>
                      {fresh && <span className="news-new">NEW</span>}
                      {i.isNew && <span>{ago(i.at)}</span>}
                    </span>
                    <span className="news-title">{i.title}</span>
                  </span>
                  <ExternalLink size={16} className="shrink-0 mt-1" style={{ color: 'var(--muted)' }} aria-label="Opens official site" />
                </a>
              </li>
            )
          })}
        </ul>
      )}
      {shown.length > limit && (
        <button type="button" className="btn btn-outline self-center" onClick={() => setLimit(l => l + 20)}>Show more updates</button>
      )}
    </section>
  )
}
