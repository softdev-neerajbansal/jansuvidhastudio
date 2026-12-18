import { useState } from 'react'
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react'
import ToolHeader from './ToolHeader.jsx'
const UPI_HANDLES = {
  '@ybl':         { app:'PhonePe',       bank:'Yes Bank Limited',         icon:'💜' },
  '@ibl':         { app:'PhonePe',       bank:'IndusInd Bank',            icon:'💜' },
  '@axl':         { app:'PhonePe',       bank:'Axis Bank',                icon:'💜' },
  '@oksbi':       { app:'Google Pay',    bank:'State Bank of India',      icon:'🔵' },
  '@okaxis':      { app:'Google Pay',    bank:'Axis Bank',                icon:'🔵' },
  '@okicici':     { app:'Google Pay',    bank:'ICICI Bank',               icon:'🔵' },
  '@okhdfcbank':  { app:'Google Pay',    bank:'HDFC Bank',                icon:'🔵' },
  '@paytm':       { app:'Paytm',         bank:'Paytm Payments Bank',      icon:'🔷' },
  '@ptyes':       { app:'Paytm',         bank:'Yes Bank',                 icon:'🔷' },
  '@sbi':         { app:'YONO / SBI Pay',bank:'State Bank of India',      icon:'🏦' },
  '@hdfcbank':    { app:'HDFC Bank',     bank:'HDFC Bank',                icon:'🏦' },
  '@icici':       { app:'iMobile',       bank:'ICICI Bank',               icon:'🏦' },
  '@upi':         { app:'BHIM',          bank:'Multiple Banks (NPCI)',     icon:'🇮🇳' },
  '@naviaxis':    { app:'Navi',          bank:'Axis Bank',                icon:'🟢' },
  '@fbl':         { app:'Federal Bank',  bank:'Federal Bank',             icon:'🏦' },
  '@kotak':       { app:'Kotak',         bank:'Kotak Mahindra Bank',      icon:'🏦' },
  '@pnb':         { app:'PNB One',       bank:'Punjab National Bank',     icon:'🏦' },
  '@cnrb':        { app:'Canara Bank',   bank:'Canara Bank',              icon:'🏦' },
  '@barodampay':  { app:'Baroda MPay',   bank:'Bank of Baroda',           icon:'🏦' },
  '@rbl':         { app:'RBL Bank',      bank:'RBL Bank',                 icon:'🏦' },
  '@idbi':        { app:'IDBI Bank',     bank:'IDBI Bank',                icon:'🏦' },
  '@uboi':        { app:'Union Bank',    bank:'Union Bank of India',      icon:'🏦' },
  '@jupiteraxis': { app:'Jupiter',       bank:'Axis Bank',                icon:'🟣' },
  '@fi':          { app:'Fi Money',      bank:'Federal Bank',             icon:'🟢' },
  '@slice':       { app:'slice',         bank:'Multiple Banks',           icon:'⬛' },
  '@amazonpay':   { app:'Amazon Pay',    bank:'Axis Bank',                icon:'🟠' },
  '@apl':         { app:'Amazon Pay',    bank:'Airtel Payments Bank',     icon:'🔴' },
  '@airtel':      { app:'Airtel Money',  bank:'Airtel Payments Bank',     icon:'🔴' },
  '@jiojiogo':    { app:'JioMoney',      bank:'SBI',                      icon:'🔵' },
  '@cred':        { app:'CRED',          bank:'Multiple Banks',           icon:'⬛' },
}

function validateUPI(upi) {
  const u = upi.trim().toLowerCase()
  if (!u) return null
  if (!u.includes('@')) return { valid:false, msg:'UPI ID must contain @ symbol. Format: username@handle' }
  const parts = u.split('@')
  if (parts.length !== 2) return { valid:false, msg:'Invalid format — UPI ID must have exactly one @' }
  const [local, handle] = parts
  if (!local) return { valid:false, msg:'Username before @ cannot be empty' }
  if (local.length < 3) return { valid:false, msg:'Username must be at least 3 characters' }
  if (!/^[a-z0-9._-]+$/.test(local)) return { valid:false, msg:'Username can only contain letters, digits, dots, hyphens and underscores' }
  const full = `@${handle}`
  const bankInfo = UPI_HANDLES[full]
  return {
    valid: true,
    username: local,
    handle: full,
    app: bankInfo?.app || 'Unknown App',
    bank: bankInfo?.bank || 'Unknown Bank',
    icon: bankInfo?.icon || '🏦',
    known: !!bankInfo,
    upi: u,
  }
}

export default function UPIChecker({ setActiveTab }) {
  const [input, setInput] = useState('')
  const [result, setResult] = useState(null)

  const check = (e) => { e.preventDefault(); setResult(validateUPI(input) || { valid:false, msg:'Please enter a UPI ID.' }) }

  return (
    <div className="flex flex-col gap-6">
      <ToolHeader id="upi" subtitle="Check a UPI ID's format and see which app or bank its handle belongs to" onNavigate={setActiveTab} />

      <form className="card tool-form" onSubmit={check} noValidate>
        <div className="field">
          <label htmlFor="upi-in">UPI ID</label>
          <input id="upi-in" className="inp inp-code" placeholder="e.g. yourname@oksbi" inputMode="email"
            autoComplete="off" autoCapitalize="none" spellCheck={false} value={input}
            onChange={e => { setInput(e.target.value.toLowerCase().trim()); setResult(null) }} />
          <p className="help">Format: name@handle. The part after @ shows the app or bank.</p>
        </div>
        <button type="submit" className="btn btn-primary btn-lg">Verify</button>
      </form>

      <div aria-live="polite">
        {result && (result.valid ? (
          <div className="card result-card">
            <div className="result-ok">
              <CheckCircle size={26} />
              <div>
                <p className="font-bold text-lg">Format is correct</p>
                <p className="text-sm font-mono">{result.upi}</p>
              </div>
            </div>
            <dl className="kv">
              <div><dt>Username</dt><dd>{result.username}</dd></div>
              <div><dt>Handle</dt><dd className="font-mono">{result.handle}</dd></div>
              <div><dt>App</dt><dd>{result.app}</dd></div>
              <div><dt>Bank / PSP</dt><dd>{result.bank}</dd></div>
            </dl>
            {!result.known && (
              <div className="result-warn"><AlertTriangle size={18} /><span>Handle {result.handle} is not in our list. It may still be valid. Check the name in your UPI app.</span></div>
            )}
            <p className="help">This does not confirm the ID exists. Your UPI app shows the registered name before you pay.</p>
          </div>
        ) : (
          <div className="result-err"><XCircle size={22} /><span>{result.msg}</span></div>
        ))}
      </div>

      <section className="card p-5 sm:p-6" aria-labelledby="handles-h">
        <h2 id="handles-h" className="h-section mb-4">UPI handle → app / bank</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Handle</th><th>App</th><th>Bank / PSP</th></tr></thead>
            <tbody>
              {Object.entries(UPI_HANDLES).map(([h, info]) => (
                <tr key={h}><td className="font-mono font-semibold">{h}</td><td>{info.app}</td><td>{info.bank}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
