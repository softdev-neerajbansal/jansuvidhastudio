/**
 * Original explanatory text shown under each tool, and pre-rendered into
 * the static HTML of each page. Written for this site — do not paste text
 * from other websites here. Facts should be checkable on the official
 * source named in each section.
 *
 * Shape: { heading, intro:[p], sections:[{ h, p?:[p], list?:[item] }], faqs:[{ q, a }], source }
 */

export const GUIDES = {
  ifsc: {
    heading: 'How IFSC codes work',
    intro: [
      'An IFSC (Indian Financial System Code) is an 11-character code that identifies one bank branch. You need it when you send money by NEFT, RTGS or IMPS to an account you have not used before, so the payment reaches the right branch.',
    ],
    sections: [
      { h: 'Reading an IFSC code', list: [
        'Characters 1–4 are letters that stand for the bank (for example, SBIN is State Bank of India).',
        'Character 5 is always the digit 0. It is kept free for future use.',
        'Characters 6–11 identify the branch. They can be letters or numbers.',
      ]},
      { h: 'IFSC and MICR are different', p: [
        'The MICR code is a 9-digit number printed along the bottom of a cheque. Cheque-clearing systems use it, while online transfers use the IFSC. A branch usually has both, and this tool shows the MICR code when it is available.',
      ]},
      { h: 'Where else to find your IFSC', list: [
        'The first page of your passbook or the top of your cheque leaf.',
        'Your bank’s mobile app or net banking, under account details.',
        'The list of branches the Reserve Bank of India publishes on its website.',
      ]},
    ],
    faqs: [
      { q: 'Do all branches of a bank share one IFSC?', a: 'No. Every branch that takes part in NEFT or RTGS has its own IFSC, so two branches of the same bank in the same city have different codes.' },
      { q: 'Can an IFSC code change?', a: 'Yes. When banks merge, or a branch is moved or closed, the old codes can be replaced. If a transfer is rejected, confirm the current code with your bank.' },
      { q: 'Is it safe to share my IFSC?', a: 'Yes. An IFSC only identifies a branch, and it is public information. Never share your OTP, UPI PIN, card PIN or net banking password.' },
    ],
    source: 'Branch data comes from the open IFSC dataset maintained by Razorpay, which is compiled from Reserve Bank of India publications. Always confirm with your bank before a large transfer.',
  },

  pin: {
    heading: 'Understanding Indian PIN codes',
    intro: [
      'A PIN (Postal Index Number) is the 6-digit code India Post uses to sort and deliver mail. PIN codes were introduced on 15 August 1972. Writing the correct PIN on a letter, parcel or online order helps it reach the right post office quickly.',
    ],
    sections: [
      { h: 'What the six digits mean', list: [
        'The 1st digit shows the postal region. Digits 1 to 8 cover regions of the country, and 9 is used by the Army Postal Service.',
        'The first 2 digits together point to a sub-region or postal circle.',
        'The first 3 digits identify the sorting district.',
        'The last 3 digits identify the delivery post office.',
      ]},
      { h: 'Head, sub and branch post offices', p: [
        'One PIN code can cover several post offices. A head office handles accounts for a large area, sub offices serve towns and city neighbourhoods, and branch offices mostly serve villages. The “delivery” field in the results tells you whether an office delivers mail.',
      ]},
      { h: 'Tips for searching', list: [
        'Searching by area name works best with the local spelling. Try a shorter word if you get no result.',
        'If a village is not listed, search for the nearest town or the tehsil name.',
      ]},
    ],
    faqs: [
      { q: 'Can two places share the same PIN code?', a: 'Yes. Several neighbouring villages or localities often share one PIN because they are served by the same delivery office.' },
      { q: 'Is PIN code the same as a ZIP code?', a: 'They do the same job. “ZIP code” is the name used in the United States, while India uses “PIN code”.' },
      { q: 'Where does this data come from?', a: 'Results are fetched live from a public API that republishes India Post’s post office directory.' },
    ],
    source: 'Post office data is fetched from the public PostalPincode API, which is based on the India Post directory.',
  },

  pan: {
    heading: 'What your PAN number says',
    intro: [
      'A PAN (Permanent Account Number) is a 10-character ID issued by the Income Tax Department. Its structure follows fixed rules, so a typing mistake can often be caught just by checking the format, before you submit a form.',
      'This tool only checks the format. It does not connect to any government database and cannot tell you whether a PAN has actually been issued, or to whom. Your input stays in your browser.',
    ],
    sections: [
      { h: 'The 10 characters', list: [
        'Characters 1–3 are letters from a series (AAA to ZZZ).',
        'Character 4 shows the type of holder: P for an individual, C for a company, H for a Hindu Undivided Family, F for a firm, T for a trust, and so on.',
        'Character 5 is usually the first letter of the holder’s surname (for individuals) or name (for others).',
        'Characters 6–9 are four digits.',
        'Character 10 is a check letter.',
      ]},
      { h: 'How to verify a PAN officially', p: [
        'To confirm that a PAN is valid and active, use the “Verify Your PAN” service on the Income Tax Department’s e-filing portal (incometax.gov.in). You can also check there whether a PAN is linked to an Aadhaar number.',
      ]},
    ],
    faqs: [
      { q: 'My PAN passed this check. Does that mean it is genuine?', a: 'No. It only means the number is written in the correct pattern. Only the Income Tax Department can confirm that a PAN exists.' },
      { q: 'Is my PAN sent anywhere?', a: 'No. The check runs entirely in your browser, and nothing you type is saved or sent to our server.' },
      { q: 'Can one person have two PANs?', a: 'No. Holding more than one PAN is not allowed. If you have two by mistake, apply to surrender the extra one.' },
    ],
    source: 'Format rules are based on public information from the Income Tax Department.',
  },

  upi: {
    heading: 'How UPI IDs work',
    intro: [
      'A UPI ID (also called a VPA, or Virtual Payment Address) looks like name@handle. The part after the @ is the handle. It tells you which app or bank issued the ID. UPI is run by NPCI (National Payments Corporation of India).',
      'This tool checks that a UPI ID is written correctly and recognises common handles. It cannot tell you whether the ID exists or who owns it. Your UPI app shows the registered name before you pay, so always read it.',
    ],
    sections: [
      { h: 'Paying safely with UPI', list: [
        'You never need to enter your UPI PIN to receive money. If someone asks you to enter your PIN to “receive” a payment, it is a scam.',
        'Before paying, check that the name shown in your app matches the person or shop you expect.',
        'Be careful with QR codes and “collect requests” from strangers. Scanning a QR code is usually for paying, not for receiving.',
        'Never share your UPI PIN or an OTP with anyone, including people who say they are from a bank or customer care.',
      ]},
      { h: 'If something goes wrong', p: [
        'Report a fraudulent transaction quickly in your UPI app and to your bank. You can also report cyber fraud by calling the national helpline 1930 or at cybercrime.gov.in.',
      ]},
    ],
    faqs: [
      { q: 'Can one bank account have several UPI IDs?', a: 'Yes. Each UPI app can create its own ID for the same bank account, so you may have different handles in different apps.' },
      { q: 'Why is my handle shown as unknown?', a: 'New handles are added often, and this tool only knows the common ones. An unknown handle can still be valid, so check the name in your UPI app.' },
    ],
    source: 'Handle names reflect publicly known app/bank handles. App and bank names belong to their respective owners.',
  },

  pnr: {
    heading: 'Understanding your PNR status',
    intro: [
      'A PNR (Passenger Name Record) is the 10-digit number on every Indian Railways ticket. It links to your journey details and the booking status of each passenger. On an e-ticket it appears near the top of the page.',
      'This page does not fetch PNR data itself. It sends you to the official Indian Railways enquiry website, where the status comes directly from the railway system.',
    ],
    sections: [
      { h: 'Common booking status codes', list: [
        'CNF – confirmed; a berth or seat is allotted.',
        'RAC – Reservation Against Cancellation; you can travel and may share a side berth until one is freed.',
        'WL / GNWL – general waiting list, which usually has the best chance of confirmation.',
        'PQWL / RLWL – pooled-quota or remote-location waiting list. These are usually harder to confirm.',
        'TQWL – Tatkal waiting list.',
        'CAN – cancelled.',
      ]},
      { h: 'When does status become final?', p: [
        'Final berth allotment happens when the reservation chart is prepared a few hours before departure. If a waitlisted e-ticket stays fully waitlisted after charting, it is cancelled automatically and the fare is refunded under railway rules.',
      ]},
    ],
    faqs: [
      { q: 'Where can I check PNR officially?', a: 'Use the Indian Railways enquiry site (indianrail.gov.in), the IRCTC website or app, or the railway enquiry number 139.' },
      { q: 'Why does my status show a number like WL 12/WL 5?', a: 'The first number is your waiting list position at booking. The second is your current position.' },
    ],
    source: 'Status codes are explained in our own words. For rules and refunds, refer to Indian Railways and IRCTC.',
  },

  jobs: {
    heading: 'Finding government jobs safely',
    intro: [
      'Government recruitment in India is run by bodies such as UPSC, SSC, the Railway Recruitment Boards, IBPS and the state public service commissions. Each one publishes its own notifications on its official website. The links on this page go directly to those official sites.',
    ],
    sections: [
      { h: 'Before you apply', list: [
        'Download and read the official notification (PDF) for eligibility, age limits, fees and important dates.',
        'Apply only on the website named in the notification. Most official sites end in .gov.in or .nic.in.',
        'Keep a copy of your application and fee receipt, and note your registration number.',
      ]},
      { h: 'Avoid recruitment scams', list: [
        'No genuine government body asks for money to “guarantee” a job.',
        'Be careful of offers sent through WhatsApp, Telegram or email that ask for a deposit or bank details.',
        'If a notice looks doubtful, check it on the recruiting body’s own website or in the official Employment News.',
      ]},
    ],
    faqs: [
      { q: 'Does this site post job notifications?', a: 'No. We list official recruitment websites so you can read notifications at the source. We do not take applications or fees.' },
      { q: 'Where are central government vacancies published?', a: 'In the weekly Employment News / Rozgar Samachar published by the Government of India, and on each recruiting body’s website. The National Career Service portal also lists jobs.' },
    ],
    source: 'All links point to official government or public-sector websites.',
  },

  sarkari: {
    heading: 'How to check government exam results',
    intro: [
      'Results, admit cards and answer keys for government exams are released by the body that conducted the exam. This page links to those official websites so you can check results at the source.',
    ],
    sections: [
      { h: 'What you will usually need', list: [
        'Your registration or roll number, from your application or admit card.',
        'Your date of birth or password, as set when you registered.',
      ]},
      { h: 'Answer keys and objections', p: [
        'Many exams first publish a provisional answer key and give candidates a few days to raise objections, often for a small fee per question. The final key and result come after those objections are reviewed.',
      ]},
      { h: 'Avoid fake result links', p: [
        'Around result dates, fake links and messages spread quickly. Prefer the official website of the exam body. Never pay anyone to “see” or “change” a result.',
      ]},
    ],
    faqs: [
      { q: 'What is normalisation?', a: 'When one exam is held in several shifts, some bodies adjust scores so that candidates are not helped or harmed by a shift being easier or harder. The exact method is explained in each exam’s notice.' },
      { q: 'Are board exam results (CBSE, state boards) also here?', a: 'Yes. We link the official result websites of CBSE and several state boards. Results are also released on government portals such as DigiLocker.' },
    ],
    source: 'All links point to official exam-conducting bodies or government portals.',
  },

  ration: {
    heading: 'Ration cards under the National Food Security Act',
    intro: [
      'Under the National Food Security Act, 2013 (NFSA), eligible households get food grains through the Public Distribution System (PDS). Ration cards are issued and managed by each state or union territory’s food department, so status checks and applications are done on the state portal.',
    ],
    sections: [
      { h: 'Card categories', list: [
        'Antyodaya Anna Yojana (AAY): for the poorest households. Entitled to 35 kg of food grain per household per month.',
        'Priority Household (PHH): entitled to 5 kg of food grain per person per month.',
        'States may also issue their own categories (such as APL or state-scheme cards) with different benefits.',
      ]},
      { h: 'One Nation One Ration Card', p: [
        'NFSA beneficiaries can collect their ration from any fair price shop in the country using biometric (Aadhaar-based) authentication. This is useful for migrant workers and families who have moved.',
      ]},
      { h: 'Checking status or applying', list: [
        'Open your state’s food department portal from the list on this page.',
        'Look for options like “Ration card details”, “Application status” or “Apply for new card”.',
        'Keep your ration card number, application number or Aadhaar-linked mobile number ready.',
      ]},
    ],
    faqs: [
      { q: 'Who decides eligibility?', a: 'Each state identifies eligible households using its own criteria within the NFSA framework. Contact your state food department or local supply office for details.' },
      { q: 'Is grain under NFSA free?', a: 'The Government of India currently provides NFSA food grains free of cost under the Pradhan Mantri Garib Kalyan Anna Yojana. Check the official nfsa.gov.in portal for the latest position.' },
    ],
    source: 'Based on the National Food Security Act, 2013 and information on nfsa.gov.in. Portal links go to official state food departments.',
  },

  voter: {
    heading: 'Voter registration and the forms explained',
    intro: [
      'The Election Commission of India (ECI) manages the electoral roll. You can register, search your name, correct details and download your digital voter ID (e-EPIC) on the official ECI voter portal or with the Voter Helpline app.',
    ],
    sections: [
      { h: 'Which form do I need?', list: [
        'Form 6 – register as a new voter.',
        'Form 6A – register as an overseas (NRI) voter.',
        'Form 7 – object to a name in the roll, or delete a name (for example, after a death or a move).',
        'Form 8 – correct details, shift your address, replace your EPIC card or mark yourself as a person with disability.',
      ]},
      { h: 'Who can register?', p: [
        'Any Indian citizen who is 18 years old on a qualifying date can register. The roll is updated around four qualifying dates each year: 1 January, 1 April, 1 July and 1 October. Young people can apply in advance once they turn 17.',
      ]},
    ],
    faqs: [
      { q: 'What is e-EPIC?', a: 'e-EPIC is a digital, downloadable version of your voter ID card. You can download it from the ECI voter portal using your EPIC number and the mobile number registered with it.' },
      { q: 'How do I find my polling booth?', a: 'Search your name on the ECI electoral search website. The result shows your polling station, or call the voter helpline 1950.' },
      { q: 'Which documents do I need to register?', a: 'A recent photo, proof of age (such as a birth certificate, Class 10 marksheet or passport) and proof of address (such as a utility bill, bank passbook or passport). The form lists all accepted documents.' },
      { q: 'How do I track my application?', a: 'Use the reference number you received after applying to track the status on the ECI voter portal.' },
    ],
    source: 'Based on information from the Election Commission of India. All service links go to official ECI websites.',
  },

  aadhar: {
    heading: 'Using Aadhaar services safely',
    intro: [
      'Aadhaar is a 12-digit identity number issued by UIDAI (Unique Identification Authority of India). Most services, such as downloading e-Aadhaar, updating your address or locking biometrics, are available on the official myAadhaar portal using an OTP sent to your registered mobile number.',
    ],
    sections: [
      { h: 'Useful Aadhaar options', list: [
        'Masked Aadhaar: a downloadable copy that shows only the last 4 digits of your number. It is useful when you need to share a copy.',
        'Virtual ID (VID): a 16-digit temporary number you can use in place of your Aadhaar number for authentication.',
        'Biometric lock: stops anyone from using your fingerprints or iris for authentication until you unlock it.',
        'e-Aadhaar: a password-protected PDF that UIDAI says is as valid as the printed letter.',
      ]},
      { h: 'Keep your Aadhaar safe', list: [
        'Never share OTPs received from UIDAI.',
        'Download Aadhaar only from official UIDAI websites or the mAadhaar app.',
        'Check your authentication history on myAadhaar if you suspect misuse, and call 1947 for help.',
      ]},
    ],
    faqs: [
      { q: 'Can I update my address online?', a: 'Yes. You can update your address online on myAadhaar with a valid proof of address. Name, date of birth, gender, photo and biometric changes usually need a visit to an Aadhaar enrolment or update centre.' },
      { q: 'What is the PVC Aadhaar card?', a: 'It is a wallet-sized plastic card you can order from UIDAI for a small fee. It is delivered by post.' },
    ],
    source: 'Based on information published by UIDAI. All links go to official UIDAI websites.',
  },
}
