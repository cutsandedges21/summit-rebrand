export const PLANS = [
  {
    name: 'Launch',
    tagline: 'Establish your presence',
    price: '$79',
    setup: '$750',
    features: [
      'One to four pages',
      'Built for phones first',
      'Contact form',
      'Custom design, no templates',
      'Hosting, security and updates',
      'Up to 30 minutes of edits a month',
      'Uptime monitoring',
    ],
  },
  {
    name: 'Growth',
    tagline: 'Turn visitors into customers',
    price: '$129',
    setup: '$2,200',
    featured: true,
    features: [
      'Everything in Launch',
      'Five to seven pages',
      'Up to one hour of edits a month',
      'Local SEO — found on Google',
      'Copy and layout written to convert',
      'A landing page built to sell',
      'Reviews and testimonials',
      'Google Business Profile set up',
    ],
  },
  {
    name: 'Everything',
    tagline: 'Scale with optimisation',
    price: '$399',
    setup: '$6,900+',
    features: [
      'Everything in Growth',
      'Unlimited pages',
      'Unlimited edits, priority turnaround',
      'Ongoing SEO',
      'Monthly performance report',
      'A/B split testing',
      'Animated and 3D elements',
    ],
  },
]

export const ADDON_GROUPS = [
  {
    label: 'Ongoing',
    note: 'Added to your monthly plan',
    items: [
      { name: 'Unlimited edits', note: 'One request at a time, 48hr turnaround', price: '$149/mo' },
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
  body: 'The full Ongoing column above — every one of those add-ons, handled under one flat monthly rate. Built for Launch and Growth; the Everything plan already covers unlimited edits and reporting. One-off work is billed separately.',
}

// Rendered directly under the plan columns. The monthly figure on each card is
// a base rate, not a ceiling, and the page has to say so where the figure is —
// not only in the Terms. Pairs with the "Base Rates & Additional Charges"
// section in lib/legal.js, which is where the charges are enumerated in full.
export const PRICING_BASE_NOTE =
  'Monthly prices are a base rate. They cover what the plan lists and nothing beyond it — add-ons, work past the hours your plan includes, extra pages and out-of-scope project work are charged on top, as are third-party costs such as domains, email hosting, premium licences and paid tools. Anything extra is quoted and agreed before it reaches an invoice. See the Terms of Service for the full list.'

export const PRICING_NOTE =
  'Launch includes 30 minutes of work a month and Growth includes one hour. The Everything plan includes unlimited edits. Work beyond the time your plan includes is billed at $85/hr, quoted before it starts.'
