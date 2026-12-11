import { SITE_NAME, SITE_URL, CONTACT_EMAIL } from '../routes.js'

/**
 * Text for the About / Contact / Privacy / Terms / Disclaimer pages.
 * Shape: { heading, updated?, sections:[{ h?, p?:[p], list?:[item] }] }
 * Any occurrence of CONTACT_EMAIL inside text is rendered as a mailto link.
 */

const LAST_UPDATED = '11 December 2026'

export const INFO_PAGES = {
  about: {
    heading: `About ${SITE_NAME}`,
    sections: [
      { p: [
        `${SITE_NAME} is a free website that brings together small tools and plain-language guides for everyday Indian paperwork. You can find bank IFSC and PIN codes, check the format of a PAN or UPI ID, and reach the official government websites for railway enquiries, jobs, exam results, ration cards, voter ID and Aadhaar.`,
      ]},
      { h: 'Who runs this site', p: [
        `${SITE_NAME} is part of MantrikaTech Solutions (mantrikatech.com). It is run by Neeraj, an independent full-stack developer in Meerut, India. It is a private project. It is not run by, or connected to, any government department.`,
      ]},
      { h: 'Why it was built', p: [
        'Simple information, such as a branch IFSC code or the right form to correct a voter ID, is often spread across many websites. Some of those sites are full of pop-ups or are hard to trust. This site keeps the tools fast and free, and points you to the official source whenever an official service exists.',
      ]},
      { h: 'Where the information comes from', list: [
        'IFSC and MICR codes: the open IFSC dataset maintained by Razorpay, compiled from Reserve Bank of India publications.',
        'PIN codes and post offices: the public PostalPincode API, based on the India Post directory.',
        'Guides on PAN, UPI, railways, ration cards, voter ID and Aadhaar: written by us from information published by the relevant government bodies. Each page names its source.',
      ]},
      { h: 'How we keep it accurate', p: [
        `We check links and guides from time to time against the official websites. Rules and websites change, so always confirm important details at the official source. If you find a mistake, please tell us at ${CONTACT_EMAIL}.`,
      ]},
    ],
  },

  contact: {
    heading: 'Contact Us',
    sections: [
      { p: [
        `The best way to reach us is by email: ${CONTACT_EMAIL}. We usually reply within a few working days.`,
      ]},
      { h: 'Please write to us about', list: [
        'Wrong or outdated information, such as an IFSC code, a PIN code or a broken link.',
        'A copyright or trademark concern. See the Disclaimer & Copyright page for what to include.',
        'Privacy questions or requests about your data.',
        'Suggestions for new tools or guides.',
      ]},
      { h: 'What we cannot help with', p: [
        'We are not a government office, bank or railway. We cannot check your application, change your records, issue documents or fix a payment. For those, please contact the official department or your bank directly.',
        'Please do not send us your Aadhaar number, PAN, bank account details, OTPs or passwords.',
      ]},
    ],
  },

  privacy: {
    heading: 'Privacy Policy',
    updated: LAST_UPDATED,
    sections: [
      { p: [
        `This policy explains what information ${SITE_NAME} (${SITE_URL}) collects and how it is used. By using the site you agree to this policy.`,
      ]},
      { h: 'Information you type into the tools', list: [
        'PAN and UPI checks run entirely in your browser. What you type is not sent to our server or stored.',
        'IFSC lookups by code, and PIN code or post office searches, are sent to our server, which asks a public data provider (Razorpay IFSC or PostalPincode) for the result. We do not keep these searches.',
        'The help chat sends your messages to Google’s Gemini API to generate a reply. Do not type personal details in the chat. We do not store chat conversations on our server.',
      ]},
      { h: 'Information stored on your device', p: [
        'We save your light/dark theme choice in your browser’s local storage. It never leaves your device.',
      ]},
      { h: 'Server logs', p: [
        'Like most websites, our hosting provider automatically records basic technical information such as IP address, browser type, pages visited and time of visit. These logs are used for security and to fix problems.',
      ]},
      { h: 'Advertising and cookies', list: [
        'We may show ads served by Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.',
        'Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet.',
        'You can opt out of personalised advertising by visiting Google’s Ads Settings (adssettings.google.com). You can also opt out of some third-party vendors’ use of cookies for personalised advertising at www.aboutads.info.',
        'Learn more about how Google uses data from sites that use its services at policies.google.com/technologies/partner-sites.',
      ]},
      { h: 'Links to other websites', p: [
        'Many pages link to official government and bank websites. Those websites have their own privacy policies, and we are not responsible for them.',
      ]},
      { h: 'Children', p: [
        'This site is meant for a general audience. We do not knowingly collect personal information from children.',
      ]},
      { h: 'Your choices and contact', p: [
        `You can clear cookies and local storage in your browser settings at any time. For any privacy question or request, email ${CONTACT_EMAIL}.`,
      ]},
      { h: 'Changes to this policy', p: [
        'We may update this policy. The date at the top shows when it last changed.',
      ]},
    ],
  },

  terms: {
    heading: 'Terms of Use',
    updated: LAST_UPDATED,
    sections: [
      { p: [
        `By using ${SITE_NAME} you agree to these terms. If you do not agree, please do not use the site.`,
      ]},
      { h: 'Information only', p: [
        'The tools and guides are free and give general information only. They are not legal, financial or official advice. Codes, rules and websites change, so always confirm important details with your bank or the official government source before you act.',
      ]},
      { h: 'No warranty', p: [
        'The site is provided “as is”. We try to keep it accurate and available but do not guarantee that it is complete, current or free of errors. To the extent the law allows, we are not liable for any loss caused by relying on the site.',
      ]},
      { h: 'Acceptable use', list: [
        'Do not try to disrupt the site, overload it with automated requests, or bypass its security.',
        'Do not copy the site’s original text or design in bulk and publish it as your own.',
        'Do not use the site for any unlawful purpose.',
      ]},
      { h: 'External links', p: [
        'Links to other websites are provided for convenience. We do not control those websites and are not responsible for their content or services.',
      ]},
      { h: 'Changes and governing law', p: [
        `We may change these terms at any time; the date at the top shows the latest version. These terms are governed by the laws of India. Questions: ${CONTACT_EMAIL}.`,
      ]},
    ],
  },

  disclaimer: {
    heading: 'Disclaimer & Copyright',
    updated: LAST_UPDATED,
    sections: [
      { h: 'Not a government website', p: [
        `${SITE_NAME} is a private, independent website. It is not owned by, affiliated with, or endorsed by the Government of India, any state government, UIDAI, the Election Commission of India, the Income Tax Department, Indian Railways, IRCTC, India Post, NPCI, the Reserve Bank of India or any bank.`,
        'We do not provide any government service ourselves. Where an official online service exists, we link to it so you can use it directly. Official services are free or charge only the fee set by the department, so be careful of anyone who asks for extra money.',
      ]},
      { h: 'Accuracy', p: [
        'Information on this site is collected from public sources and written in our own words. It may be incomplete or out of date. Always confirm with the official source before making a payment, applying or travelling.',
      ]},
      { h: 'Trademarks', p: [
        'Names of government bodies, banks, payment apps and other organisations are used only to identify them and to describe their public services. All trademarks and logos belong to their respective owners. We do not use official emblems or logos.',
      ]},
      { h: 'Our copyright', p: [
        `The text, guides and design of ${SITE_NAME} are original work and are © MantrikaTech Solutions. You may link to any page. Please do not republish our text in bulk without permission.`,
        'Data facts such as IFSC codes and PIN codes are public information, and they come from the sources named on each page and on our About page.',
      ]},
      { h: 'Report a copyright concern', p: [
        `If you believe something on this site infringes your copyright or trademark, email ${CONTACT_EMAIL} with: (1) your name and contact details, (2) the page URL on our site, (3) a description of your work or mark, with a link to the original if possible, and (4) a statement that the information in your notice is accurate. We will review every notice and remove or fix content that infringes.`,
      ]},
    ],
  },
}
