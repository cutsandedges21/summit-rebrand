/**
 * The services page, in both languages. The footer lists the English and French
 * titles too, and the info sheet in posters/copy.mjs prints the English ones.
 * The branding block on the same page is in data/service-sections.js.
 */
export const SERVICES = {
  en: [
    {
      title: 'Design',
      blurb: 'Built around your business, not a template someone else already bought.',
      includes: [
        'Custom design',
        'Phone-first layouts',
        'Copy and layout aimed at conversion',
        'Animated and 3D elements where they earn their place',
      ],
    },
    {
      title: 'Development',
      blurb: 'Fast, modern, and still working in two years.',
      includes: [
        'React build',
        'Booking and scheduling systems',
        'Speed optimisation',
        'Tested across browsers',
      ],
    },
    {
      title: 'SEO',
      blurb: 'Set up so people nearby can find you on Google, then call or book.',
      includes: [
        'Local SEO',
        'On-page optimisation and schema',
        'Core Web Vitals',
        'Google Business Profile',
      ],
    },
    {
      title: 'Care and growth',
      blurb: 'We keep it fast, secure and improving. Nothing for you to do.',
      includes: [
        'Hosting, security and updates',
        'Uptime monitoring',
        'Monthly analytics report (Growth plan or add-on)',
        'Ongoing edits and optimisation',
      ],
    },
  ],
  fr: [
    {
      title: 'Design',
      blurb: "Conçu autour de votre clinique, pas d'un gabarit que quelqu'un d'autre a déjà acheté.",
      includes: [
        'Design sur mesure',
        "Pensé d'abord pour le téléphone",
        'Textes et mise en page conçus pour convertir',
        'Éléments animés et 3D quand ils ont leur place',
      ],
    },
    {
      title: 'Développement',
      blurb: 'Rapide, moderne, et toujours fonctionnel dans deux ans.',
      includes: [
        'Site bâti avec React',
        'Systèmes de réservation et de rendez-vous',
        'Optimisation de la vitesse',
        'Testé sur plusieurs navigateurs',
      ],
    },
    {
      title: 'Référencement',
      blurb: 'Configuré pour que les gens du coin vous trouvent sur Google, puis appellent ou réservent.',
      includes: [
        'Référencement local',
        'Optimisation des pages et données structurées',
        'Core Web Vitals',
        "Profil d'entreprise Google",
      ],
    },
    {
      title: 'Entretien et croissance',
      blurb: "On garde votre site rapide et sécurisé, et on l'améliore. Rien à faire de votre côté.",
      includes: [
        'Hébergement, sécurité et mises à jour',
        'Surveillance de la disponibilité',
        'Rapport statistique mensuel (forfait Croissance ou option)',
        'Modifications et optimisation en continu',
      ],
    },
  ],
}

/** The words around them. */
export const SERVICES_PAGE = {
  en: {
    label: 'What we do',
    statement:
      'Most sites fail at one specific job. Ours are built backwards from that job — the booking, the phone call, the first visit — and everything else on the page has to earn its place against it.',
    covers: 'What it covers',
    process: 'Our process',
    pricing: { label: 'See pricing', to: '/pricing' },
    work: { label: 'Or see the work', to: '/portfolio' },
  },
  fr: {
    label: "Ce qu'on fait",
    statement:
      "La plupart des sites échouent à une tâche bien précise. Les nôtres sont bâtis à partir de cette tâche\u00a0: la réservation, l'appel, la première visite. Tout le reste de la page doit mériter sa place.",
    covers: 'Ce qui est couvert',
    process: 'Notre démarche',
    pricing: { label: 'Voir les forfaits', to: '/fr/forfaits' },
    work: { label: 'Ou voir nos réalisations', to: '/fr#work' },
  },
}
