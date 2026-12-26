import { BRAND, SITE_URL } from './brand.js'

/**
 * What the site tells search engines and link previews.
 *
 * index.html carries the English set as plain text. vite.config.js swaps in the
 * French set to write the files under fr/, because Instagram, Facebook, WhatsApp
 * and iMessage read the file and never run the app. components/Layout.jsx applies
 * the same values when a visitor moves between pages without a reload.
 */
export const HEAD = {
  en: {
    htmlLang: 'en',
    title: `${BRAND} — websites for Montréal clinics`,
    description:
      'Bilingual websites for Montréal clinics, live in 14 days. We design, build and look after your site, in French and English.',
    ogTitle: `Your clinic's website, live in 14 days — ${BRAND}`,
    ogDescription:
      'Bilingual websites for Montréal clinics. Design, build, local SEO and upkeep. Love it or your money back.',
    ogLocale: 'en_CA',
  },
  fr: {
    htmlLang: 'fr-CA',
    title: `Sites web pour les cliniques de Montréal — ${BRAND}`,
    description:
      'Des sites web bilingues pour les cliniques de Montréal, en ligne en 14 jours. On conçoit, on bâtit et on entretient votre site, en français et en anglais.',
    ogTitle: `Le site web de votre clinique, en ligne en 14 jours — ${BRAND}`,
    ogDescription:
      'Des sites web bilingues pour les cliniques de Montréal. Design, développement, référencement local et entretien. Satisfaction garantie ou argent remis.',
    ogLocale: 'fr_CA',
  },
}

/**
 * Every page that exists in both languages, home first. The router, the EN / FR
 * toggle, the hreflang links and the files written under fr/ all read this list.
 * `title` is the French page's own name; the English ones are in Layout.jsx.
 */
export const PAGES = [
  { en: '/', fr: '/fr' },
  { en: '/services', fr: '/fr/services', title: 'Nos services' },
  { en: '/pricing', fr: '/fr/forfaits', title: 'Forfaits et prix' },
  { en: '/faq', fr: '/fr/faq', title: 'Questions fréquentes' },
  { en: '/terms-of-service', fr: '/fr/conditions-de-service', title: 'Conditions de service' },
  {
    en: '/privacy-policy',
    fr: '/fr/politique-de-confidentialite',
    title: 'Politique de confidentialité',
  },
]

/** The French head for one of those pages: the shared set under its own title. */
export const frenchHeadFor = ({ title }) =>
  title
    ? { ...HEAD.fr, title: `${title} — ${BRAND}`, ogTitle: `${title} — ${BRAND}` }
    : HEAD.fr

export const urlOf = (path) => `${SITE_URL}${path}`
