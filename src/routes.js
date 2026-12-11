/**
 * Single source of truth for every page on the site.
 * Used by the React app (navigation, <title>, meta) and by
 * scripts/prerender.js (static HTML per URL + sitemap.xml).
 * Keep this file free of JSX so Node can import it directly.
 */

export const SITE_URL  = 'https://jansuvidhastudio.mantrikatech.com'
export const SITE_NAME = 'JanSuvidhaStudio'
export const CONTACT_EMAIL = 'info@mantrikatech.com'

/* Bump when page text changes — used as <lastmod> in sitemap.xml */
export const CONTENT_UPDATED = '2026-12-11'

/*
 * kind: 'home' | 'tool' | 'info'
 * path always ends with '/' (Apache serves pre-rendered folders with a slash)
 */
export const ROUTES = [
  { id:'home', kind:'home', path:'/',
    title:`${SITE_NAME} – Free IFSC, PIN Code, PAN, UPI & Govt Service Tools`,
    desc:'Free tools for everyday Indian paperwork: find IFSC and PIN codes, check PAN and UPI ID format, PNR status links, government job and exam result links, ration card, voter ID and Aadhaar services.',
    priority:'1.0', changefreq:'weekly' },

  { id:'ifsc', kind:'tool', path:'/ifsc-code-finder/', name:'IFSC Code Finder',
    title:`IFSC Code Finder – Search Bank Branch IFSC & MICR | ${SITE_NAME}`,
    desc:'Find the IFSC and MICR code of any bank branch in India. Search by bank, state, district and branch, or look up an IFSC code to see the branch address.',
    priority:'0.9', changefreq:'monthly' },

  { id:'pin', kind:'tool', path:'/pin-code-finder/', name:'PIN Code Finder',
    title:`PIN Code Finder – Search Post Office by PIN or Area | ${SITE_NAME}`,
    desc:'Look up any 6-digit Indian PIN code to see its post offices, district and state, or search a town name to find its PIN code. Free and quick.',
    priority:'0.9', changefreq:'monthly' },

  { id:'pan', kind:'tool', path:'/pan-card-validator/', name:'PAN Card Validator',
    title:`PAN Card Format Checker – Validate PAN Number | ${SITE_NAME}`,
    desc:'Check whether a PAN number has the correct 10-character format and see what each part means, including the holder type. Runs in your browser; nothing is stored.',
    priority:'0.8', changefreq:'monthly' },

  { id:'upi', kind:'tool', path:'/upi-id-checker/', name:'UPI ID Checker',
    title:`UPI ID Checker – Check UPI Handle & Format | ${SITE_NAME}`,
    desc:'Check whether a UPI ID is written in a valid format and which app or bank its handle (the part after @) belongs to. Learn how to pay safely with UPI.',
    priority:'0.8', changefreq:'monthly' },

  { id:'pnr', kind:'tool', path:'/train-pnr-status/', name:'Train PNR Status',
    title:`Train PNR Status – Official Links & Status Codes Explained | ${SITE_NAME}`,
    desc:'Check Indian Railways PNR status on the official enquiry site and understand what CNF, RAC, WL, GNWL, PQWL and other booking status codes mean.',
    priority:'0.8', changefreq:'monthly' },

  { id:'jobs', kind:'tool', path:'/government-jobs/', name:'Government Jobs',
    title:`Government Jobs – Official Recruitment Websites | ${SITE_NAME}`,
    desc:'Official recruitment websites for central and state government jobs in India – UPSC, SSC, railways, banking, defence, police and teaching – plus tips to avoid job scams.',
    priority:'0.8', changefreq:'weekly' },

  { id:'sarkari', kind:'tool', path:'/govt-exam-results/', name:'Govt Exam Results',
    title:`Sarkari Exam Results & Admit Cards – Official Links | ${SITE_NAME}`,
    desc:'Official websites to check government exam results, admit cards and answer keys for UPSC, SSC, railways, banking, CBSE and state exams, with tips on checking results.',
    priority:'0.8', changefreq:'weekly' },

  { id:'ration', kind:'tool', path:'/ration-card/', name:'Ration Card',
    title:`Ration Card – Types, Status Check & State Portals | ${SITE_NAME}`,
    desc:'Learn about AAY and priority household ration cards under the National Food Security Act, One Nation One Ration Card, and find your state food department portal.',
    priority:'0.7', changefreq:'monthly' },

  { id:'voter', kind:'tool', path:'/voter-id-services/', name:'Voter ID Services',
    title:`Voter ID Services – Register, Search Name, Download e-EPIC | ${SITE_NAME}`,
    desc:'Official Election Commission links to register as a voter, search your name in the electoral roll, download e-EPIC and correct details, with the forms explained.',
    priority:'0.7', changefreq:'monthly' },

  { id:'aadhar', kind:'tool', path:'/aadhaar-services/', name:'Aadhaar Services',
    title:`Aadhaar Services – Download, Update, Lock Biometrics | ${SITE_NAME}`,
    desc:'Official UIDAI links to download e-Aadhaar, update details, check status, lock biometrics and order a PVC card, with tips to keep your Aadhaar safe.',
    priority:'0.7', changefreq:'monthly' },

  { id:'about', kind:'info', path:'/about/', name:'About Us',
    title:`About Us | ${SITE_NAME}`,
    desc:'Who runs JanSuvidhaStudio, why it was built, where the data comes from and how the information is checked.',
    priority:'0.4', changefreq:'yearly' },

  { id:'contact', kind:'info', path:'/contact/', name:'Contact Us',
    title:`Contact Us | ${SITE_NAME}`,
    desc:'Contact JanSuvidhaStudio by email to report wrong information, a broken link, a copyright concern or a privacy request.',
    priority:'0.4', changefreq:'yearly' },

  { id:'privacy', kind:'info', path:'/privacy-policy/', name:'Privacy Policy',
    title:`Privacy Policy | ${SITE_NAME}`,
    desc:'What data JanSuvidhaStudio collects, the third-party services it uses (including Google AdSense advertising cookies), and your choices.',
    priority:'0.3', changefreq:'yearly' },

  { id:'terms', kind:'info', path:'/terms/', name:'Terms of Use',
    title:`Terms of Use | ${SITE_NAME}`,
    desc:'Terms for using JanSuvidhaStudio and its free tools: information is provided as is, acceptable use, external links and limits of liability.',
    priority:'0.3', changefreq:'yearly' },

  { id:'disclaimer', kind:'info', path:'/disclaimer/', name:'Disclaimer & Copyright',
    title:`Disclaimer & Copyright | ${SITE_NAME}`,
    desc:'JanSuvidhaStudio is not a government website. Read how our information should be used, trademark and copyright notices, and how to request removal of content.',
    priority:'0.3', changefreq:'yearly' },
]

export const NOT_FOUND = {
  id:'notfound', kind:'notfound', path:null,
  title:`Page Not Found | ${SITE_NAME}`,
  desc:'The page you are looking for does not exist.',
}

const BY_ID = Object.fromEntries(ROUTES.map(r => [r.id, r]))

export const routeById = (id) => BY_ID[id] || NOT_FOUND

export const pathForId = (id) => (BY_ID[id] ? BY_ID[id].path : '/')

/** '/ifsc-code-finder', '/ifsc-code-finder/', '/ifsc-code-finder/index.html' → 'ifsc' */
export function idForPath(pathname) {
  let p = (pathname || '/').replace(/index\.html$/, '')
  if (!p.endsWith('/')) p += '/'
  const hit = ROUTES.find(r => r.path === p)
  return hit ? hit.id : 'notfound'
}

export const TOOL_ROUTES = ROUTES.filter(r => r.kind === 'tool')
export const INFO_ROUTES = ROUTES.filter(r => r.kind === 'info')
