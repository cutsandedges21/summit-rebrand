// The Privacy Policy is ported verbatim from the retired site, with only the
// business name changed. The Terms started the same way and were revised on
// 23 December 2026, at the owner's request, to match the current plans, the
// money-back guarantee and the 12-month commitment.
//
// This text commits the business to things, so tidying it is a change of
// substance, not of style. If a clause reads wrong, raise it; do not quietly
// rewrite it here. What the Terms say about price, rounds of changes, refunds
// and notice is also said in lib/plans.js, lib/process.js and lib/faq.js, so
// change them together.
import { EMAIL } from './brand.js'

// Referred to by "the date above reflects the most recent revision" in both
// documents. Update the matching one whenever its copy materially changes.
export const PRIVACY_EFFECTIVE_DATE = '28 September 2026'
export const TERMS_EFFECTIVE_DATE = '23 December 2026'

// Referred to by "contact us using the details below" in the Privacy Policy.
export const LEGAL_EMAIL = EMAIL

export const PRIVACY_SECTIONS = [
  {
    h: 'Information We Collect',
    body: [
      'When you reach out to us by email, we collect the details you choose to share — typically your name, email address, business name, and anything you tell us about your project.',
      'When you visit our website, we automatically collect limited technical information such as your IP address, browser type, device information, pages viewed, and how you arrived at our site. This is standard analytics data used to understand how the site is performing.',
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
      'Our site may use cookies and similar technologies, along with analytics tools, to understand traffic and improve the experience. You can disable cookies in your browser settings, though some parts of the site may not function as intended.',
    ],
  },
  {
    h: 'How We Share Information',
    body: [
      'We do not sell your personal information. We share it only with trusted service providers who help us operate — such as hosting, analytics, email, and payment processors — and only as needed to deliver our services. We may also disclose information when required by law.',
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
      'You may request access to, correction of, or deletion of your personal information, and you can opt out of marketing communications at any time. To make a request, contact us using the details below.',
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
      'Mossimo Studio designs, builds, hosts, and maintains websites for businesses. The specific scope and deliverables for your project are agreed with you before work begins.',
      'The plans on our website are built to go live within 7 days of the day we have all the content we need from you. Late content, feedback, or approvals move that date. Projects outside those plans have their own timeline, agreed in the quote.',
    ],
  },
  {
    h: 'Quotes, Fees & Payment',
    body: [
      'Each plan has a monthly rate and, depending on the plan, a one-time setup fee or a minimum commitment. All of these are confirmed with you before work starts. Monthly fees cover ongoing hosting and maintenance and continue until the plan ends.',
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
      'Additional charges include: add-ons taken alongside your plan, such as Google Business Profile setup, online booking, extra pages, priority edits, and an Instagram feed; work beyond the time your plan or add-on includes; new features and project work outside the agreed scope; and third-party costs.',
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
      'If you do not approve your site after two rounds of changes, tell us in writing before it goes live and we will refund in full what you have paid us for it, including the setup fee and any monthly fees. The project and your plan then end, and nothing further is owed, including under a 12-month commitment.',
      'The guarantee ends once you approve the site or ask us to put it live. It covers amounts paid to us, not amounts you paid directly to another provider, such as a domain registrar. After a refund, the design and code remain the property of Mossimo Studio, and the content you supplied remains yours.',
    ],
  },
  {
    h: 'Ownership & Intellectual Property',
    body: [
      'Once your project is complete and paid in full, ownership of the final website — code, content, domain, and accounts — transfers to you. Until full payment is received, all work product remains the property of Mossimo Studio.',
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
      'Except under the Money-Back Guarantee, setup fees and work already performed are non-refundable. When a plan ends, hosting and maintenance stop at the end of the notice period, and we hand over your site files and help you move.',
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
      'We may update these Terms from time to time. Changes take effect once posted, and the date above reflects the most recent revision. Continued use of our services means you accept the updated Terms.',
    ],
  },
]
