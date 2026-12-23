import { BRAND } from './brand.js'
import { BUILDS } from './builds.js'
import { SERVICES } from './services.js'

/**
 * Every word in the nav, on the homepage and in the footer, in both languages.
 *
 * The two versions sit side by side so one cannot be changed without the other
 * being obviously stale, and tests/unit/french.test.jsx checks they keep the
 * same shape. Plans and add-ons are in lib/plans.js, the process in
 * lib/process.js.
 *
 * In headings "*run*" is the italic and a newline is an authored line break.
 * lib/rich.js turns both into elements.
 *
 * The French is written for Québec rather than translated word for word: "on"
 * for "we", a non-breaking space before a colon, and no space before a question
 * mark. Links that leave /fr for a page that only exists in English say so.
 */
export const COPY = {
  en: {
    nav: {
      home: `${BRAND}, home`,
      open: 'Open menu',
      close: 'Close menu',
      language: 'Language',
      links: [
        { to: '/portfolio', label: 'Portfolio' },
        { to: '/services', label: 'Services' },
        { to: '/pricing', label: 'Pricing' },
        { to: '/about', label: 'About' },
        { to: '/contact', label: 'Contact' },
      ],
    },
    where: ['Based in Montreal.', 'Working across Canada.'],
    hero: {
      heading: "Your shop's website, \nlive in *7 days*.",
      sub: 'We turn your brand into a digital experience people notice, remember, and want to come back to',
      cta: { label: 'See the work', to: '/portfolio' },
    },
    trust: ['Live in 7 days', 'French and English included', 'Love it or your money back'],
    work: {
      label: 'Selected work',
      preview: 'preview',
      live: 'View live site',
      newTab: 'opens in a new tab',
      all: `All ${BUILDS.length} builds`,
    },
    record: 'Track record',
    process: { label: 'How this works', heading: 'Four steps, \nstart to finish' },
    pricing: { label: 'Pricing', heading: 'Three ways to work together' },
    contact: {
      label: 'Contact',
      heading: 'Tell us what the site \nhas to *do*',
      body: 'Write to us and get a real reply from whoever will build it, usually within 24 hours. No discovery call you have to dress up for.',
      instagram: 'Message us on Instagram',
      faq: 'Questions first',
    },
    footer: {
      reach: 'No form to fill in first. Reach us at',
      founder: 'Founder:',
      columns: [
        {
          label: 'What we do',
          items: SERVICES.map((s) => ({ label: s.title, to: '/services' })),
        },
        {
          label: 'Start here',
          items: [
            { label: 'The work', to: '/portfolio' },
            { label: 'Pricing', to: '/pricing' },
            { label: 'Questions', to: '/faq' },
            { label: 'About', to: '/about' },
          ],
        },
        {
          label: 'Legal',
          items: [
            { label: 'Privacy Policy', to: '/privacy-policy' },
            { label: 'Terms of Service', to: '/terms-of-service' },
          ],
        },
      ],
    },
  },

  fr: {
    nav: {
      home: `${BRAND}, accueil`,
      open: 'Ouvrir le menu',
      close: 'Fermer le menu',
      language: 'Langue',
      links: [
        { to: '/fr#work', label: 'Réalisations' },
        { to: '/fr#process', label: 'Démarche' },
        { to: '/fr#pricing', label: 'Forfaits' },
        { to: '/fr#add-ons', label: 'Options' },
        { to: '/fr#contact', label: 'Nous joindre' },
      ],
    },
    where: ['Basés à Montréal.', 'Au service de tout le Canada.'],
    hero: {
      heading: 'Le site web de votre commerce, \nen ligne en *7 jours*.',
      sub: 'On transforme votre marque en une expérience numérique que les gens remarquent, retiennent et ont envie de revoir',
      cta: { label: 'Voir nos réalisations', to: '/fr#work' },
    },
    trust: [
      'En ligne en 7 jours',
      'Français et anglais inclus',
      'Satisfaction garantie ou argent remis',
    ],
    work: {
      label: 'Quelques réalisations',
      preview: 'aperçu',
      live: 'Voir le site en ligne',
      newTab: "s'ouvre dans un nouvel onglet",
      all: `Voir les ${BUILDS.length} réalisations (en anglais)`,
      categories: {
        'Hospitality & wellness': 'Hôtellerie et bien-être',
        'Food & drink': 'Restauration',
        Retail: 'Commerce de détail',
        'Studio & brand': 'Studio et marque',
        Technology: 'Technologie',
        Automotive: 'Automobile',
        'Local trade': 'Services locaux',
      },
      // One per build shown on the homepage; the rest only appear on /portfolio.
      blurbs: {
        aurora:
          'Maillots de bain faits à la main. Une coupe, sept couleurs, et une page qui prend la teinte du modèle que vous regardez.',
        'cuts-and-edges':
          'Entretien de pelouse, présenté comme un beau magazine plutôt que comme un dépliant. Images de drone, grand titre à empattements et services numérotés.',
        'air-center':
          "Avant-goût d'une marque. Trois lettres, une ligne de texte, un bouton, et rien d'autre à l'écran.",
        'da-maria':
          "Restaurant italien. Le menu, les réservations et l'ambiance de la salle, avec le bouton pour réserver toujours à portée de pouce.",
        drinksom:
          "Marque de boissons. Un produit, une promesse, et un bouton de liste d'attente à la place de la boutique.",
        gloryn:
          "Esthétique automobile. Éclairage d'ambiance et plafonds étoilés, vendus de la seule façon possible\u00a0: en les montrant.",
      },
    },
    record: 'Notre expérience',
    process: { label: 'Comment ça marche', heading: 'Quatre étapes, \ndu début à la fin' },
    pricing: { label: 'Forfaits', heading: 'Trois façons de travailler ensemble' },
    contact: {
      label: 'Nous joindre',
      heading: 'Dites-nous à quoi \nvotre site doit *servir*',
      body: 'Écrivez-nous et recevez une vraie réponse de la personne qui va bâtir votre site, habituellement en moins de 24\u00a0heures. Pas besoin de vous mettre sur votre 31 pour un appel.',
      instagram: 'Écrivez-nous sur Instagram',
      faq: 'Questions fréquentes (en anglais)',
    },
    footer: {
      reach: 'Pas de formulaire à remplir. Écrivez-nous à',
      founder: 'Fondé par',
      columns: [
        {
          label: "Ce qu'on fait",
          items: [
            { label: 'Design' },
            { label: 'Développement' },
            { label: 'Référencement' },
            { label: 'Entretien et croissance' },
          ],
        },
        {
          label: 'Commencez ici',
          items: [
            { label: 'Réalisations', to: '/fr#work' },
            { label: 'Forfaits', to: '/fr#pricing' },
            { label: 'Options', to: '/fr#add-ons' },
            { label: 'Nous joindre', to: '/fr#contact' },
          ],
        },
        {
          label: 'Mentions légales',
          items: [
            { label: 'Politique de confidentialité (en anglais)', to: '/privacy-policy' },
            { label: 'Conditions de service (en anglais)', to: '/terms-of-service' },
          ],
        },
      ],
    },
  },
}
