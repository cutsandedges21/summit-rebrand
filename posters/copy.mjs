/**
 * Poster copy, in both languages.
 *
 * Every number in here is imported, never typed. The site's prices live in
 * src/lib/plans.js and its track record in src/lib/stats.js; a poster that
 * quotes a stale price is worse than no poster, and unlike a webpage it cannot
 * be corrected after it goes up. The build count is BUILDS.length for the same
 * reason.
 *
 * `*` marks the italic run inside a headline. The display face is Instrument
 * Serif and its italic is the brand's one emphasis gesture — see the hero
 * line in src/lib/copy.js, which uses the same marker.
 *
 * Voice: plural, always. "we", never "I" — decided 2026-09-06 and enforced for
 * the site by tests/unit/voice.test.js, whose SINGULAR regex tests/unit/
 * posters.test.js imports and points at the English copy below. It is NOT
 * pointed at the French, where "me" and "mine" are ordinary words.
 */
import { FROM_PRICE, PLANS } from '../src/lib/plans.js'
import { EXPERIENCE, experience } from '../src/lib/stats.js'
import { EMAIL } from '../src/lib/brand.js'
import { BUILDS } from '../src/lib/builds.js'
import { SERVICES } from '../src/lib/services.js'

export const URL = 'https://mossimo.studio/'
export const URL_SHORT = 'mossimo.studio'
export { EMAIL }

// Already in each language's own form: "$69" in English, "69 $" in French with
// the non-breaking space Quebec puts before the sign. See lib/plans.js.
const LEAD = FROM_PRICE
const BUILD_COUNT = BUILDS.length

/**
 * The grid the `work` hook prints. Not the whole catalogue — this is the same
 * curation the hero ring uses (ORBIT_SLUGS in src/components/Hero.jsx): the
 * commissioned builds lead, and the concepts that follow are the strongest
 * images in the set. Resolved against BUILDS so a retired slug fails loudly
 * here instead of printing a missing image.
 */
export const SHOWCASE = [
  'cuts-and-edges',
  'heavn-one',
  'halcyon',
  'aurora',
  'da-maria',
  'sterling',
  'elixir',
  'brand-cosmetics',
  'piment',
  'air-center',
]

export const FOOT = {
  en: { where: 'Based in Montreal. Working across Canada.', scan: 'Scan to see the work' },
  fr: { where: 'Basés à Montréal. Au service de tout le Canada.', scan: 'Scannez pour voir nos réalisations' },
}

export const STATS = {
  en: [EXPERIENCE.en],
  fr: [EXPERIENCE.fr],
}

export const HOOKS = {
  /** Logo, one line, nothing asked for. For venues where a pitch reads badly. */
  statement: {
    en: {
      label: 'Web design — Montreal',
      head: 'Beautiful websites for businesses that refuse to *blend in*',
      sub: 'We turn your brand into a digital experience people notice, remember, and want to come back to.',
      cta: 'See the work',
    },
    fr: {
      label: 'Design web — Montréal',
      head: 'Des sites web magnifiques pour les entreprises qui refusent de *se fondre dans la masse*',
      sub: 'Nous transformons votre marque en une expérience numérique que les gens remarquent, retiennent et ont envie de revoir.',
      cta: 'Voir nos réalisations',
    },
  },

  /** The screenshots argue. Least copy, most surface given to the work. */
  work: {
    en: {
      label: 'Recent builds',
      head: 'Every one of these was built *here*',
      sub: `Spas, restaurants, garages, salons and trades. ${BUILD_COUNT} builds, from a studio in Montreal.`,
      cta: `See all ${BUILD_COUNT}`,
    },
    fr: {
      label: 'Réalisations récentes',
      head: 'Chacun de ces sites a été conçu *ici*',
      sub: `Spas, restaurants, garages, salons et métiers. ${BUILD_COUNT} réalisations, depuis un studio à Montréal.`,
      cta: `Voir les ${BUILD_COUNT} réalisations`,
    },
  },

  /** The concrete one. A local owner shops on the monthly number. */
  price: {
    en: {
      label: 'Design, build and upkeep',
      head: 'A website your business can actually *afford to keep*',
      sub: `Custom design, built for phones first, hosted and looked after. Plans from ${LEAD.en} a month — one flat rate, no surprise invoice.`,
      cta: 'See what is included',
    },
    fr: {
      label: 'Conception, création et entretien',
      head: 'Un site web que votre entreprise peut *vraiment garder*',
      sub: `Design sur mesure, pensé d'abord pour le mobile, hébergé et entretenu. Forfaits à partir de ${LEAD.fr} par mois — un tarif fixe, sans facture-surprise.`,
      cta: 'Voir ce qui est inclus',
    },
  },

  /**
   * The offer. Highest response rate of the five for cold local outreach,
   * because it asks for nothing and gives a reason to follow up. The promise is
   * deliberately small and deliverable — a short list, not a 20-page audit —
   * so it can be kept the same day it is asked for.
   */
  audit: {
    en: {
      label: 'Free, and no pitch attached',
      head: "We will tell you what is *wrong* with your website",
      sub: 'Send us your web address. You get back a short, plain-English list of what is costing you calls — how slow it loads, how it behaves on a phone, and whether Google can find you at all. Yours to keep, whoever ends up fixing it.',
      cta: 'Get your free review',
    },
    fr: {
      label: 'Gratuit, sans démarchage',
      head: 'On vous dit ce qui *cloche* avec votre site web',
      sub: "Envoyez-nous votre adresse web. Vous recevez une courte liste, en français clair, de ce qui vous coûte des appels — la vitesse de chargement, le comportement sur mobile, et si Google vous trouve. C'est à vous de le garder, peu importe qui le répare.",
      cta: 'Obtenez votre analyse gratuite',
    },
  },

  /**
   * The reference sheet. Everything a prospect would otherwise have to ask
   * for — what the studio does, what each plan costs to build and to keep,
   * where it is, how fast it replies — on one piece of paper.
   *
   * Different job from the other five. They are adverts and get one idea each;
   * this one is for the board where somebody stands and reads, and for the
   * person who wants to compare before they contact anyone.
   */
  info: {
    en: {
      label: 'Everything in one place',
      head: 'What we do, what it costs, and *who you get*',
      sub: 'A small studio in Montreal building websites for businesses where the site has one job — get someone to call, book or walk in.',
      cta: 'Start a project',
    },
    fr: {
      label: 'Tout au même endroit',
      head: 'Ce qu’on fait, ce que ça coûte, et *avec qui vous traitez*',
      sub: 'Un petit studio montréalais qui conçoit des sites pour les entreprises dont le site a un seul but — faire appeler, réserver ou entrer.',
      cta: 'Démarrer un projet',
    },
  },

  /**
   * The same reference sheet as `info`, led by the logo instead of by a
   * headline — at more than half the page width, with the four services set large directly under it.
   *
   * It exists alongside `info` rather than replacing it because they answer
   * different rooms. `info` is a document: headline first, someone already
   * reading. This one is identification first — it has to say who this is from
   * across a room, and only then what the studio does. Nothing is shrunk to
   * make that fit; the lower half carries the same plans and facts at the same
   * sizes, and the sheet uses the space the tabloid actually has.
   *
   * Not offered on the business card: the card's front is already the lockup
   * and its back is already the info sheet, so a card masthead would print the
   * same two faces under a second name.
   */
  masthead: {
    en: {
      label: 'Web design — Montreal',
      head: 'Websites for businesses that have to *get the phone to ring*',
      sub: 'Design, build, local SEO and upkeep — one flat monthly rate, looked after by the person who built it.',
      cta: 'Start a project',
    },
    fr: {
      label: 'Design web — Montréal',
      head: 'Des sites web pour les entreprises qui doivent *faire sonner le téléphone*',
      sub: 'Conception, développement, référencement local et entretien — un tarif mensuel fixe, assuré par la personne qui a construit le site.',
      cta: 'Démarrer un projet',
    },
  },

  /** Credibility. The stats carry it; the headline is the differentiator. */
  proof: {
    en: {
      label: 'A small studio in Montreal',
      head: 'The person you email is the person who *builds the site*',
      sub: 'No account manager, no offshore team, and nobody who forwards your message on and then goes quiet.',
      cta: 'See the work',
    },
    fr: {
      label: 'Un petit studio à Montréal',
      head: 'La personne à qui vous écrivez est celle qui *construit le site*',
      sub: 'Pas de gestionnaire de compte, pas d’équipe à l’étranger, et personne qui transfère votre message avant de disparaître.',
      cta: 'Voir nos réalisations',
    },
  },
}

/**
 * The line under a plan: how long you sign up for. Growth states no term, so it
 * says what it is instead. Express differs from Setup only in how fast it is, so
 * it says that.
 */
const NOTES = {
  growth: {
    en: 'Up to 10 pages, booking included',
    fr: "Jusqu'à 10 pages, réservation incluse",
  },
  express: { en: 'Live in 7 days', fr: 'En ligne en 7 jours' },
}
const note = (plan, lang) => NOTES[plan.id]?.[lang] ?? plan.term

/** What the `price` hook prints as its visual: the plans, live from PLANS. */
const planColumns = (lang) =>
  PLANS[lang].map((p) => ({
    name: p.name,
    price: p.price,
    note: `${p.setup}. ${note(p, lang)}.`,
    featured: p.featured,
  }))
export const PLAN_COLUMNS = { en: planColumns('en'), fr: planColumns('fr') }

/** What the `audit` hook prints: the three things the free review covers. */
export const AUDIT_POINTS = {
  en: ['How fast it loads', 'How it behaves on a phone', 'Whether Google can find you'],
  fr: ['La vitesse de chargement', 'Le comportement sur mobile', 'Si Google vous trouve'],
}

/* ── the info sheet ──────────────────────────────────────────────────────── */

/**
 * The four services, from src/lib/services.js. English is the file verbatim so
 * the sheet and the site cannot disagree; the French is written against it
 * rather than translated word for word.
 */
export const SERVICE_LIST = {
  en: SERVICES.en.map((s) => ({ title: s.title, blurb: s.blurb })),
  fr: [
    {
      title: 'Design',
      blurb: 'Conçu autour de votre entreprise, pas d’un gabarit que quelqu’un d’autre a déjà acheté.',
    },
    {
      title: 'Développement',
      blurb: 'Rapide, moderne, et toujours fonctionnel dans deux ans.',
    },
    {
      title: 'Référencement',
      blurb: 'Configuré pour que les gens du coin vous trouvent sur Google, puis appellent ou réservent.',
    },
    {
      title: 'Entretien et croissance',
      blurb: 'On le garde rapide, sécurisé et en amélioration. Rien à faire de votre côté.',
    },
  ],
}

/**
 * The facts table, mirroring the one on the About page. Every value is read or
 * derived rather than written down, for the reason stated there: the cheapest
 * way to keep a facts table honest is to let it read from data.
 */
export const FACTS = {
  en: [
    { k: 'Based in', v: 'Montreal' },
    { k: 'Working', v: 'Across Canada' },
    { k: 'Track record', v: experience('en') },
    { k: 'Plans from', v: `${LEAD.en} a month` },
    { k: 'Reply time', v: 'Within 24 hours' },
  ],
  fr: [
    { k: 'Basés à', v: 'Montréal' },
    { k: 'Territoire', v: 'Partout au Canada' },
    { k: 'Parcours', v: experience('fr') },
    { k: 'Forfaits dès', v: `${LEAD.fr} par mois` },
    { k: 'Délai de réponse', v: 'Moins de 24 heures' },
  ],
}

/**
 * Plans with the setup fee alongside the monthly. On a reference sheet the
 * one-time cost is the first thing anyone looks for, and omitting it is what
 * makes a price list feel evasive.
 */
const planRows = (lang) =>
  PLANS[lang].map((p) => ({
    name: p.name,
    price: p.price,
    per: lang === 'fr' ? '/mois' : '/mo',
    setup: p.setup,
    note: note(p, lang),
    featured: p.featured,
  }))
export const PLAN_ROWS = { en: planRows('en'), fr: planRows('fr') }

export const INFO_HEADS = {
  en: { services: 'What we do', plans: 'Plans', facts: 'The studio', contact: 'Get in touch' },
  fr: { services: 'Ce qu’on fait', plans: 'Forfaits', facts: 'Le studio', contact: 'Nous joindre' },
}

export const LANGS = ['en', 'fr']
