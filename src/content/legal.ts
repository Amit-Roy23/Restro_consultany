import { siteConfig } from "@/config/site";

/**
 * Terms of Use and Privacy Policy (India — Digital Personal Data Protection
 * Act, 2023, the DPDP Rules, 2025 and the Information Technology Act, 2000).
 *
 * Kept in English, the language of record. Update `LEGAL_UPDATED` whenever
 * the text changes, and have it reviewed by your legal adviser.
 */

export const LEGAL_UPDATED = "9 December 2026";

const { email, phone } = siteConfig.contact;
const name = siteConfig.name;

/** Paragraph strings; a line starting with "• " renders as a list item. */
export type LegalSection = { id: string; title: string; body: string[] };

export type LegalDoc = {
  title: string;
  summary: string;
  highlights: { title: string; body: string }[];
  sections: LegalSection[];
};

export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  summary: `How ${name} collects, uses and protects your personal data, and the rights you have under India's Digital Personal Data Protection Act, 2023 (DPDP Act).`,
  highlights: [
    {
      title: "Only what we need",
      body: "Your name, contact details and project information — nothing more.",
    },
    {
      title: "Never sold",
      body: "We do not sell, rent or trade your personal data. Ever.",
    },
    {
      title: "Your data, your control",
      body: "Ask to see, correct or erase your data, or withdraw consent, at any time.",
    },
  ],
  sections: [
    {
      id: "who-we-are",
      title: "1. Who we are",
      body: [
        `${name} ("Resto", "we", "us") provides food & beverage consultancy for restaurants, cafés, hotels, banquets and cloud kitchens. For the personal data described here, we are the "Data Fiduciary" under the Digital Personal Data Protection Act, 2023 ("DPDP Act").`,
        `You can reach us at ${email} or ${phone}.`,
      ],
    },
    {
      id: "what-we-collect",
      title: "2. Personal data we collect",
      body: [
        "We collect personal data only when you give it to us — for example when you send an enquiry, book a consultation, message us on WhatsApp, email us or call us:",
        "• Identity and contact details: name, phone number, email address, city.",
        "• Project details: the type of business you are planning (restaurant, café, cloud kitchen, hotel), budget range, location and any information you choose to share in your message.",
        "• Business listing details, if you use our Buy & Sell service: details of the business, property or equipment you want to buy or sell.",
        "• Communication records: the messages, emails and call notes exchanged with you.",
        "We do not ask for, and ask you not to send us, sensitive information such as bank passwords, card numbers, Aadhaar numbers or health information through this website.",
        "This website does not use advertising or tracking cookies and does not run third-party analytics. It stores two small items in your own browser — your chosen language (localStorage) and whether the opening animation has played (sessionStorage). These never leave your device and you can clear them at any time from your browser settings. Our hosting provider keeps standard technical server logs (such as IP address, browser type and time of request) for security and to keep the site running.",
      ],
    },
    {
      id: "how-forms-work",
      title: "3. How our enquiry forms work",
      body: [
        "Our enquiry and consultation forms do not store your answers on our website. When you press send, your answers open in your own email app or WhatsApp, and nothing is sent until you send that message yourself. The data then reaches us by email or WhatsApp.",
      ],
    },
    {
      id: "purposes",
      title: "4. Why we use your data (purposes)",
      body: [
        "We use your personal data only for the purposes for which you gave it:",
        "• To reply to your enquiry and arrange a consultation.",
        "• To prepare proposals, estimates and project plans you ask for.",
        "• To deliver our consultancy services, including our 6 months of free post-launch handholding support.",
        "• To connect buyers and sellers when you use our Buy & Sell service, only with your consent.",
        "• To send you updates about your project. We will send promotional messages only if you have agreed to receive them, and you can opt out at any time.",
        "• To meet legal obligations, such as keeping invoices and tax records, and to respond to lawful requests from authorities.",
      ],
    },
    {
      id: "consent",
      title: "5. Consent and its withdrawal",
      body: [
        "By contacting us and sharing your details, you consent to our processing them for the purposes above. Your consent is free, specific, informed and limited to those purposes. Where the DPDP Act allows processing for a 'legitimate use' (for example, information you voluntarily give us for a specific purpose, or to comply with law), we may rely on that instead.",
        `You can withdraw your consent at any time — as easily as you gave it — by writing to ${email} or messaging us on WhatsApp at ${phone}. Once you withdraw, we will stop processing your data within a reasonable time, unless the law requires us to keep it. Withdrawal does not affect anything we did lawfully before it, and we may not be able to continue a service that depends on that data.`,
      ],
    },
    {
      id: "sharing",
      title: "6. Who we share it with",
      body: [
        "We never sell your personal data. We share it only where needed to serve you:",
        "• Service providers (Data Processors) who help us run our business — for example our website host, and email and messaging providers such as Google (Gmail) and Meta (WhatsApp). They may process data only on our instructions.",
        "• Our consultants, architects or partner vendors working on your project — only the details they need, and only with your knowledge.",
        "• Buyers or sellers on our Buy & Sell service — only after you agree.",
        "• Government authorities or courts, where the law requires it.",
        "Some providers may store data on servers outside India. We transfer data abroad only as permitted under the DPDP Act and any restrictions notified by the Government of India.",
      ],
    },
    {
      id: "retention",
      title: "7. How long we keep it",
      body: [
        "We keep your personal data only as long as needed for the purpose you gave it for — usually for the length of the enquiry or project and its support period — and then erase it, unless a law requires us to keep it longer (for example, accounting and tax records). Enquiries that do not turn into a project are erased within 3 years of our last contact with you, or sooner if you ask.",
      ],
    },
    {
      id: "security",
      title: "8. How we protect it",
      body: [
        "We take reasonable security safeguards to protect your personal data against unauthorised access, misuse, loss and breach — including access limited to people who need it, secure accounts with two-step verification, and encrypted (HTTPS) connections to this website.",
        "If a personal data breach occurs, we will inform the Data Protection Board of India and the people affected, as required by the DPDP Act and its rules.",
      ],
    },
    {
      id: "your-rights",
      title: "9. Your rights",
      body: [
        "Under the DPDP Act, you have the right to:",
        "• Access — get a summary of the personal data we hold about you and how we use it, and who we have shared it with.",
        "• Correction and erasure — have inaccurate or incomplete data corrected, completed or updated, and have data erased when it is no longer needed.",
        "• Withdraw consent — at any time, as described above.",
        "• Grievance redressal — have your complaint about our handling of your data answered.",
        "• Nominate — name another person to exercise your rights if you die or become unable to.",
        `To use any of these rights, write to ${email} with the subject "Data request". We may need to confirm your identity first. We will respond within 30 days.`,
        "You also have duties under the DPDP Act: please give us accurate information, and do not file false or frivolous complaints.",
      ],
    },
    {
      id: "children",
      title: "10. Children's data",
      body: [
        "Our services are meant for adults planning a business. We do not knowingly collect personal data of anyone under 18. If you are under 18, please ask a parent or guardian to contact us. If we learn we have received a child's data without verifiable parental consent, we will erase it.",
      ],
    },
    {
      id: "grievance",
      title: "11. Grievance Officer and complaints",
      body: [
        `If you have a question or complaint about your personal data, contact our Grievance Officer at ${email} (subject: "Grievance — personal data") or ${phone}. We will acknowledge your complaint within 48 hours and resolve it within 30 days.`,
        "If you are not satisfied with our response, you may complain to the Data Protection Board of India, after first using our grievance process.",
      ],
    },
    {
      id: "changes",
      title: "12. Changes to this policy",
      body: [
        "We may update this policy from time to time. The date at the top shows when it was last changed. If a change materially affects how we use data you have already given us, we will let you know and, where needed, ask for your consent again.",
      ],
    },
  ],
};

export const termsOfUse: LegalDoc = {
  title: "Terms of Use",
  summary: `The terms for using the ${name} website and for enquiring about our services.`,
  highlights: [
    {
      title: "Free to browse",
      body: "Using the website and sending an enquiry is free and creates no obligation.",
    },
    {
      title: "Written agreement",
      body: "Paid work always starts with a written proposal or agreement you sign.",
    },
    {
      title: "6 months support",
      body: "Every full set-up project includes 6 months of free handholding after launch.",
    },
  ],
  sections: [
    {
      id: "acceptance",
      title: "1. About these terms",
      body: [
        `These Terms of Use apply to your use of this website, operated by ${name} ("Resto", "we", "us"). By using the website, you agree to these terms and to our Privacy Policy. If you do not agree, please do not use the website.`,
      ],
    },
    {
      id: "information",
      title: "2. Information on this website",
      body: [
        "The content on this website — including descriptions of services, project examples, costs, timelines and statistics — is general information to help you understand what we do. It is not professional, legal, financial or tax advice for your specific situation, and it is not an offer that can be accepted.",
        "Costs, budgets and timelines for any project depend on its location, size, specifications and market conditions. Figures on the website are indicative only. Plans shown as 'Price on request' are quoted individually.",
        "We try to keep the website accurate and up to date, but we do not guarantee that it is complete, current or free of errors.",
      ],
    },
    {
      id: "services",
      title: "3. Our services and agreements",
      body: [
        "Sending an enquiry or booking a free consultation does not create a contract. Any paid engagement begins only when both sides sign a written proposal, quotation or agreement. That document will set out the scope of work, fees, payment schedule, deliverables and timelines, and it takes priority over anything on this website.",
        "We provide consultancy and advisory services. Final business decisions, investments, statutory approvals and the day-to-day running of your business remain your responsibility. We do not guarantee any particular level of sales, profit or business success, which depend on many factors outside our control.",
      ],
    },
    {
      id: "support",
      title: "4. 6 months free handholding support",
      body: [
        "For full restaurant, café, cloud kitchen or hotel F&B set-up projects, we provide 6 months of free handholding support from the date of handover (launch). This covers remote and on-call guidance on operations, SOPs, kitchen and service workflows, staff issues, menu and costing reviews, as described in your project agreement.",
        "Support does not include new design work, construction, purchases, travel outside the project city or additional manpower, which can be quoted separately. The exact scope is confirmed in your project agreement.",
      ],
    },
    {
      id: "licensing",
      title: "5. Licensing and compliance assistance",
      body: [
        "Where we help with licences and registrations (for example FSSAI, trade licence, GST, fire NOC or health trade licence), we prepare and guide the application. Approvals are granted by the relevant government authorities, and we cannot guarantee their outcome or timing. Government fees are payable separately.",
      ],
    },
    {
      id: "buy-sell",
      title: "6. Buy & Sell and business listings",
      body: [
        "Our Buy & Sell service helps connect people who want to buy or sell restaurant businesses, equipment or related assets. We are not a party to any transaction between buyers and sellers. Please make your own checks (due diligence), take professional advice and verify all documents before you pay or sign anything. Listings must be accurate and lawful; we may refuse or remove any listing.",
      ],
    },
    {
      id: "use",
      title: "7. Acceptable use",
      body: [
        "You agree not to misuse the website — for example by attempting to gain unauthorised access, introducing malware, scraping content in bulk, sending spam or unlawful content, or impersonating someone else.",
      ],
    },
    {
      id: "ip",
      title: "8. Intellectual property",
      body: [
        `The Resto name and logo, website design, text, photographs, videos and other content belong to ${name} or are used with permission from their owners (including our clients and brand partners, whose names and logos remain theirs). You may view and share pages for personal, non-commercial use, but may not copy, reproduce or reuse the content commercially without our written permission.`,
        "Reports, layouts, SOPs and other documents prepared for a client are licensed for use in that client's own business, as set out in the project agreement.",
      ],
    },
    {
      id: "third-party",
      title: "9. Links to other websites",
      body: [
        "The website links to other services such as WhatsApp, Instagram and Facebook. We are not responsible for their content or privacy practices; their own terms apply.",
      ],
    },
    {
      id: "liability",
      title: "10. Limitation of liability",
      body: [
        "The website is provided 'as is'. To the extent permitted by law, we are not liable for any indirect or consequential loss arising from use of the website or reliance on its general content. Our liability for paid services is set out in the relevant project agreement. Nothing in these terms limits any liability that cannot be limited under Indian law.",
      ],
    },
    {
      id: "privacy",
      title: "11. Privacy",
      body: [
        "Our Privacy Policy explains how we handle your personal data in line with the Digital Personal Data Protection Act, 2023.",
      ],
    },
    {
      id: "law",
      title: "12. Governing law",
      body: [
        "These terms are governed by the laws of India. Subject to any dispute-resolution clause in a project agreement, the courts at Kolkata, West Bengal have jurisdiction.",
      ],
    },
    {
      id: "contact",
      title: "13. Changes and contact",
      body: [
        `We may update these terms from time to time; the date at the top shows the latest version. Questions? Write to ${email} or call ${phone}.`,
      ],
    },
  ],
};
