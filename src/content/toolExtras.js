/**
 * Per-tool template content: "How to use" steps, the official portal,
 * safety tips and related tools. Original text written for this site.
 * Plain data (no JSX) so scripts/prerender.js can use it too.
 */

export const TOOL_EXTRAS = {
  ifsc: {
    howTo: [
      'Choose a search: type an IFSC code, or pick a bank and enter the city or branch name.',
      'Tap Search. Results show the branch, address, MICR code and supported payment modes.',
      'Tap Copy to copy a code, or Share to send the details on WhatsApp.',
    ],
    official: { label: 'RBI – Bank-wise IFSC list', url: 'https://www.rbi.org.in/Scripts/IFSCMICRDetails.aspx', note: 'Reserve Bank of India publishes the official IFSC and MICR lists.' },
    safety: [
      'An IFSC code only identifies a branch. It is safe to share.',
      'Never share your OTP, UPI PIN, card PIN or net-banking password with anyone.',
      'For large transfers, confirm the IFSC with your bank or on your passbook first.',
    ],
    related: ['upi', 'pan', 'pin'],
  },
  pin: {
    howTo: [
      'Choose “By PIN Code” or “By City / Post Office”.',
      'Type the 6-digit PIN or the town name and tap Search.',
      'See every post office for that PIN, with district, state and delivery status.',
    ],
    official: { label: 'India Post – Find PIN code', url: 'https://www.indiapost.gov.in/', note: 'India Post is the official source for PIN codes and post offices.' },
    safety: [
      'India Post never asks you to pay a “redelivery fee” by SMS link. Such messages are scams.',
      'Write the full 6-digit PIN on parcels and online orders to avoid delays.',
    ],
    related: ['ifsc', 'pnr', 'voter'],
  },
  pan: {
    howTo: [
      'Type the 10-character PAN, for example ABCDE1234F.',
      'Tap Validate. The check runs only in your browser.',
      'See whether the format is correct and what each part of the PAN means.',
    ],
    official: { label: 'Income Tax e-Filing – Verify Your PAN', url: 'https://www.incometax.gov.in/iec/foportal/', note: 'Only the Income Tax Department can confirm that a PAN is genuine and active.' },
    safety: [
      'Share your PAN only where it is legally required, such as with banks, employers and tax filings.',
      'Do not post photos of your PAN card on social media.',
      'A correct format does not prove a PAN is real. Verify it on the official portal.',
    ],
    related: ['aadhar', 'ifsc', 'upi'],
  },
  upi: {
    howTo: [
      'Type the UPI ID, for example name@oksbi.',
      'Tap Verify to check the format and see which app or bank the handle belongs to.',
      'Before paying, always check the name shown in your own UPI app.',
    ],
    official: { label: 'NPCI – UPI', url: 'https://www.npci.org.in/what-we-do/upi/product-overview', note: 'NPCI runs UPI and publishes the list of live UPI apps.' },
    safety: [
      'You never need your UPI PIN to receive money. Anyone who asks for it is a scammer.',
      'Scanning a QR code is for paying, not receiving.',
      'Report fraud quickly on 1930 or at cybercrime.gov.in.',
    ],
    related: ['ifsc', 'pan', 'aadhar'],
  },
  pnr: {
    howTo: [
      'Find the 10-digit PNR at the top of your ticket or booking SMS.',
      'Type it and tap Check Status. The official Indian Railways page opens.',
      'Use the status codes table below to understand CNF, RAC, WL and more.',
    ],
    official: { label: 'Indian Railways – PNR Enquiry', url: 'https://www.indianrail.gov.in/enquiry/PNR/PnrEnquiry.html', note: 'PNR status comes directly from the Indian Railways reservation system.' },
    safety: [
      'Book tickets only on IRCTC or authorised agents. Avoid “confirmed ticket” offers on social media.',
      'Railway staff will never ask for your OTP or bank details on a call.',
    ],
    related: ['pin', 'aadhar', 'jobs'],
  },
  jobs: {
    howTo: [
      'Tap a filter chip (UPSC, SSC, Railways…) to narrow the list.',
      'Open the official recruitment website and read the full notification PDF.',
      'Apply only on that official website before the last date.',
    ],
    official: { label: 'Employment News (Govt of India)', url: 'https://www.employmentnews.gov.in/', note: 'The weekly official source for central government vacancies.' },
    safety: [
      'No genuine government body takes money to “guarantee” a job.',
      'Avoid job offers on WhatsApp or Telegram that ask for a deposit.',
      'Official sites usually end in .gov.in or .nic.in. Check the address bar.',
    ],
    related: ['sarkari', 'voter', 'aadhar'],
  },
  sarkari: {
    howTo: [
      'Tap a filter chip to find your exam body or board.',
      'Open the official website and go to its Results or Admit Card section.',
      'Enter your roll or registration number and date of birth.',
    ],
    official: { label: 'results.gov.in – Official results portal', url: 'https://results.gov.in/', note: 'Government of India portal that links to official exam and board results.' },
    safety: [
      'Never pay anyone to “see” or “change” your result.',
      'Around result dates, fake links spread quickly. Use only official websites.',
    ],
    related: ['jobs', 'aadhar', 'voter'],
  },
  ration: {
    howTo: [
      'Read the card types to see which one applies to your family.',
      'Pick your state from the dropdown and open its food department portal.',
      'Use the portal to check card details, application status or apply.',
    ],
    official: { label: 'NFSA – National Food Security portal', url: 'https://nfsa.gov.in/', note: 'Central portal for the National Food Security Act and One Nation One Ration Card.' },
    safety: [
      'Applying for a ration card on the official portal is free. Beware of agents who charge extra.',
      'Do not share your ration card number or Aadhaar OTP with strangers.',
    ],
    related: ['aadhar', 'voter', 'pin'],
  },
  voter: {
    howTo: [
      'Tap a filter chip: Register, Search, Download or Correct.',
      'Open the official Election Commission service.',
      'Sign in with your mobile number and follow the steps on that site.',
    ],
    official: { label: 'ECI Voters’ Service Portal', url: 'https://voters.eci.gov.in/', note: 'Official Election Commission portal for all voter services.' },
    safety: [
      'Voter services on the ECI portal are free.',
      'Never share your OTP with anyone who calls about your voter ID.',
    ],
    related: ['aadhar', 'ration', 'pan'],
  },
  aadhar: {
    howTo: [
      'Tap a filter chip: Download, Update, Security or Help.',
      'Open the official UIDAI service.',
      'Log in with your Aadhaar number and the OTP sent to your registered mobile.',
    ],
    official: { label: 'myAadhaar – UIDAI', url: 'https://myaadhaar.uidai.gov.in/', note: 'UIDAI’s official portal for online Aadhaar services.' },
    safety: [
      'Never share an Aadhaar OTP with anyone.',
      'Use a masked Aadhaar or a Virtual ID when you need to share a copy.',
      'Lock your biometrics when you are not using them.',
    ],
    related: ['pan', 'voter', 'ration'],
  },
}

export const HOME_FAQS = [
  { q: 'Is JanSuvidhaStudio a government website?', a: 'No. It is a free, independent website. For services that only a government body can provide, we link you to the official portal.' },
  { q: 'Do I need to sign up or pay?', a: 'No. Every tool is free and works without an account.' },
  { q: 'Is my data safe?', a: 'PAN and UPI checks run inside your browser. We do not save what you search, and we never ask for OTPs, PINs or passwords.' },
  { q: 'Where does the information come from?', a: 'IFSC data comes from an open dataset based on Reserve Bank of India lists, PIN code data comes from the India Post directory, and our guides are based on official government sources. Each page names its source.' },
]
