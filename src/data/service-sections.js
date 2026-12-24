/**
 * Every word in the two clinic service sections, in both languages, in the same
 * side-by-side shape as lib/copy.js. tests/unit/service-sections.test.jsx checks
 * the two versions keep the same shape.
 *
 * `to` is where a link leads: section ids on the homepage, the same in both
 * languages. The four extras are all priced in the add-ons list.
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
        { title: 'Website design', body: 'Custom, bilingual sites, live in 7 days.', to: '#pricing' },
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
        { title: 'Conception de site web', body: 'Un site bilingue, sur mesure, en ligne en 7 jours.', to: '#pricing' },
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
  },
}
