/**
 * The plans and the add-ons, in both languages.
 *
 * Every figure is written once, as a number. Only the words around it are
 * written twice, so the English and French pages cannot quote different prices.
 * The pricing page, both homepages, the About page and the posters all read from
 * here. The branding packages are in lib/branding.js.
 *
 * `upfront` is what has to be paid before the build starts: the setup fee, or a
 * deposit on the plan that has none. The Terms quote it from here too.
 */
export const NBSP = '\u00a0'

const thousands = (n, mark) => String(n).replace(/\B(?=(\d{3})+$)/g, mark)

/**
 * $2,499 in English. Québec puts the sign after the amount and a space between
 * the thousands, and neither space may break.
 */
export const money = {
  en: (n) => `$${thousands(n, ',')}`,
  fr: (n) => `${thousands(n, NBSP)}${NBSP}$`,
}

const IN_EVERY_PLAN = {
  en: (days) => ['French and English included', `Live in ${days} days`],
  fr: (days) => ['Français et anglais inclus', `En ligne en ${days} jours`],
}

// Listed in the order the pages show them, most expensive first. Look a plan up
// by its id, never by its position.
const PLAN_DATA = [
  {
    id: 'growth',
    setup: 999,
    upfront: 999,
    monthly: 149,
    days: 14,
    en: {
      name: 'Growth',
      adds: [
        'Online booking',
        'Google Business Profile setup',
        'Up to 10 pages',
        'Monthly analytics report',
      ],
    },
    fr: {
      name: 'Croissance',
      adds: [
        'Réservation en ligne',
        "Configuration de votre profil d'entreprise Google",
        "Jusqu'à 10 pages",
        'Rapport statistique mensuel',
      ],
    },
  },
  {
    id: 'express',
    setup: 799,
    upfront: 799,
    monthly: 69,
    days: 7,
    en: {
      name: 'Express',
      term: 'Month to month',
      adds: ['Same as Setup, delivered in half the time'],
    },
    fr: {
      name: 'Express',
      term: 'Au mois, sans engagement',
      adds: ['Identique à Démarrage, livré en deux fois moins de temps'],
    },
  },
  {
    id: 'setup',
    setup: 399,
    upfront: 399,
    monthly: 69,
    days: 14,
    featured: true,
    en: { name: 'Setup', term: 'Month to month' },
    fr: { name: 'Démarrage', term: 'Au mois, sans engagement' },
  },
  {
    id: 'no-setup',
    setup: 0,
    upfront: 99,
    monthly: 119,
    days: 14,
    committed: true,
    en: { name: 'No setup', term: '12-month commitment' },
    fr: { name: 'Sans frais de démarrage', term: 'Engagement de 12 mois' },
  },
]

/** Growth's own figures. lib/branding.js sells it as part of a package. */
export const GROWTH = PLAN_DATA.find((p) => p.id === 'growth')

const PAID_FIRST = {
  en: (deposit) =>
    deposit
      ? `${money.en(deposit)} deposit, paid before we build, comes off your first month`
      : 'Paid before we build',
  fr: (deposit) =>
    deposit
      ? `Dépôt de ${money.fr(deposit)}, payable avant la création, déduit de votre premier mois`
      : 'Payables avant la création du site',
}

const plansIn = (lang) =>
  PLAN_DATA.map(({ id, setup, upfront, monthly, days, featured = false, [lang]: words }) => ({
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
    adds: words.adds ?? [],
    features: [...IN_EVERY_PLAN[lang](days), ...(words.adds ?? [])],
  }))

export const PLANS = { en: plansIn('en'), fr: plansIn('fr') }

/** The lowest monthly price, for every "plans from" line. */
const lowest = Math.min(...PLAN_DATA.map((p) => p.monthly))
export const FROM_PRICE = { en: money.en(lowest), fr: money.fr(lowest) }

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
    amount: 149,
    per: 'once',
    en: { name: 'Logo', note: 'With a website plan' },
    fr: { name: 'Logo', note: 'Avec un forfait web' },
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

const COMPARE_WORDS = {
  en: {
    setup: 'Setup fee',
    monthly: 'Monthly',
    upfront: 'Paid before we build',
    deposit: (price) => `${price} deposit`,
    commitment: ['Commitment', 'None', '12 months'],
    live: ['Live in', (days) => `${days} days`],
    everyPlan: ['Custom design', 'Hosting and maintenance', 'French and English'],
    rounds: 'Rounds of changes',
    guarantee: 'Money-back guarantee',
    addOn: ({ price }, per) => `${price}${per} add-on`,
  },
  fr: {
    setup: 'Frais de démarrage',
    monthly: 'Par mois',
    upfront: 'Payable avant la création',
    deposit: (price) => `Dépôt de ${price}`,
    commitment: ['Engagement', 'Aucun', '12 mois'],
    live: ['En ligne en', (days) => `${days} jours`],
    everyPlan: ['Design sur mesure', 'Hébergement et entretien', 'Français et anglais'],
    rounds: 'Rondes de modifications',
    guarantee: 'Garantie de remboursement',
    addOn: ({ price }, per) => `Option à ${price.replace('+', '')}${per}`,
  },
}

/**
 * The comparison table on the pricing page. Values are positional against PLANS:
 * true renders as a tick, false as a dash, a string as itself. Every figure is
 * read from the plans and add-ons above. Growth has no term on its card, so it
 * is month to month, which is also what the Terms say of any plan without one.
 */
const compareIn = (lang) => {
  const words = COMPARE_WORDS[lang]
  const price = money[lang]
  const [commitment, none, twelveMonths] = words.commitment
  const [live, inDays] = words.live
  const all = (value) => PLAN_DATA.map(() => value)
  // An extra that comes with Growth: its add-on price on the other plans, or a
  // dash when it is not sold separately. They are listed as on the Growth card.
  const extras = PLANS[lang].find((p) => p.id === GROWTH.id).adds.map((label) => {
    const addOn = ADD_ONS[lang].find((a) => a.name === label)
    const other = addOn
      ? words.addOn(addOn, addOn.per === PER.month[lang] ? addOn.per : '')
      : false
    return { label, values: PLAN_DATA.map((p) => p.id === GROWTH.id || other) }
  })

  return [
    { label: words.setup, values: PLAN_DATA.map((p) => price(p.setup)), strong: true },
    { label: words.monthly, values: PLAN_DATA.map((p) => price(p.monthly)), strong: true },
    {
      label: words.upfront,
      values: PLAN_DATA.map((p) =>
        p.upfront === p.setup ? price(p.upfront) : words.deposit(price(p.upfront)),
      ),
    },
    { label: commitment, values: PLAN_DATA.map((p) => (p.committed ? twelveMonths : none)) },
    { label: live, values: PLAN_DATA.map((p) => inDays(p.days)) },
    ...words.everyPlan.map((label) => ({ label, values: all(true) })),
    { label: words.rounds, values: all('2') },
    { label: words.guarantee, values: all(true) },
    ...extras,
  ]
}
export const COMPARE = { en: compareIn('en'), fr: compareIn('fr') }

/** The words around the figures. */
export const PRICING = {
  en: {
    page: {
      label: 'What it costs',
      heading: 'Simple, honest pricing',
      intro:
        "Four website plans, one flat monthly rate each. No hidden fees. If something falls outside your plan, we'll quote it before any work is done.",
      toBranding: 'Looking for a logo or a rebrand?',
    },
    compare: {
      label: 'Side by side',
      heading: 'Compare plans',
      caption: 'What each plan includes',
      feature: 'Feature',
      yes: 'Included',
      no: 'Not included',
    },
    perMonth: '/month',
    recommended: 'recommended',
    cta: 'Get in touch',
    start: 'We start building once we have your payment, logo, photos and hours. Your 14 days, or 7 with Express, start then.',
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
    page: {
      label: 'Combien ça coûte',
      heading: 'Des prix simples et honnêtes',
      intro:
        "Quatre forfaits web, un tarif mensuel fixe pour chacun. Pas de frais cachés. Si quelque chose sort de votre forfait, on vous donne un prix avant de commencer.",
      toBranding: "Besoin d'un logo ou d'une refonte de marque?",
    },
    compare: {
      label: 'Côte à côte',
      heading: 'Comparer les forfaits',
      caption: 'Ce que comprend chaque forfait',
      feature: 'Élément',
      yes: 'Inclus',
      no: 'Non inclus',
    },
    perMonth: '/mois',
    recommended: 'recommandé',
    cta: 'Écrivez-nous',
    start: "On commence la création dès qu'on a votre paiement, votre logo, vos photos et vos heures d'ouverture. Vos 14\u00a0jours, ou 7 avec Express, commencent à ce moment-là.",
    guarantee: [
      'Satisfaction garantie ou argent remis.',
      "Si vous n'approuvez pas votre site après 2 rondes de modifications, on vous rembourse au complet.",
    ],
    bigger: 'Un plus gros projet? Parlons-en.',
    addOns: 'Options à la carte',
    finePrint: `Tous les prix sont en dollars canadiens. Les tarifs mensuels couvrent ce qui est indiqué dans le forfait. Les options, les pages supplémentaires et les travaux hors mandat sont facturés en sus, tout comme les frais de tiers${NBSP}: nom de domaine, hébergement de courriels, licences et outils payants. Tout supplément est chiffré et approuvé avant d'être facturé. La liste complète se trouve dans nos conditions de service.`,
  },
}
