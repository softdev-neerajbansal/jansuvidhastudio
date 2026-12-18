import { Landmark, Mail, CreditCard, Smartphone, Train, Briefcase, ClipboardCheck, Wheat, Vote, Fingerprint, Home } from 'lucide-react'

/**
 * Visual metadata for each tool: icon, group, one-line tagline and search
 * keywords (English, Hindi/Hinglish words and common misspellings).
 */
export const TOOL_META = {
  home:    { Icon: Home,           c1: '#6366F1', c2: '#4338CA', short: 'Home' },
  ifsc:    { Icon: Landmark,       c1: '#F97316', c2: '#C2410C', short: 'IFSC',     tagline: 'Find any bank branch’s IFSC & MICR code',
             keys: 'ifsc ifcs isfc ifsc code micr bank branch neft rtgs imps' },
  upi:     { Icon: Smartphone,     c1: '#14B8A6', c2: '#0F766E', short: 'UPI',      tagline: 'Check a UPI ID and the app it belongs to',
             keys: 'upi vpa gpay google pay phonepe paytm bhim payment' },
  pan:     { Icon: CreditCard,     c1: '#8B5CF6', c2: '#6D28D9', short: 'PAN',      tagline: 'Check PAN format and holder type',
             keys: 'pan pan card pancard income tax' },
  pin:     { Icon: Mail,           c1: '#22C55E', c2: '#15803D', short: 'PIN',      tagline: 'Find PIN codes and post offices',
             keys: 'pin pincode pin code postal post office dak ghar zip' },
  pnr:     { Icon: Train,          c1: '#3B82F6', c2: '#1D4ED8', short: 'PNR',      tagline: 'PNR status link & status codes explained',
             keys: 'pnr pnr status train rail railway irctc ticket' },
  aadhar:  { Icon: Fingerprint,    c1: '#10B981', c2: '#047857', short: 'Aadhaar',  tagline: 'Download, update & lock your Aadhaar',
             keys: 'aadhaar aadhar adhar adhaar aadar uidai e-aadhaar biometric' },
  voter:   { Icon: Vote,           c1: '#A855F7', c2: '#7E22CE', short: 'Voter ID', tagline: 'Register, search your name, get e-EPIC',
             keys: 'voter voter id votar epic election matdata card' },
  ration:  { Icon: Wheat,          c1: '#F59E0B', c2: '#B45309', short: 'Ration',   tagline: 'Card types & your state’s ration portal',
             keys: 'ration ration card rashan rasan nfsa pds' },
  jobs:    { Icon: Briefcase,      c1: '#EC4899', c2: '#BE185D', short: 'Jobs',     tagline: 'Official government recruitment websites',
             keys: 'govt jobs government sarkari naukri nokri recruitment vacancy ssc upsc' },
  sarkari: { Icon: ClipboardCheck, c1: '#EF4444', c2: '#B91C1C', short: 'Results',  tagline: 'Exam results, admit cards & answer keys',
             keys: 'result results sarkari result exam admit card answer key cbse board' },
}

export const TOOL_GROUPS = [
  { id: 'money',  title: 'Banking & Payments',  ids: ['ifsc', 'upi', 'pan'] },
  { id: 'travel', title: 'Address & Travel',    ids: ['pin', 'pnr'] },
  { id: 'govt',   title: 'Government Services', ids: ['aadhar', 'voter', 'ration'] },
  { id: 'career', title: 'Jobs & Results',      ids: ['jobs', 'sarkari'] },
]

/* Main tools shown in the desktop nav; the rest go in "More tools" */
export const MAIN_NAV = ['ifsc', 'pin', 'pnr', 'aadhar', 'jobs']

/** Colourful gradient icon tile — each tool has its own colour */
export function ToolIcon({ id, size = 44, iconSize = 22 }) {
  const { Icon, c1, c2 } = TOOL_META[id] || TOOL_META.home
  return (
    <span className="tool-icon" style={{ width: size, height: size, '--c1': c1, '--c2': c2 }} aria-hidden="true">
      <Icon size={iconSize} strokeWidth={2} />
    </span>
  )
}

/* ── Forgiving search: names, keywords and 1–2 letter typos ── */
function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) dp[0][j] = j
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
  return dp[a.length][b.length]
}

/** CSS variables for a tool's colour (cards, headers) */
export const toolColorVars = (id) => {
  const { c1, c2 } = TOOL_META[id] || TOOL_META.home
  return { '--c1': c1, '--c2': c2 }
}

/** Returns tool ids ranked by how well they match the query */
export function searchTools(query, routes) {
  const q = query.trim().toLowerCase()
  if (!q) return routes.map(r => r.id)
  const words = q.split(/\s+/)
  const scored = routes.map(r => {
    const hay = `${r.name} ${TOOL_META[r.id]?.keys || ''}`.toLowerCase()
    const tokens = hay.split(/[\s/&()–-]+/).filter(Boolean)
    let score = 0
    for (const w of words) {
      if (hay.includes(w)) { score += 3; continue }
      const best = Math.min(...tokens.map(t => editDistance(w, t.slice(0, Math.max(w.length, 3)))))
      const allowed = w.length >= 6 ? 2 : w.length >= 3 ? 1 : 0
      if (best <= allowed) score += 2 - best * 0.5
    }
    return { id: r.id, score }
  })
  return scored.filter(s => s.score > 0).sort((a, b) => b.score - a.score).map(s => s.id)
}
