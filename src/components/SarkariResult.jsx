import ToolHeader from './ToolHeader.jsx'
import { Directory } from './ui.jsx'
import LatestUpdates, { NotifyCard } from './LatestUpdates.jsx'

/* Official result websites only. cat = filter chip */
const SITES = [
  { cat:'Central', name:'Results.gov.in',      desc:'Official Government of India results portal',   url:'https://results.gov.in/' },
  { cat:'Central', name:'UPSC Results',        desc:'IAS/IPS/IFS and other UPSC exams',              url:'https://upsc.gov.in/examinations/results' },
  { cat:'Central', name:'SSC',                 desc:'Staff Selection Commission results & admit cards', url:'https://ssc.gov.in/' },
  { cat:'Central', name:'Railway Recruitment', desc:'RRB Group D, NTPC, ALP results',                 url:'https://www.rrbcdg.gov.in/' },
  { cat:'Central', name:'IBPS Results',        desc:'Bank PO, Clerk and SO results',                  url:'https://www.ibps.in/results/' },
  { cat:'Central', name:'NTA Exams',           desc:'NEET, JEE Main, CUET and UGC-NET',               url:'https://nta.ac.in/' },
  { cat:'Boards',  name:'CBSE Results',        desc:'Class 10 & 12 CBSE results',                    url:'https://cbseresults.nic.in/' },
  { cat:'Boards',  name:'DigiLocker Results',  desc:'Board marksheets and results',                  url:'https://results.digilocker.gov.in/' },
  { cat:'Boards',  name:'UP Board',            desc:'Class 10 & 12 UP Board',                        url:'https://upmsp.edu.in/' },
  { cat:'State',   name:'UPPSC Results',       desc:'Uttar Pradesh Public Service Commission',       url:'https://uppsc.up.nic.in/' },
  { cat:'State',   name:'UP Police Results',   desc:'UP Police recruitment results',                 url:'https://uppbpb.gov.in/results' },
]

export default function SarkariResult({ setActiveTab }) {
  return (
    <div className="flex flex-col gap-6">
      <ToolHeader id="sarkari" title="Govt Exam Results & Admit Cards" subtitle="Official websites for sarkari exam results, answer keys and admit cards" onNavigate={setActiveTab} />
      <NotifyCard />
      <LatestUpdates mode="results" />
      <Directory items={SITES} title="Official result websites" />
    </div>
  )
}
