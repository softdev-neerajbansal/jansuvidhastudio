import ToolHeader from './ToolHeader.jsx'
import { Directory } from './ui.jsx'

const SERVICES = [
  { cat:'Download', name:'Download e-Aadhaar',          desc:'Download PDF or masked Aadhaar',          url:'https://myaadhaar.uidai.gov.in/' },
  { cat:'Download', name:'Order Aadhaar PVC Card',      desc:'Get a wallet-size plastic Aadhaar by post', url:'https://aadhaarreprint.uidai.gov.in/' },
  { cat:'Download', name:'mAadhaar App',                desc:'Official mobile app for digital Aadhaar',  url:'https://maadhaar.uidai.gov.in/' },
  { cat:'Update',   name:'Update Aadhaar Online',       desc:'Update address and documents online',      url:'https://myaadhaar.uidai.gov.in/update-aadhar' },
  { cat:'Update',   name:'Book Appointment',            desc:'Book a slot at an Aadhaar Seva Kendra',    url:'https://appointments.uidai.gov.in/' },
  { cat:'Update',   name:'Check Aadhaar Status',        desc:'Track an enrolment or update request',     url:'https://myaadhaar.uidai.gov.in/checkAadhaarStatus' },
  { cat:'Security', name:'Lock / Unlock Biometrics',    desc:'Protect your fingerprints and iris data',  url:'https://myaadhaar.uidai.gov.in/lock-unlock-biometrics' },
  { cat:'Security', name:'Lock / Unlock Aadhaar Number',desc:'Lock your 12-digit Aadhaar number',        url:'https://myaadhaar.uidai.gov.in/lock-unlock-uid' },
  { cat:'Security', name:'Verify Aadhaar Number',       desc:'Check if an Aadhaar number is valid',      url:'https://myaadhaar.uidai.gov.in/verifyAadhaar' },
  { cat:'Help',     name:'Retrieve Lost UID / EID',     desc:'Find your Aadhaar number using OTP',       url:'https://myaadhaar.uidai.gov.in/retrieveEid' },
  { cat:'Help',     name:'UIDAI Official Website',      desc:'All Aadhaar information and services',    url:'https://uidai.gov.in/' },
  { cat:'Help',     name:'Aadhaar Helpline 1947',       desc:'Toll-free helpline for Aadhaar queries',   url:'tel:1947' },
]

export default function AadharServices({ setActiveTab }) {
  return (
    <div className="flex flex-col gap-6">
      <ToolHeader id="aadhar" subtitle="Download, update, lock and manage your Aadhaar on official UIDAI websites" onNavigate={setActiveTab} />
      <Directory items={SERVICES} title="Official Aadhaar services" />
    </div>
  )
}
