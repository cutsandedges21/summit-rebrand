/**
 * The three branding packages, in both languages. Same rule as lib/plans.js:
 * every figure is written once, as a number, and the words around it twice. The
 * pricing page, the questions and the Terms all read from here.
 *
 * `save` is worked out, not typed: Full Rebrand plus the Growth setup fee, less
 * the price of the two together. If any of the three prices moves, it moves.
 */
import { GROWTH, NBSP, PLANS, PRICING, money } from './plans.js'

const REFRESH = 799
const FULL = 2499
const BUNDLE = 2999
const EXTRA_ROUND = 75

const WORDS = {
  en: {
    refresh: {
      name: 'Brand Refresh',
      time: '2 weeks',
      features: [
        'Brand audit: site, Instagram, Google and signage',
        'Refined or new logo',
        'Colour palette',
        '2 fonts',
        '5-page brand guide',
        '5 Instagram templates',
      ],
    },
    full: {
      name: 'Full Rebrand',
      time: '3–4 weeks',
      features: [
        'Everything in Brand Refresh',
        '5-competitor review',
        'Positioning and messaging in French and English',
        'Icon set',
        '15-page brand book',
        'Applied mockups: social, business card, signage and web banner',
      ],
    },
    bundle: {
      name: 'Rebrand + Website',
      time: '3–4 weeks, then your site in 14 days',
      term: '12-month commitment',
      features: ['Everything in Full Rebrand', 'The Growth website plan'],
    },
  },
  fr: {
    refresh: {
      name: 'Refonte légère',
      time: '2 semaines',
      features: [
        'Audit de marque\u00a0: site, Instagram, Google et enseigne',
        'Logo retravaillé ou nouveau logo',
        'Palette de couleurs',
        '2 polices',
        'Guide de marque de 5 pages',
        '5 gabarits Instagram',
      ],
    },
    full: {
      name: 'Refonte complète',
      time: '3 à 4 semaines',
      features: [
        'Tout ce qui est dans la Refonte légère',
        'Analyse de 5 concurrents',
        'Positionnement et messages en français et en anglais',
        "Jeu d'icônes",
        'Guide de marque complet de 15 pages',
        'Mises en situation\u00a0: réseaux sociaux, carte professionnelle, enseigne et bannière web',
      ],
    },
    bundle: {
      name: 'Refonte + site web',
      time: '3 à 4 semaines, puis votre site en 14 jours',
      term: 'Engagement de 12 mois',
      features: ['Tout ce qui est dans la Refonte complète', 'Le forfait web Croissance'],
    },
  },
}

const packagesIn = (lang) => {
  const { refresh, full, bundle } = WORDS[lang]
  const growth = PLANS[lang].find((p) => p.id === GROWTH.id)
  return [
    { id: 'refresh', price: money[lang](REFRESH), ...refresh },
    { id: 'full', price: money[lang](FULL), ...full },
    {
      id: 'bundle',
      price: money[lang](BUNDLE),
      ...bundle,
      // What Growth adds is spelled out, so nobody has to scroll back up for it.
      features: [...bundle.features, ...growth.adds],
      monthly: `+ ${money[lang](GROWTH.monthly)}${PRICING[lang].perMonth}`,
      save: `${lang === 'fr' ? 'Économisez' : 'Save'} ${money[lang](FULL + GROWTH.setup - BUNDLE)}`,
    },
  ]
}

export const PACKAGES = { en: packagesIn('en'), fr: packagesIn('fr') }

/** Figures for the Terms. `sitePart` is what the package charges for the website. */
const termsIn = (lang) => ({
  extraRound: money[lang](EXTRA_ROUND),
  growthMonthly: money[lang](GROWTH.monthly),
  sitePart: money[lang](BUNDLE - FULL),
})
export const BRANDING_TERMS = { en: termsIn('en'), fr: termsIn('fr') }

/** The table under the cards. Values are positional against PACKAGES, as in COMPARE. */
const compareIn = (lang) => {
  const [refresh, full, bundle] = PACKAGES[lang]
  const per = PRICING[lang].perMonth
  const rows = {
    en: [
      ['Price', refresh.price, full.price, bundle.price],
      ['Monthly', false, false, `${money.en(GROWTH.monthly)}${per}`],
      ['Commitment', 'None', 'None', '12 months'],
      ['Timeline', '2 weeks', '3–4 weeks', '3–4 weeks + 14 days'],
      ['Brand audit', true, true, true],
      ['Logo, colours and 2 fonts', true, true, true],
      ['Instagram templates', '5', '5', '5'],
      ['Brand guide', '5 pages', '15 pages', '15 pages'],
      ['5-competitor review', false, true, true],
      ['Positioning and messaging', false, true, true],
      ['Icon set', false, true, true],
      ['Applied mockups', false, true, true],
      ['Growth website plan', false, false, true],
      ['Rounds of revisions', '2', '2', '2'],
    ],
    fr: [
      ['Prix', refresh.price, full.price, bundle.price],
      ['Par mois', false, false, `${money.fr(GROWTH.monthly)}${per}`],
      ['Engagement', 'Aucun', 'Aucun', '12 mois'],
      ['Échéancier', '2 semaines', '3 à 4 semaines', '3 à 4 semaines + 14 jours'],
      ['Audit de marque', true, true, true],
      ['Logo, couleurs et 2 polices', true, true, true],
      ['Gabarits Instagram', '5', '5', '5'],
      ['Guide de marque', '5 pages', '15 pages', '15 pages'],
      ['Analyse de 5 concurrents', false, true, true],
      ['Positionnement et messages', false, true, true],
      ["Jeu d'icônes", false, true, true],
      ['Mises en situation', false, true, true],
      ['Forfait web Croissance', false, false, true],
      ['Rondes de modifications', '2', '2', '2'],
    ],
  }
  return rows[lang].map(([label, ...values], i) => ({ label, values, strong: i < 2 }))
}
export const COMPARE_PACKAGES = { en: compareIn('en'), fr: compareIn('fr') }

export const BRANDING = {
  en: {
    label: 'Identity, visuals and brand applications',
    heading: 'Brand & Creative',
    once: 'one-time',
    note: `50% due before we start, 50% on delivery. 2 rounds of revisions included, extra rounds ${money.en(EXTRA_ROUND)} each. You own all final files once paid in full.`,
    compare: 'Compare branding packages',
    caption: 'What each branding package includes',
  },
  fr: {
    label: 'Identité, visuels et applications de marque',
    heading: 'Marque et création',
    once: 'paiement unique',
    note: `50${NBSP}% avant de commencer, 50${NBSP}% à la livraison. 2 rondes de modifications incluses, ${money.fr(EXTRA_ROUND)} par ronde additionnelle. Tous les fichiers finaux vous appartiennent une fois le projet payé en entier.`,
    compare: "Comparer les forfaits d'image de marque",
    caption: "Ce que comprend chaque forfait d'image de marque",
  },
}
