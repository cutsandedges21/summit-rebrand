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
 * mark. Links that leave /fr for a page that only exists in English say so; the
 * ones that have a French version are listed in lib/head.js.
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
        { to: '/services#branding', label: 'Branding' },
        { to: '/pricing', label: 'Pricing' },
        { to: '/about', label: 'About' },
        { to: '/contact', label: 'Contact' },
      ],
    },
    where: ['Based in Montréal.', 'Websites for clinics.'],
    hero: {
      heading: "Your clinic's website \nlive in *14 days*",
      sub: 'A clinic website that answers price questions and points clients to booking, so you can stay with your patients',
      cta: { label: 'See the work', to: '/portfolio' },
    },
    trust: ['Live in 14 days', 'French and English included', 'Love it or your money back'],
    work: {
      label: 'Selected work',
      preview: 'preview',
      live: 'View live site',
      newTab: 'opens in a new tab',
      all: `All ${BUILDS.length} builds`,
    },
    record: 'Track record',
    process: { label: 'How this works', heading: 'Four steps, \nstart to finish' },
    pricing: { label: 'Pricing', heading: 'Four ways to work together' },
    contact: {
      label: 'Contact',
      heading: 'Tell us what the site \nhas to *do*',
      body: 'Write to us and get a real reply from whoever will build it, usually within 24 hours. Then we set up a discovery call to go over your clinic, your goals and what the site has to do. Nothing to prepare.',
      instagram: 'Message us on Instagram',
      faq: { label: 'Questions first', to: '/faq' },
    },
    footer: {
      reach: 'No form to fill in first. Reach us at',
      founder: 'Founder:',
      columns: [
        {
          label: 'What we do',
          items: [
            ...SERVICES.en.map((s) => ({ label: s.title, to: '/services' })),
            { label: 'Branding', to: '/services#branding' },
          ],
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
        { to: '/fr/services', label: 'Services' },
        { to: '/fr/services#branding', label: 'Marque' },
        { to: '/fr/forfaits', label: 'Forfaits' },
        { to: '/fr#contact', label: 'Nous joindre' },
      ],
    },
    where: ['Basés à Montréal.', 'Des sites web pour les cliniques.'],
    hero: {
      heading: 'Le site web de votre clinique \nen ligne en *14 jours*',
      sub: 'Un site de clinique qui répond aux questions de prix et dirige vos clients vers la réservation, pour que vous restiez auprès de vos patients',
      cta: { label: 'Voir nos réalisations', to: '/fr#work' },
    },
    trust: [
      'En ligne en 14 jours',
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
    pricing: { label: 'Forfaits', heading: 'Quatre façons de travailler ensemble' },
    contact: {
      label: 'Nous joindre',
      heading: 'Dites-nous à quoi \nvotre site doit *servir*',
      body: 'Écrivez-nous et recevez une vraie réponse de la personne qui va bâtir votre site, habituellement en moins de 24\u00a0heures. Ensuite, on planifie un appel découverte pour parler de votre clinique, de vos objectifs et de ce que le site doit faire. Rien à préparer.',
      instagram: 'Écrivez-nous sur Instagram',
      faq: { label: 'Questions fréquentes', to: '/fr/faq' },
    },
    footer: {
      reach: 'Pas de formulaire à remplir. Écrivez-nous à',
      founder: 'Fondé par',
      columns: [
        {
          label: "Ce qu'on fait",
          items: [
            ...SERVICES.fr.map((s) => ({ label: s.title, to: '/fr/services' })),
            { label: 'Image de marque', to: '/fr/services#branding' },
          ],
        },
        {
          label: 'Commencez ici',
          items: [
            { label: 'Réalisations', to: '/fr#work' },
            { label: 'Forfaits', to: '/fr/forfaits' },
            { label: 'Questions fréquentes', to: '/fr/faq' },
            { label: 'Nous joindre', to: '/fr#contact' },
          ],
        },
        {
          label: 'Mentions légales',
          items: [
            { label: 'Politique de confidentialité', to: '/fr/politique-de-confidentialite' },
            { label: 'Conditions de service', to: '/fr/conditions-de-service' },
          ],
        },
      ],
    },
  },
}
