import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import ToolHeader from './ToolHeader.jsx'
import { DirectoryCard } from './ui.jsx'

const PNR_URL = 'https://www.indianrail.gov.in/enquiry/PNR/PnrEnquiry.html'

const PNR_SITES = [
  { name:'Indian Railways PNR Enquiry', desc:'Official PNR status from the railway system', url: PNR_URL },
  { name:'IRCTC',                       desc:'Book tickets and see your bookings',          url:'https://www.irctc.co.in/nget/train-search' },
  { name:'NTES – Train Running Status', desc:'Live running status of trains',               url:'https://enquiry.indianrail.gov.in/mntes/' },
  { name:'Rail Madad',                  desc:'Complaints and help during your journey',     url:'https://railmadad.indianrailways.gov.in/' },
]

/* tone: ok | warn | bad — colour-coded in the table */
const STATUS_CODES = [
  { code:'CNF',    desc:'Confirmed – berth or seat allotted',            tone:'ok' },
  { code:'RAC',    desc:'Reservation Against Cancellation – can travel, may share a berth', tone:'warn' },
  { code:'WL',     desc:'Waiting List',                                  tone:'warn' },
  { code:'GNWL',   desc:'General Waiting List – best chance to confirm', tone:'warn' },
  { code:'PQWL',   desc:'Pooled Quota Waiting List – lower chance',      tone:'warn' },
  { code:'RLWL',   desc:'Remote Location Waiting List',                  tone:'warn' },
  { code:'TQWL',   desc:'Tatkal Waiting List',                           tone:'warn' },
  { code:'CAN',    desc:'Cancelled',                                     tone:'bad' },
  { code:'REGRET', desc:'No berth available – booking not possible',     tone:'bad' },
]

export default function TrainPNR({ setActiveTab }) {
  const [pnr, setPnr] = useState('')
  const [err, setErr] = useState('')

  const check = (e) => {
    e.preventDefault()
    if (pnr.length !== 10) { setErr('PNR must be exactly 10 digits.'); return }
    setErr('')
    window.open(PNR_URL, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="flex flex-col gap-6">
      <ToolHeader id="pnr" subtitle="Check your PNR on the official Indian Railways website and understand the status codes" onNavigate={setActiveTab} />

      <form className="card tool-form" onSubmit={check} noValidate>
        <div className="field">
          <label htmlFor="pnr-in">10-digit PNR number</label>
          <input id="pnr-in" className="inp inp-code" placeholder="e.g. 2345678901" maxLength={10}
            inputMode="numeric" autoComplete="off" value={pnr} aria-invalid={!!err} aria-describedby="pnr-help pnr-err"
            onChange={e => { setPnr(e.target.value.replace(/\D/g, '')); setErr('') }} />
          <p id="pnr-help" className="help">Printed at the top of your ticket and in your booking SMS.</p>
          <p id="pnr-err" className="field-error" aria-live="polite">{err}</p>
        </div>
        <button type="submit" className="btn btn-primary btn-lg">Check Status <ExternalLink size={18} /></button>
        <p className="help">Opens the official Indian Railways PNR enquiry page, where you enter the PNR and captcha.</p>
      </form>

      <section className="card p-5 sm:p-6" aria-labelledby="codes-h">
        <h2 id="codes-h" className="h-section mb-4">PNR status codes explained</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Code</th><th>Meaning</th></tr></thead>
            <tbody>
              {STATUS_CODES.map(({ code, desc, tone }) => (
                <tr key={code}><td><span className={`tag tag-${tone}`}>{code}</span></td><td>{desc}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="flex flex-col gap-3" aria-labelledby="sites-h">
        <h2 id="sites-h" className="h-section">Official railway websites</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {PNR_SITES.map(s => <DirectoryCard key={s.name} item={s} />)}
        </div>
      </section>
    </div>
  )
}
