// Each tier sells an outcome, not a page count: Launch gets a business online,
// Growth gets it customers, Everything keeps improving what Growth built. The
// taglines carry that ladder on their own (Home, the proposal and the posters
// print only those), and every feature list leads with the items that justify
// the step up, not with pages.
export const PLANS = [
  {
    name: 'Launch',
    tagline: 'Get online',
    audience: 'For businesses that need a professional website, built properly and looked after.',
    price: '$79',
    setup: '$750',
    features: [
      'One to four pages',
      'Custom design, no templates',
      'Built for phones first',
      'Contact form',
      'Hosting, security and updates',
      'Up to 30 minutes of edits a month',
      'Uptime monitoring',
    ],
  },
  {
    name: 'Growth',
    tagline: 'Get more customers',
    audience: 'For businesses ready to get more customers from their website.',
    price: '$129',
    setup: '$2,200',
    featured: true,
    features: [
      'Everything in Launch',
      'Local SEO — found on Google',
      'Copy and layout written to convert',
      'A landing page built to sell',
      'Google Business Profile set up',
      'Reviews and testimonials',
      'Five to seven pages',
      'Up to one hour of edits a month',
    ],
  },
  {
    name: 'Everything',
    tagline: 'Keep improving and scaling',
    audience: 'For businesses that want us running their site and improving it every month.',
    price: '$399',
    setup: '$6,900+',
    features: [
      'Everything in Growth',
      'Ongoing SEO to keep climbing in local search',
      'A/B testing to lift your conversion rate',
      'Monthly performance report',
      'Unlimited content edits, priority turnaround',
      'No page limit on the build',
      'Advanced animation and 3D, where it earns its place',
    ],
  },
]

// The comparison table under the plan cards, row for row as the owner laid it
// out. Values are positional against PLANS: true renders as a tick, false as a
// dash, a string as itself. Prices are not restated here — the table reads its
// Build and Monthly rows from PLANS, so a figure can only ever change in one
// place.
export const COMPARE = [
  { label: 'Website', values: ['1–4 pages', '5–7 pages', 'Unlimited'] },
  { label: 'Custom design', values: [true, true, true] },
  { label: 'Hosting/maintenance', values: [true, true, true] },
  { label: 'Edits', values: ['30 min/mo', '1 hr/mo', 'Unlimited content'] },
  { label: 'SEO', values: [false, 'Local SEO', 'Ongoing SEO'] },
  { label: 'Conversion copy', values: [false, true, true] },
  { label: 'Landing page', values: [false, true, true] },
  { label: 'GBP', values: [false, true, true] },
  { label: 'Analytics/reporting', values: [false, false, 'Monthly'] },
  { label: 'A/B testing', values: [false, false, true] },
  { label: 'Priority service', values: [false, false, true] },
  { label: 'Advanced interactions', values: [false, false, true] },
]

// "Unlimited edits" on its own reads as "send forty requests a month and have
// them all done tomorrow". Every unlimited-edit promise on the site is for
// content edits, and this is what that means. Rendered on the pricing page and
// answered in the FAQ.
export const CONTENT_EDITS_NOTE =
  'Content edits are changes to what is already on your site: text, images, links, prices, hours and similar. New pages, new features, integrations and redesigns are project work, quoted before any work is done.'

export const ADDON_GROUPS = [
  {
    label: 'Ongoing',
    note: 'Added to your monthly plan',
    items: [
      {
        name: 'Unlimited content edits',
        note: 'One request at a time, 48hr turnaround',
        price: '$149/mo',
      },
      { name: 'Google Business Profile management', price: '$99/mo' },
      { name: 'Monthly analytics report', price: '$39/mo' },
      {
        name: 'Instagram feed',
        note: 'Your latest posts on the homepage, refreshed weekly',
        price: '$19/mo',
      },
      {
        name: 'Booking and scheduling system',
        note: '$349 to set up, then hosted and maintained',
        price: '$29/mo',
      },
    ],
  },
  {
    label: 'One-off',
    note: 'Billed once, as needed',
    items: [
      { name: 'Brand or logo refresh', price: '$249–499' },
      { name: 'Extra pages', price: '$150–250/page' },
      {
        name: 'French version of the site',
        note: 'Language toggle, every page translated',
        price: '$149–299',
      },
      { name: 'Business email setup', price: '$75' },
      { name: 'Extra project work', note: 'New features and builds, not routine edits', price: '$85/hr' },
    ],
  },
]

// Keep this basket to maintenance work. It priced itself out of the market once
// before, when a $399/mo copywriting retainer sat inside it and pushed the
// bundle past $600.
//
// The price also has to stay clear of every plan's monthly figure — plans and
// Care+ render in the same display type on the pricing page, so a matching or
// near-matching number reads as a typo rather than as two different products.
export const CARE_PLUS = {
  name: 'Care+',
  price: '$249',
  body: 'The full Ongoing column above — every one of those add-ons, handled under one flat monthly rate. Built for Launch and Growth; the Everything plan already covers unlimited content edits and reporting. One-off work is billed separately.',
}

// Rendered directly under the plan columns. The monthly figure on each card is
// a base rate, not a ceiling, and the page has to say so where the figure is —
// not only in the Terms. Pairs with the "Base Rates & Additional Charges"
// section in lib/legal.js, which is where the charges are enumerated in full.
export const PRICING_BASE_NOTE =
  'Monthly prices are a base rate. They cover what the plan lists and nothing beyond it — add-ons, work past the hours your plan includes, extra pages and out-of-scope project work are charged on top, as are third-party costs such as domains, email hosting, premium licences and paid tools. Anything extra is quoted and agreed before it reaches an invoice. See the Terms of Service for the full list.'

export const PRICING_NOTE =
  'Launch includes 30 minutes of work a month and Growth includes one hour. The Everything plan includes unlimited content edits. Work beyond the time your plan includes is billed at $85/hr, quoted before it starts.'
