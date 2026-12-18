import ToolHeader from './ToolHeader.jsx'
import { Directory } from './ui.jsx'

const SERVICES = [
  { cat:'Register', name:'New Voter Registration (Form 6)', desc:'Register as a new voter',                 url:'https://voters.eci.gov.in/' },
  { cat:'Register', name:'Overseas Voter (Form 6A)',        desc:'Registration for NRI voters',             url:'https://voters.eci.gov.in/' },
  { cat:'Search',   name:'Search Your Name in Voter List',  desc:'Find your name on the electoral roll',    url:'https://electoralsearch.eci.gov.in/' },
  { cat:'Search',   name:'Know Your Polling Booth',         desc:'Find your polling station and BLO',       url:'https://electoralsearch.eci.gov.in/' },
  { cat:'Download', name:'Download e-EPIC',                 desc:'Digital voter ID card (PDF)',             url:'https://voters.eci.gov.in/' },
  { cat:'Correct',  name:'Correct Details (Form 8)',        desc:'Change address, name, photo and more',    url:'https://voters.eci.gov.in/' },
  { cat:'Correct',  name:'Track Application Status',        desc:'Track Form 6, 7 or 8 applications',       url:'https://voters.eci.gov.in/' },
  { cat:'Help',     name:'Election Commission of India',    desc:'Official ECI website',                    url:'https://www.eci.gov.in/' },
  { cat:'Help',     name:'CEO Uttar Pradesh',               desc:'Chief Electoral Officer, Uttar Pradesh',  url:'https://ceouttarpradesh.nic.in/' },
  { cat:'Help',     name:'Voter Helpline 1950',             desc:'Call for voter-related queries',          url:'tel:1950' },
]

export default function VoterID({ setActiveTab }) {
  return (
    <div className="flex flex-col gap-6">
      <ToolHeader id="voter" subtitle="Register, search your name, download e-EPIC and correct details on official ECI websites" onNavigate={setActiveTab} />
      <Directory items={SERVICES} title="Official voter services" />
    </div>
  )
}
