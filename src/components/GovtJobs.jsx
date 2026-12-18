import ToolHeader from './ToolHeader.jsx'
import { Directory } from './ui.jsx'
import LatestUpdates, { NotifyCard } from './LatestUpdates.jsx'

/* Official recruitment websites only. cat = filter chip */
const SITES = [
  { cat:'UPSC',     name:'UPSC',                     desc:'Civil Services (IAS/IPS/IFS), CAPF, engineering & other central exams', url:'https://www.upsc.gov.in/' },
  { cat:'UPSC',     name:'UPSC Online Application',  desc:'Apply online for UPSC examinations',                url:'https://upsconline.nic.in/' },
  { cat:'UPSC',     name:'NDA / CDS',                desc:'Defence academy entrance exams conducted by UPSC',  url:'https://www.upsc.gov.in/' },
  { cat:'SSC',      name:'Staff Selection Commission', desc:'CGL, CHSL, MTS, GD Constable, JE and more',       url:'https://ssc.gov.in/' },
  { cat:'Railways', name:'Indian Railways',          desc:'Railway Recruitment Boards and RRC notices',         url:'https://indianrailways.gov.in/' },
  { cat:'Railways', name:'RRB Apply Portal',         desc:'Online applications for RRB recruitment',           url:'https://www.rrbapply.gov.in/' },
  { cat:'Banking',  name:'IBPS',                     desc:'Bank PO, Clerk, SO and RRB exams',                  url:'https://www.ibps.in/' },
  { cat:'Banking',  name:'SBI Careers',              desc:'State Bank of India recruitment',                   url:'https://sbi.co.in/web/careers' },
  { cat:'Banking',  name:'RBI Opportunities',        desc:'Reserve Bank of India recruitment',                 url:'https://rbi.org.in/Scripts/Opportunities.aspx' },
  { cat:'Banking',  name:'NABARD',                   desc:'NABARD recruitment notices',                        url:'https://www.nabard.org/jobs.aspx' },
  { cat:'Banking',  name:'LIC Careers',              desc:'Life Insurance Corporation recruitment',            url:'https://licindia.in/Careers' },
  { cat:'Banking',  name:'SEBI',                     desc:'Securities and Exchange Board of India careers',    url:'https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListingAll=yes&sid=7' },
  { cat:'Banking',  name:'PFRDA',                    desc:'Pension Fund Regulatory and Development Authority', url:'https://www.pfrda.org.in/' },
  { cat:'Defence',  name:'Join Indian Army',         desc:'Indian Army officer and Agniveer entries',          url:'https://joinindianarmy.nic.in/' },
  { cat:'Police',   name:'CISF',                     desc:'Central Industrial Security Force recruitment',     url:'https://cisf.gov.in/new/' },
  { cat:'Police',   name:'CRPF',                     desc:'Central Reserve Police Force recruitment',          url:'https://crpf.gov.in/' },
  { cat:'Police',   name:'BSF',                      desc:'Border Security Force recruitment',                 url:'https://bsf.gov.in/' },
  { cat:'Police',   name:'ITBP',                     desc:'Indo-Tibetan Border Police recruitment',            url:'https://www.itbpolice.nic.in/' },
  { cat:'Police',   name:'SSB',                      desc:'Sashastra Seema Bal recruitment',                   url:'https://ssbrectt.gov.in/' },
  { cat:'Teaching', name:'CTET',                     desc:'Central Teacher Eligibility Test',                  url:'https://ctet.nic.in/' },
  { cat:'Teaching', name:'Kendriya Vidyalaya Sangathan', desc:'KVS teacher and staff recruitment',             url:'https://kvsangathan.nic.in/' },
  { cat:'Teaching', name:'Navodaya Vidyalaya Samiti', desc:'NVS teacher and staff recruitment',                url:'https://www.navodaya.gov.in/' },
  { cat:'Teaching', name:'DSSSB Delhi',              desc:'Delhi Subordinate Services Selection Board',        url:'https://dsssb.delhi.gov.in/' },
  { cat:'Teaching', name:'UGC',                      desc:'University Grants Commission',                      url:'https://ugc.ac.in/' },
  { cat:'Teaching', name:'CSIR HRDG',                desc:'CSIR-NET and research fellowships',                 url:'https://csirhrdg.res.in/' },
  { cat:'State',    name:'UPPSC',                    desc:'Uttar Pradesh Public Service Commission',           url:'https://uppsc.up.nic.in/' },
  { cat:'State',    name:'UPSSSC',                   desc:'UP Subordinate Services (Lekhpal, VDO and more)',   url:'https://upsssc.gov.in/' },
  { cat:'State',    name:'UP Police Recruitment Board', desc:'UP Police constable and SI recruitment',         url:'https://uppbpb.gov.in/' },
  { cat:'State',    name:'UP Basic Education (D.El.Ed)', desc:'UP teacher training and TET information',       url:'https://updeled.gov.in/' },
  { cat:'Job portals', name:'Employment News',       desc:'Weekly official list of central government jobs',   url:'https://www.employmentnews.gov.in/' },
  { cat:'Job portals', name:'National Career Service', desc:'Government job portal with listings and career help', url:'https://www.ncs.gov.in/' },
  { cat:'Job portals', name:'Rozgar Mela',           desc:'Department of Personnel & Training job initiative', url:'https://rozgarmela.dopt.gov.in/' },
]

export default function GovtJobs({ setActiveTab }) {
  return (
    <div className="flex flex-col gap-6">
      <ToolHeader id="jobs" subtitle="Official recruitment websites for central and state government jobs" onNavigate={setActiveTab} />
      <NotifyCard />
      <LatestUpdates mode="jobs" />
      <Directory items={SITES} title="Official recruitment websites" />
    </div>
  )
}
