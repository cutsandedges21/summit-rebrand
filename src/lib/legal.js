// The Privacy Policy and the Terms, in English. The French is in lib/legal-fr.js,
// section for section, and has to change with this file: a Québec client must be
// offered the Terms in French before signing.
//
// This text commits the business to things, so tidying it is a change of
// substance, not of style. If a clause reads wrong, raise it; do not quietly
// rewrite it here. What the Terms say about price, payment, ownership, rounds of
// changes, refunds and notice is also said in lib/plans.js, lib/process.js and
// lib/faq.js, so change them together.
//
// The privacy policy describes what this site really does: no cookies, no
// analytics, fonts from Google. Adding any tracker makes it untrue, and Law 25
// then asks for a consent banner that is off by default.
import { EMAIL, FOUNDER } from './brand.js'
import { BRANDING_TERMS, PACKAGES } from './branding.js'
import { PRIVACY_SECTIONS_FR, TERMS_SECTIONS_FR } from './legal-fr.js'
import { PLANS } from './plans.js'

// By id, not by position: the order of the plans is the pricing page's business.
const plan = (id) => PLANS.en.find((p) => p.id === id)
const SETUP = plan('setup')
const EXPRESS = plan('express')
const NO_SETUP = plan('no-setup')
const GROWTH = plan('growth')
const [REFRESH, FULL, BUNDLE] = PACKAGES.en
const BRANDING = BRANDING_TERMS.en

export const PRIVACY_SECTIONS = [
  {
    h: 'Person Responsible for Personal Information',
    body: [
      `${FOUNDER.name}, founder of Mossimo Studio, is the person responsible for the protection of personal information under Quebec's Law 25. For any question, request, or complaint about your personal information, write to ${FOUNDER.email}.`,
    ],
  },
  {
    h: 'Information We Collect',
    body: [
      'When you reach out to us by email or on Instagram, we collect the details you choose to share — typically your name, contact details, business name, and anything you tell us about your project. If you become a client, we also keep what we need to build your site and bill you.',
      'When you visit our website, our hosting provider receives basic technical information, such as your IP address, your browser type, and the page requested. It is needed to deliver the page and keep the site secure. We do not use it to identify you or build a profile of you.',
    ],
  },
  {
    h: 'How We Use Your Information',
    list: [
      'Respond to your inquiries and provide quotes',
      'Design, build, host, and maintain your website',
      'Communicate with you about your project and account',
      'Improve our website, services, and marketing',
      'Meet legal, tax, and accounting obligations',
    ],
  },
  {
    h: 'Cookies & Analytics',
    body: [
      'This website does not set any cookies, and it does not use analytics, advertising, or tracking tools. That is why you do not see a cookie banner here.',
      'If we ever add a tool that tracks visits, it will be off by default and will only run if you agree to it first. We will update this policy before that happens.',
      'Our fonts are loaded from Google Fonts. When a page opens, your browser sends Google your IP address and browser type so the fonts can be delivered.',
    ],
  },
  {
    h: 'How We Share Information',
    body: [
      'We do not sell your personal information. We share it only with service providers who help us operate — such as hosting, fonts, email, and payment processors — and only as needed to deliver our services. We may also disclose information when required by law.',
      'Some of these providers store or process information outside Québec, including in the United States.',
    ],
  },
  {
    h: 'Data Retention',
    body: [
      'We keep your information for as long as needed to provide our services and meet legal obligations. When it is no longer required, we delete or anonymize it.',
    ],
  },
  {
    h: 'Data Security',
    body: [
      'We take reasonable measures to protect your information, but no method of transmission or storage is completely secure. We cannot guarantee absolute security.',
    ],
  },
  {
    h: 'Your Rights',
    body: [
      'You may ask to see the personal information we hold about you, to receive a copy of it, to have it corrected or deleted, or to withdraw your consent to our using it. You can opt out of marketing communications at any time.',
      'To make a request, write to the person named above. We answer in writing within 30 days. If you are not satisfied with our answer, you can file a complaint with the Commission d\'accès à l\'information du Québec.',
    ],
  },
  {
    h: 'Third-Party Links',
    body: [
      'Our site and the websites we build may link to third-party services. We are not responsible for the privacy practices of those third parties and encourage you to review their policies.',
    ],
  },
  {
    h: 'Children\'s Privacy',
    body: [
      'Our services are not directed to children under 13, and we do not knowingly collect information from them.',
    ],
  },
  {
    h: 'Changes to This Policy',
    body: [
      'We may update this Privacy Policy from time to time. Changes take effect once posted, and the date above reflects the most recent revision.',
    ],
  },
]

export const TERMS_SECTIONS = [
  {
    h: 'Acceptance of These Terms',
    body: [
      'By accessing our website or engaging Mossimo Studio for services, you agree to these Terms of Service. If you do not agree, please do not use our website or services.',
    ],
  },
  {
    h: 'Our Services',
    body: [
      'Mossimo Studio designs, builds, hosts, and maintains websites for businesses, and designs brand identities. The specific scope and deliverables for your project are agreed with you before work begins.',
      'The plans on our website are built to go live within 14 days of the day we have your payment, logo, photos, and opening hours, or within 7 days on the Express plan. Late content, feedback, or approvals move that date. Projects outside those plans have their own timeline, agreed in the quote.',
    ],
  },
  {
    h: 'Quotes, Fees & Payment',
    body: [
      'Each plan has a monthly rate and, depending on the plan, a one-time setup fee or a minimum commitment. All of these are confirmed with you before work starts. Monthly fees cover ongoing hosting and maintenance and continue until the plan ends.',
      `Payment comes before the build. On the ${SETUP.name} plan (${SETUP.upfront}), the ${EXPRESS.name} plan (${EXPRESS.upfront}), and the ${GROWTH.name} plan (${GROWTH.upfront}), the setup fee is paid in full before we start building. On the ${NO_SETUP.name} plan, a ${NO_SETUP.upfront} deposit is paid before we start building.`,
      `The deposit counts toward your first month. On the ${NO_SETUP.name} plan, the first monthly fee is therefore ${NO_SETUP.firstMonth}, and each of the remaining 11 months of the commitment is ${NO_SETUP.price}.`,
      'The deposit covers the time we set aside for your project. If you cancel before your site goes live, or stop replying after we remind you in writing, we may end the project and the deposit is not refunded. The one exception is the Money-Back Guarantee: if you do not approve your site after two rounds of changes, we refund the deposit in full.',
      'The build starts once we have your payment, logo, photos, and opening hours.',
      'Invoices are due by the date stated on the invoice. Late or missed payments may result in work being paused or the site being taken offline until the account is brought current.',
    ],
  },
  // Added deliberately, not ported. The header above says not to quietly
  // rewrite this file; this section was requested, and it commits the business
  // to a position on third-party costs, so it is written out in full rather
  // than gestured at. PRICING.finePrint in lib/plans.js is the short version — if
  // the charges listed here change, change that too.
  {
    h: 'Base Rates & Additional Charges',
    body: [
      'The monthly rate quoted for your plan is a base rate, not a cap. It covers the services listed in that plan and nothing beyond them. Additional charges apply for anything outside the plan, and are quoted to you before they are billed.',
      'Additional charges include: add-ons taken alongside your plan, such as Google Business Profile setup, online booking, a logo, extra pages, priority edits, a monthly analytics report, and an Instagram feed; work beyond the time your plan or add-on includes; new features and project work outside the agreed scope; and third-party costs.',
      'Third-party costs are charged by providers other than us. They include domain registration and renewal, business email hosting, premium plugins, themes, fonts, and stock media licences, booking, SMS, and scheduling providers, payment processing fees, and any advertising spend. These prices are set by the provider, are subject to their own terms, and may change without notice to us.',
      'We may, at our discretion, cover a third-party charge on your behalf or carry it within your plan. We are under no obligation to do so, any such arrangement applies only to the specific charge agreed, and it may be withdrawn on notice for future billing periods. Whether a third-party service is purchased at all, and at what tier, remains your decision as the client. If you decline a third-party service, we are not responsible for any resulting loss of functionality.',
    ],
  },
  {
    h: 'Your Responsibilities',
    body: [
      'You agree to provide timely content, materials, feedback, and approvals so we can complete your project, and to ensure you have the rights to any text, images, logos, or other materials you supply. You are responsible for the accuracy and legality of the content you provide.',
    ],
  },
  {
    h: 'Revisions',
    body: [
      'Two rounds of changes are included before your site goes live. A round is one set of feedback from you, sent together, followed by our changes. Further rounds, and changes to the agreed scope, are quoted separately and agreed with you before any work is done.',
    ],
  },
  {
    h: 'Money-Back Guarantee',
    body: [
      'If you do not approve your site after two rounds of changes, tell us in writing before it goes live and we will refund in full what you have paid us for it, including the setup fee or deposit and any monthly fees. The project and your plan then end, and nothing further is owed, including under a 12-month commitment.',
      'The guarantee ends once you approve the site or ask us to put it live. It covers amounts paid to us, not amounts you paid directly to another provider, such as a domain registrar. After a refund, the design and code remain the property of Mossimo Studio, and your domain and the content you supplied remain yours.',
    ],
  },
  // Requested, like the Base Rates section. The guarantee paragraph is there
  // because the pricing page shows the website guarantee above these packages.
  {
    h: 'Branding',
    body: [
      `Branding is sold as fixed-price projects: ${REFRESH.name} (${REFRESH.price}), ${FULL.name} (${FULL.price}), and ${BUNDLE.name} (${BUNDLE.price}, plus ${BRANDING.growthMonthly} a month). What each one includes is listed on our pricing page and confirmed with you before work starts. The timelines run from the day we have your deposit. Late content, feedback, or approvals move them.`,
      'A deposit of 50% of the package price is paid before work starts, and the other 50% is due on delivery. The deposit is refundable until we deliver the first concepts. Once the first concepts are delivered, it is non-refundable.',
      `Two rounds of revisions are included. Each extra round is ${BRANDING.extraRound}, agreed with you before it starts.`,
      'Ownership of the final files transfers to you once the package is paid in full. Until then, they remain the property of Mossimo Studio. We may show the work in our portfolio unless you ask us in writing not to.',
      `${BUNDLE.name} combines the ${FULL.name} with the ${GROWTH.name} plan on a 12-month commitment, under the same conditions as the commitment described under Commitment & Termination. The package price replaces the ${GROWTH.name} setup fee, and the monthly fee starts the day your site goes live. The website becomes yours once it is live and the package price is paid in full.`,
      `The Money-Back Guarantee covers websites, not branding work. In ${BUNDLE.name}, the part of the package price that pays for the website is ${BRANDING.sitePart}. That part and any monthly fees are what the guarantee refunds.`,
    ],
  },
  {
    h: 'Ownership & Intellectual Property',
    body: [
      'Your domain name is always registered in your name, on every plan, whoever sets it up. Your domain, your logo, and the text, photos, and other content you supply are yours from the first day.',
      `The website itself, meaning its design, its code, and any content we write for it, becomes yours once it is paid for. On the ${SETUP.name}, ${EXPRESS.name}, and ${GROWTH.name} plans, that is when the site is live and the setup fee is paid in full. On the ${NO_SETUP.name} plan, that is when the monthly fees for the 12-month commitment are paid in full, whether month by month or sooner.`,
      'Until then, the website remains the property of Mossimo Studio, and you may use it as long as your plan is active and your account is up to date.',
      'We may display non-confidential aspects of completed work in our portfolio and marketing unless you request otherwise in writing.',
    ],
  },
  {
    h: 'Hosting & Maintenance',
    body: [
      'Where included, we set up and manage hosting on your behalf as part of your plan. Maintenance covers updates, fixes, and routine content edits while your plan is active. Changes requested without an active plan are quoted separately.',
    ],
  },
  // Added deliberately, not ported, and requested like the Base Rates section
  // above. An edit with nothing narrowing it reads as a promise to do any
  // amount of any work, immediately.
  {
    h: 'Content Edits',
    body: [
      'Where a plan or add-on includes edits, those are content edits: changes to content already on your site, such as text, images, links, prices, and hours. New pages, new features, integrations, and redesigns are not content edits. They are project work, quoted separately and agreed with you before any work is done.',
      'Requests are worked through in the order received. With the Priority edits add-on, content edits are done the same day, up to one hour of work per month. Work beyond that hour is quoted before it is done.',
    ],
  },
  {
    h: 'Third-Party Services',
    body: [
      'Our services may rely on third-party providers such as hosting, domain registrars, analytics, and payment processors. Your use of those services is subject to their own terms, and we are not responsible for their performance or availability.',
    ],
  },
  {
    h: 'Disclaimer of Warranties',
    body: [
      'Our services and website are provided "as is" and "as available," without warranties of any kind, express or implied. We do not guarantee specific results, search rankings, uninterrupted availability, or that the site will be error-free.',
    ],
  },
  {
    h: 'Limitation of Liability',
    body: [
      'To the fullest extent permitted by law, Mossimo Studio is not liable for any indirect, incidental, or consequential damages arising from your use of our services. Our total liability for any claim will not exceed the amount you paid us for the services giving rise to the claim.',
    ],
  },
  {
    h: 'Commitment & Termination',
    body: [
      'Plans are month to month unless a commitment is stated. Either party may end a month-to-month plan with one month of written notice.',
      'The No setup plan has a 12-month commitment, starting on the day your site goes live. If you end it earlier, the monthly fees for the rest of the 12 months remain due. After 12 months it continues month to month. If we end the plan early for any reason other than non-payment, nothing is due for the remaining months.',
      'Except under the Money-Back Guarantee, and as set out under Branding, setup fees, deposits, and work already performed are non-refundable. When a plan ends, hosting and maintenance stop at the end of the notice period. If the website is yours by then, as set out under Ownership, we hand over the site files and help you move. Your domain and the content you supplied stay yours either way.',
    ],
  },
  {
    h: 'Governing Law',
    body: [
      'These Terms are governed by the laws of the Province of Quebec, Canada, without regard to its conflict-of-law rules.',
    ],
  },
  {
    h: 'Changes to These Terms',
    body: [
      'We may update these Terms from time to time, and the date above reflects the most recent revision.',
      'If you are on a plan with a 12-month commitment, we tell you about any change in writing, and it applies to you 30 days after that notice. For everyone else, changes take effect once posted, and continued use of our services means you accept the updated Terms.',
    ],
  },
]

/**
 * What components/LegalPage.jsx prints. The date is the one both documents call
 * "the date above": update it, in both languages, whenever the copy materially
 * changes. `email` answers questions about that document; for privacy it is the
 * person responsible.
 */
export const LEGAL = {
  privacy: {
    email: FOUNDER.email,
    en: { title: 'Privacy Policy', effective: '23 December 2026', sections: PRIVACY_SECTIONS },
    fr: {
      title: 'Politique de confidentialité',
      effective: '23 décembre 2026',
      sections: PRIVACY_SECTIONS_FR,
    },
  },
  terms: {
    email: EMAIL,
    en: { title: 'Terms of Service', effective: '25 December 2026', sections: TERMS_SECTIONS },
    fr: {
      title: 'Conditions de service',
      effective: '25 décembre 2026',
      sections: TERMS_SECTIONS_FR,
    },
  },
}
