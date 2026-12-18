import { useState } from 'react'
import { CheckCircle, XCircle } from 'lucide-react'
import ToolHeader from './ToolHeader.jsx'
const PAN_TYPES = {
  P:'Individual Person', C:'Company', H:'Hindu Undivided Family (HUF)',
  F:'Firm / Partnership', A:'Association of Persons (AOP)', T:'Trust',
  B:'Body of Individuals (BOI)', L:'Local Authority',
  J:'Artificial Juridical Person', G:'Government',
}

function validatePAN(pan) {
  const p = pan.trim().toUpperCase()
  if (!p) return null
  if (p.length !== 10) return { valid:false, msg:'PAN must be exactly 10 characters' }
  if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(p)) return { valid:false, msg:'Invalid PAN format. Must be 5 letters + 4 digits + 1 letter' }
  const type = PAN_TYPES[p[3]]
  if (!type) return { valid:false, msg:`Unknown entity type code: ${p[3]}` }
  return {
    valid: true,
    series: p.substring(0,3),
    entityCode: p[3],
    entityType: type,
    nameLetter: p[4],
    serial: p.substring(5,9),
    checkChar: p[9],
    full: p,
  }
}

export default function PANValidator({ setActiveTab }) {
  const [input, setInput] = useState('')
  const [result, setResult] = useState(null)

  const check = (e) => { e.preventDefault(); setResult(validatePAN(input) || { valid:false, msg:'Please enter a PAN number.' }) }

  const PARTS = (r) => [
    { chars: r ? r.series : 'ABC',     label: 'Series (A–Z)' },
    { chars: r ? r.entityCode : 'P',   label: 'Holder type' },
    { chars: r ? r.nameLetter : 'D',   label: 'Name initial' },
    { chars: r ? r.serial : '1234',    label: 'Serial number' },
    { chars: r ? r.checkChar : 'F',    label: 'Check letter' },
  ]

  return (
    <div className="flex flex-col gap-6">
      <ToolHeader id="pan" subtitle="Check the PAN format and see what each part means. Runs in your browser; nothing is stored." onNavigate={setActiveTab} />

      <form className="card tool-form" onSubmit={check} noValidate>
        <div className="field">
          <label htmlFor="pan-in">PAN number</label>
          <input id="pan-in" className="inp inp-code" placeholder="e.g. ABCDE1234F" maxLength={10}
            autoComplete="off" autoCapitalize="characters" spellCheck={false} value={input}
            aria-describedby="pan-help"
            onChange={e => { setInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '')); setResult(null) }} />
          <p id="pan-help" className="help">10 characters: 5 letters, 4 digits, 1 letter.</p>
        </div>
        <button type="submit" className="btn btn-primary btn-lg">Validate</button>
      </form>

      <div aria-live="polite">
        {result && (result.valid ? (
          <div className="card result-card">
            <div className="result-ok">
              <CheckCircle size={26} />
              <div>
                <p className="font-bold text-lg">Format is correct</p>
                <p className="text-sm">{result.full} · {result.entityType}</p>
              </div>
            </div>
            <PanParts parts={PARTS(result)} />
            <p className="help">A correct format does not prove the PAN is genuine. Verify it on the Income Tax portal (link below).</p>
          </div>
        ) : (
          <div className="result-err"><XCircle size={22} /><span>{result.msg}</span></div>
        ))}
      </div>

      <section className="card p-5 sm:p-6" aria-labelledby="fmt-h">
        <h2 id="fmt-h" className="h-section mb-4">PAN format, part by part</h2>
        <PanParts parts={PARTS(null)} />
        <h3 className="font-bold mt-6 mb-3" style={{ color:'var(--text)' }}>4th character: holder type</h3>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Letter</th><th>Holder type</th></tr></thead>
            <tbody>
              {Object.entries(PAN_TYPES).map(([code, name]) => (
                <tr key={code}><td><span className="tag">{code}</span></td><td>{name}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

function PanParts({ parts }) {
  return (
    <div className="pan-parts">
      {parts.map(({ chars, label }) => (
        <div key={label} className="pan-part">
          <div className="flex gap-1">{[...chars].map((c, i) => <span key={i} className="pan-char">{c}</span>)}</div>
          <span className="pan-label">{label}</span>
        </div>
      ))}
    </div>
  )
}
