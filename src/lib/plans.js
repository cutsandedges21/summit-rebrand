/**
 * The plans and the add-ons, in both languages.
 *
 * Every figure is written once, as a number. Only the words around it are
 * written twice, so the English and French pages cannot quote different prices.
 * The pricing page, both homepages, the About page and the posters all read from
 * here.
 *
 * `upfront` is what has to be paid before the build starts: the setup fee, or a
 * deposit on the plan that has none. The Terms quote it from here too.
 */
const NBSP = '\u00a0'

/** $399 in English. Québec puts the sign after the amount, on a space that must not break. */
const money = { en: (n) => `$${n}`, fr: (n) => `${n}${NBSP}$` }

const IN_EVERY_PLAN = {
  en: ['French and English included', 'Live in 7 days'],
  fr: ['Français et anglais inclus', 'En ligne en 7 jours'],
}

const PLAN_DATA = [
  {
    id: 'setup',
    setup: 399,
    upfront: 399,
    monthly: 69,
    featured: true,
    en: { name: 'Setup', term: 'Month to month' },
    fr: { name: 'Démarrage', term: 'Au mois, sans engagement' },
  },
  {
    id: 'no-setup',
    setup: 0,
    upfront: 99,
    monthly: 119,
    en: { name: 'No setup', term: '12-month commitment' },
    fr: { name: 'Sans frais de démarrage', term: 'Engagement de 12 mois' },
  },
  {
    id: 'growth',
    setup: 999,
    upfront: 999,
    monthly: 149,
    en: {
      name: 'Growth',
      adds: [
        'Online booking',
        'Google Business Profile setup',
        'Up to 10 pages',
        'Missed-call text-back',
        'Monthly analytics report',
      ],
    },
    fr: {
      name: 'Croissance',
      adds: [
        'Réservation en ligne',
        "Configuration de votre profil d'entreprise Google",
        "Jusqu'à 10 pages",
        'Texto automatique après un appel manqué',
        'Rapport statistique mensuel',
      ],
    },
  },
]

const PAID_FIRST = {
  en: (deposit) => (deposit ? `$${deposit} deposit, paid before we build` : 'Paid before we build'),
  fr: (deposit) =>
    deposit
      ? `Dépôt de ${money.fr(deposit)}, payable avant la création`
      : 'Payables avant la création du site',
}

const plansIn = (lang) =>
  PLAN_DATA.map(({ id, setup, upfront, monthly, featured = false, [lang]: words }) => ({
    id,
    featured,
    name: words.name,
    price: money[lang](monthly),
    setup:
      lang === 'fr' ? `${money.fr(setup)} de frais de démarrage` : `${money.en(setup)} setup`,
    // The setup fee is already named on the line above, so only a deposit needs its figure.
    paidFirst: PAID_FIRST[lang](upfront === setup ? 0 : upfront),
    upfront: money[lang](upfront),
    // A deposit comes off the first month. A setup fee does not.
    firstMonth: money[lang](upfront === setup ? monthly : monthly - upfront),
    term: words.term,
    features: [...IN_EVERY_PLAN[lang], ...(words.adds ?? [])],
  }))

export const PLANS = { en: plansIn('en'), fr: plansIn('fr') }

const PER = {
  once: { en: ' one-time', fr: ' paiement unique' },
  page: { en: ' per page', fr: ' par page' },
  month: { en: '/month', fr: '/mois' },
}

const ADD_ON_DATA = [
  {
    amount: 99,
    per: 'once',
    en: { name: 'Google Business Profile setup' },
    fr: { name: "Configuration de votre profil d'entreprise Google" },
  },
  {
    amount: 149,
    per: 'once',
    en: { name: 'Online booking' },
    fr: { name: 'Réservation en ligne' },
  },
  {
    amount: 79,
    per: 'page',
    en: { name: 'Extra page' },
    fr: { name: 'Page supplémentaire' },
  },
  {
    amount: 29,
    per: 'month',
    en: { name: 'Priority edits', note: 'Same-day, up to 1 hour/month' },
    fr: { name: 'Modifications prioritaires', note: "Le jour même, jusqu'à 1 heure par mois" },
  },
  {
    amount: 29,
    per: 'month',
    en: { name: 'Monthly analytics report', note: 'Visits, top pages and where people came from' },
    fr: { name: 'Rapport statistique mensuel', note: "Visites, pages les plus vues et provenance des visiteurs" },
  },
  {
    amount: 49,
    per: 'once',
    en: { name: 'Instagram feed on your site' },
    fr: { name: 'Fil Instagram sur votre site' },
  },
]

const addOnsIn = (lang) =>
  ADD_ON_DATA.map(({ amount, per, [lang]: words }) => ({
    ...words,
    // Only the monthly one is added to a bill that already exists, hence the plus.
    price: `${per === 'month' ? '+' : ''}${money[lang](amount)}`,
    per: PER[per][lang],
  }))

export const ADD_ONS = { en: addOnsIn('en'), fr: addOnsIn('fr') }

const setupIn = (plan) => plan.setup.replace(' setup', '')
const asAddOn = (name) => {
  const { price, per } = ADD_ONS.en.find((a) => a.name === name)
  return `${price}${per === PER.month.en ? per : ''} add-on`
}

/**
 * The comparison table on the pricing page. Values are positional against PLANS:
 * true renders as a tick, false as a dash, a string as itself. Every figure is
 * read from the plans and add-ons above. Growth has no term on its card, so it
 * is month to month, which is also what the Terms say of any plan without one.
 */
export const COMPARE = [
  { label: 'Setup fee', values: PLANS.en.map(setupIn), strong: true },
  { label: 'Monthly', values: PLANS.en.map((p) => p.price), strong: true },
  {
    label: 'Paid before we build',
    values: PLANS.en.map((p) => (p.upfront === setupIn(p) ? p.upfront : `${p.upfront} deposit`)),
  },
  { label: 'Commitment', values: ['None', '12 months', 'None'] },
  { label: 'Custom design', values: [true, true, true] },
  { label: 'Hosting and maintenance', values: [true, true, true] },
  { label: 'French and English', values: [true, true, true] },
  { label: 'Live in 7 days', values: [true, true, true] },
  { label: 'Rounds of changes', values: ['2', '2', '2'] },
  { label: 'Money-back guarantee', values: [true, true, true] },
  {
    label: 'Online booking',
    values: [asAddOn('Online booking'), asAddOn('Online booking'), true],
  },
  {
    label: 'Google Business Profile setup',
    values: [
      asAddOn('Google Business Profile setup'),
      asAddOn('Google Business Profile setup'),
      true,
    ],
  },
  { label: 'Up to 10 pages', values: [false, false, true] },
  { label: 'Missed-call text-back', values: [false, false, true] },
  {
    label: 'Monthly analytics report',
    values: [asAddOn('Monthly analytics report'), asAddOn('Monthly analytics report'), true],
  },
]

/** The words around the figures. */
export const PRICING = {
  en: {
    perMonth: '/month',
    recommended: 'recommended',
    cta: 'Get in touch',
    start: 'We start building once we have your payment, logo, photos and hours. Your 7 days start then.',
    guarantee: [
      'Love it or your money back.',
      "If you don't approve your site after 2 rounds of changes, you get a full refund.",
    ],
    bigger: "Bigger project? Let's talk.",
    addOns: 'Add-ons',
    // The monthly figure on a card is a base rate, and the page has to say so
    // where the figure is, not only in the Terms. The full list of what can be
    // charged on top is "Base Rates & Additional Charges" in lib/legal.js.
    finePrint:
      'All prices are in Canadian dollars. Monthly prices cover what the plan lists. Add-ons, extra pages and out-of-scope project work are charged on top, as are third-party costs such as domains, email hosting, premium licences and paid tools. Anything extra is quoted and agreed before it reaches an invoice. See the Terms of Service for the full list.',
  },
  fr: {
    perMonth: '/mois',
    recommended: 'recommandé',
    cta: 'Écrivez-nous',
    start: "On commence la création dès qu'on a votre paiement, votre logo, vos photos et vos heures d'ouverture. Vos 7\u00a0jours commencent à ce moment-là.",
    guarantee: [
      'Satisfaction garantie ou argent remis.',
      "Si vous n'approuvez pas votre site après 2 rondes de modifications, on vous rembourse au complet.",
    ],
    bigger: 'Un plus gros projet? Parlons-en.',
    addOns: 'Options à la carte',
    finePrint: `Tous les prix sont en dollars canadiens. Les tarifs mensuels couvrent ce qui est indiqué dans le forfait. Les options, les pages supplémentaires et les travaux hors mandat sont facturés en sus, tout comme les frais de tiers${NBSP}: nom de domaine, hébergement de courriels, licences et outils payants. Tout supplément est chiffré et approuvé avant d'être facturé. La liste complète se trouve dans nos conditions de service.`,
  },
}
