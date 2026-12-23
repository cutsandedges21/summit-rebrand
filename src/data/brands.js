/**
 * The brands shown in "Brand & Creative". One entry here is one board on the
 * site, in this order. To add a brand, copy the Verglas entry, change the values
 * and put its images in public/images/brands/<slug>/.
 *
 * isConcept
 *   true   the board carries a "Concept" badge.
 *   false  no badge. Only for work a real client commissioned.
 *   Leave it out and the badge still shows, so a forgotten field can never pass
 *   a concept off as client work. Never show a real company's name or logo on a
 *   board without the badge.
 *
 * Text is either { en, fr } or one plain string when both languages match.
 *
 * colors   used by the board itself: `ground` behind the logo, `ink` for the
 *          logo text and icons. Pick two that contrast well.
 * fonts    `url` is the Google Fonts stylesheet that loads both families.
 * icons    `icon` is a name from components/BrandIcon.jsx, or the path of an SVG.
 *
 * Images: until a file exists the board draws a tile in the brand's own colours.
 * In `npm run dev` that tile also prints the path it is waiting for. Suggested
 * sizes: logo SVG (or a transparent PNG 1200 wide), elements 1000x1250, and for
 * applications the `ratio` given on each one, about 1600 on the long side.
 */
export const BRANDS = [
  {
    slug: 'verglas',
    // Invented for this site: no such clinic is known to exist.
    isConcept: true,
    name: 'Verglas',
    kind: { en: 'Med spa, Montréal', fr: 'Clinique médico-esthétique, Montréal' },
    tagline: { en: 'Skin, clear as ice.', fr: 'La clarté à fleur de peau.' },
    logo: '/images/brands/verglas/logo.svg',
    purpose: {
      en: 'To make clinical skin care feel calm. Every treatment is explained in plain words, and you leave looking like yourself, a little brighter.',
      fr: "Rendre les soins médico-esthétiques apaisants. Chaque traitement est expliqué simplement, et vous repartez en étant vous-même, avec un peu plus d'éclat.",
    },
    colors: { ground: '#DCE8EA', ink: '#24413F' },
    palette: [
      { name: { en: 'Glaze', fr: 'Verglas' }, hex: '#DCE8EA' },
      { name: { en: 'First snow', fr: 'Première neige' }, hex: '#F4F6F4' },
      { name: { en: 'Spruce', fr: 'Épinette' }, hex: '#24413F' },
      { name: { en: 'Lichen', fr: 'Lichen' }, hex: '#A9B8A0' },
      { name: { en: 'Copper roof', fr: 'Toit de cuivre' }, hex: '#C0774F' },
    ],
    fonts: {
      url: 'https://fonts.googleapis.com/css2?family=Italiana&family=Hanken+Grotesk:wght@400;600&display=swap',
      headline: {
        name: 'Italiana',
        family: "'Italiana', Georgia, serif",
        sample: { en: 'Winter light, all year', fr: "La lumière d'hiver, à l'année" },
      },
      body: {
        name: 'Hanken Grotesk',
        family: "'Hanken Grotesk', system-ui, sans-serif",
        sample: {
          en: 'Your first visit starts with a conversation. We look at your skin, talk through the options and give you a clear price.',
          fr: 'Votre première visite commence par une conversation. On regarde votre peau, on discute des options et on vous donne un prix clair.',
        },
      },
    },
    icons: [
      { icon: 'laser', label: { en: 'Laser', fr: 'Laser' } },
      { icon: 'drop', label: { en: 'Hydration', fr: 'Hydratation' } },
      { icon: 'face', label: { en: 'Facials', fr: 'Visage' } },
      { icon: 'snowflake', label: { en: 'Cooling', fr: 'Cryo' } },
      { icon: 'calendar', label: { en: 'Booking', fr: 'Rendez-vous' } },
    ],
    elements: [
      {
        image: '/images/brands/verglas/element-1.jpg',
        alt: { en: 'Ice texture', fr: 'Texture de glace' },
      },
      {
        image: '/images/brands/verglas/element-2.jpg',
        alt: { en: 'Skin in soft window light', fr: "Peau à la lumière douce d'une fenêtre" },
      },
      {
        image: '/images/brands/verglas/element-3.jpg',
        alt: { en: 'Spruce branch under glaze ice', fr: "Branche d'épinette couverte de verglas" },
      },
    ],
    // Laid out two per row, each pair sharing one height, so `ratio` (width /
    // height) decides how wide a tile is. Order matters: 1 sits with 2, 3 with 4.
    applications: [
      {
        image: '/images/brands/verglas/social-post.jpg',
        label: { en: 'Social post', fr: 'Publication Instagram' },
        ratio: 4 / 5,
      },
      {
        image: '/images/brands/verglas/web-banner.jpg',
        label: { en: 'Web banner', fr: 'Bannière web' },
        ratio: 16 / 9,
      },
      {
        image: '/images/brands/verglas/business-card.jpg',
        label: { en: 'Business card', fr: 'Carte professionnelle' },
        ratio: 3 / 2,
      },
      {
        image: '/images/brands/verglas/storefront.jpg',
        label: { en: 'Storefront', fr: 'Vitrine' },
        ratio: 4 / 3,
      },
    ],
  },
]
