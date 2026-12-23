import { BRAND, SITE_URL } from './brand.js'

/**
 * What the two homepages tell search engines and link previews.
 *
 * index.html carries the English set as plain text. vite.config.js swaps in the
 * French set to write fr/index.html, because Facebook, WhatsApp and iMessage
 * read the file and never run the app. components/Layout.jsx applies the same
 * values when a visitor moves between the two without a reload.
 */
export const HEAD = {
  en: {
    htmlLang: 'en',
    title: `${BRAND} — websites for businesses that answer the phone`,
    description:
      'We design, build and look after websites for local businesses. Based in Montreal, working across Canada.',
    ogDescription:
      'Websites for businesses that answer the phone. Design, build, local SEO and upkeep — Montreal.',
    ogLocale: 'en_CA',
    url: `${SITE_URL}/`,
  },
  fr: {
    htmlLang: 'fr-CA',
    title: `Votre site web en ligne en 7 jours — ${BRAND}`,
    description:
      "On conçoit, on bâtit et on entretient des sites web pour les commerces d'ici. Basés à Montréal, au service de tout le Canada.",
    ogDescription:
      'Le site web de votre commerce, en ligne en 7 jours. Design, développement, référencement local et entretien, à Montréal.',
    ogLocale: 'fr_CA',
    url: `${SITE_URL}/fr`,
  },
}
