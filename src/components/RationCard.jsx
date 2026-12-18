import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import ToolHeader from './ToolHeader.jsx'
import { domainOf } from './ui.jsx'

const CARD_TYPES = [
  { type:'AAY', name:'Antyodaya Anna Yojana', desc:'For the poorest households', grain:'35 kg per household / month' },
  { type:'PHH', name:'Priority Household',    desc:'Priority households under NFSA', grain:'5 kg per person / month' },
  { type:'State', name:'State categories (APL, BPL, others)', desc:'Older or state-scheme cards; benefits are set by each state', grain:'Varies by state' },
]

const STATE_PORTALS = [
  { state:'Andhra Pradesh', url:'https://epdsap.ap.gov.in/' },
  { state:'Bihar',          url:'https://epds.bihar.gov.in/' },
  { state:'Chhattisgarh',   url:'https://khadya.cg.nic.in/' },
  { state:'Gujarat',        url:'https://ipds.gujarat.gov.in/' },
  { state:'Haryana',        url:'https://haryanafood.gov.in/' },
  { state:'Jharkhand',      url:'https://aahar.jharkhand.gov.in/' },
  { state:'Karnataka',      url:'https://ahara.kar.nic.in/' },
  { state:'Madhya Pradesh', url:'https://rationmitra.nic.in/' },
  { state:'Maharashtra',    url:'https://rcms.mahafood.gov.in/' },
  { state:'Odisha',         url:'https://pdsodisha.gov.in/' },
  { state:'Punjab',         url:'https://epos.punjab.gov.in/' },
  { state:'Rajasthan',      url:'https://food.raj.nic.in/' },
  { state:'Tamil Nadu',     url:'https://www.tnpds.gov.in/' },
  { state:'Telangana',      url:'https://epds.telangana.gov.in/' },
  { state:'Uttar Pradesh',  url:'https://fcs.up.gov.in/' },
  { state:'West Bengal',    url:'https://wbpds.gov.in/' },
]

export default function RationCard({ setActiveTab }) {
  const [state, setState] = useState('')
  const portal = STATE_PORTALS.find(s => s.state === state)

  return (
    <div className="flex flex-col gap-6">
      <ToolHeader id="ration" subtitle="Find your state's food department portal and learn about ration card types" onNavigate={setActiveTab} />

      {/* State picker: searchable dropdown instead of a long list */}
      <section className="card p-5 sm:p-6 flex flex-col gap-4" aria-labelledby="state-h">
        <h2 id="state-h" className="h-section">Find your state portal</h2>
        <div className="field">
          <label htmlFor="state-sel">Select your state</label>
          <input id="state-sel" className="inp" list="state-list" placeholder="Start typing… e.g. Uttar Pradesh"
            value={state} onChange={e => setState(e.target.value)} autoComplete="off" />
          <datalist id="state-list">{STATE_PORTALS.map(s => <option key={s.state} value={s.state} />)}</datalist>
        </div>
        <div aria-live="polite">
          {portal ? (
            <div className="result-ok flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex-1">
                <p className="font-bold" style={{ color:'var(--text)' }}>{portal.state} – Food & Civil Supplies</p>
                <p className="domain">{domainOf(portal.url)}</p>
              </div>
              <a className="btn btn-primary" href={portal.url} target="_blank" rel="noopener noreferrer">Visit official site <ExternalLink size={16} /></a>
            </div>
          ) : state ? (
            <p className="text-sm" style={{ color:'var(--muted)' }}>No portal listed for “{state}”. Use the national NFSA portal below to find your state.</p>
          ) : null}
        </div>
        <a className="btn btn-outline w-fit" href="https://nfsa.gov.in/" target="_blank" rel="noopener noreferrer">
          National NFSA portal <ExternalLink size={16} />
        </a>
      </section>

      <section className="card p-5 sm:p-6" aria-labelledby="types-h">
        <h2 id="types-h" className="h-section mb-4">Types of ration cards</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Card</th><th>Who it is for</th><th>Food grain</th></tr></thead>
            <tbody>
              {CARD_TYPES.map(c => (
                <tr key={c.type}>
                  <td><span className="tag">{c.type}</span><div className="text-sm font-semibold mt-1">{c.name}</div></td>
                  <td>{c.desc}</td>
                  <td className="font-semibold">{c.grain}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
