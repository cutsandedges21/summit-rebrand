/**
 * Every word in the two clinic service sections on the homepage, and in the
 * branding block on the services page, in both languages, in the same
 * side-by-side shape as lib/copy.js. tests/unit/service-sections.test.jsx checks
 * the two versions keep the same shape.
 *
 * `to` is where a link leads: section ids on the homepage, the same in both
 * languages. The four extras are all priced in the add-ons list. The branding
 * block sits on another page, so its links carry the page too.
 *
 * Brands shown in section 02 live in data/brands.js.
 */
export const SERVICE_SECTIONS = {
  en: {
    websites: {
      number: '01',
      heading: 'Websites',
      feature: {
        image: '/images/work/featured-site.jpg',
        alt: 'Concept homepage for a clinic called Verglas, open in a browser',
        // The site shown is invented. Leave this out only for a real client's site.
        concept: 'Concept',
        title: 'Clinic websites built to book',
        body: 'Bilingual sites that turn visitors into appointments.',
        cta: 'Explore',
        to: '#pricing',
      },
      services: [
        { title: 'Website design', body: 'Custom, bilingual sites, live in 14 days.', to: '#pricing' },
        { title: 'Online booking', body: 'Let clients book treatments in a few taps.', to: '#add-ons' },
        { title: 'Google Business Profile', body: 'Show up when people search nearby.', to: '#add-ons' },
        { title: 'Instagram feed', body: 'Keep your site fresh with your latest work.', to: '#add-ons' },
        { title: 'Priority edits', body: 'Same-day updates when your treatments or prices change.', to: '#add-ons' },
      ],
    },
    brand: {
      number: '02',
      heading: 'Brand & Creative',
      body: 'Identity, visuals and brand applications from one studio.',
      board: {
        concept: 'Concept',
        purpose: 'Brand purpose',
        palette: 'Color palette',
        typography: 'Typography',
        headlineFont: 'Headlines',
        bodyFont: 'Body',
        iconography: 'Iconography',
        elements: 'Design elements',
        mark: 'Brand mark',
        applications: 'Branded applications',
      },
    },
    branding: {
      heading: 'Brand & Creative',
      feature: {
        image: '/images/brands/verglas/business-card.jpg',
        alt: 'Concept business cards for a clinic called Verglas',
        concept: 'Concept',
        title: 'Clinic brands people remember',
        body: 'Identity, visuals and brand applications from one studio.',
        cta: 'See branding prices',
        to: '/pricing#branding',
        board: { label: 'See the Verglas concept board', to: '/#brand' },
      },
      services: [
        { title: 'Brand audit', body: 'We go over your site, Instagram, Google and signage.', to: '/pricing#branding' },
        { title: 'Logo & identity', body: 'A refined or new logo, with its colours and fonts.', to: '/pricing#branding' },
        { title: 'Brand guidelines', body: 'One guide that keeps everything looking like you.', to: '/pricing#branding' },
        { title: 'Social templates', body: 'Instagram posts in your brand, ready to fill in.', to: '/pricing#branding' },
        { title: 'Signage & print', body: 'Your brand shown on your sign and business card.', to: '/pricing#branding' },
      ],
    },
  },

  fr: {
    websites: {
      number: '01',
      heading: 'Sites web',
      feature: {
        image: '/images/work/featured-site.jpg',
        alt: "Page d'accueil conceptuelle d'une clinique appelée Verglas, ouverte dans un navigateur",
        concept: 'Concept',
        title: "Des sites de clinique qui remplissent l'agenda",
        body: 'Des sites bilingues qui transforment vos visiteurs en rendez-vous.',
        cta: 'Découvrir',
        to: '#pricing',
      },
      services: [
        { title: 'Conception de site web', body: 'Un site bilingue, sur mesure, en ligne en 14 jours.', to: '#pricing' },
        { title: 'Réservation en ligne', body: 'Vos clients réservent leurs soins en quelques clics.', to: '#add-ons' },
        { title: "Profil d'entreprise Google", body: 'Soyez visible quand on cherche une clinique dans le coin.', to: '#add-ons' },
        { title: 'Fil Instagram', body: 'Un site toujours à jour, avec vos plus récentes réalisations.', to: '#add-ons' },
        { title: 'Modifications prioritaires', body: 'Vos soins ou vos prix changent? On met le site à jour le jour même.', to: '#add-ons' },
      ],
    },
    brand: {
      number: '02',
      heading: 'Marque et création',
      body: 'Identité, visuels et applications de marque, sous un même toit.',
      board: {
        concept: 'Concept',
        purpose: "Raison d'être",
        palette: 'Palette de couleurs',
        typography: 'Typographie',
        headlineFont: 'Titres',
        bodyFont: 'Texte courant',
        iconography: 'Iconographie',
        elements: 'Éléments graphiques',
        mark: 'Logo et signature',
        applications: 'Applications de marque',
      },
    },
    branding: {
      heading: 'Marque et création',
      feature: {
        image: '/images/brands/verglas/business-card.jpg',
        alt: "Cartes professionnelles conceptuelles d'une clinique appelée Verglas",
        concept: 'Concept',
        title: 'Des marques de clinique dont on se souvient',
        body: 'Identité, visuels et applications de marque, sous un même toit.',
        cta: "Voir les prix d'image de marque",
        to: '/fr/forfaits#branding',
        board: { label: 'Voir la planche concept Verglas', to: '/fr#brand' },
      },
      services: [
        { title: 'Audit de marque', body: 'On passe en revue votre site, Instagram, Google et votre enseigne.', to: '/fr/forfaits#branding' },
        { title: 'Logo et identité', body: 'Un logo retravaillé ou nouveau, avec ses couleurs et ses polices.', to: '/fr/forfaits#branding' },
        { title: 'Guide de marque', body: 'Un seul guide pour que tout vous ressemble.', to: '/fr/forfaits#branding' },
        { title: 'Gabarits pour les réseaux', body: 'Des publications Instagram à votre image, prêtes à remplir.', to: '/fr/forfaits#branding' },
        { title: 'Enseigne et imprimés', body: 'Votre marque mise en situation sur votre enseigne et votre carte.', to: '/fr/forfaits#branding' },
      ],
    },
  },
}
