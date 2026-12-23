// NOTE: one build is named "Laser and Me", which the SINGULAR voice guard in
// tests/unit/voice.test.js would match on \bme\b. That is why BUILDS is NOT
// covered by the voice test — these are proper nouns, not brand voice. Do not
// add BUILDS to that check, and do not rename the build to satisfy it.
//
// NOTE: several entries — Piment, Meridian, Cuts and Edges, Gloryn Custom —
// are commissioned work for live businesses, not speculative builds. They were
// once barred for that reason, because every entry was labelled "concept build"
// and calling real work speculative was the false claim being avoided. Provenance
// is now declared per build (`own`, and `provenance` where the default sentence
// does not fit), so real work can be shown as real work. What must never happen
// is the reverse: a build described as ours that is not. See spec §2.
//
// Every blurb below was written with the screenshot open. Nothing here may
// assert a fact the image does not show — no phone numbers, no stockists, no
// industry that is only a guess. Vorszk and Air Center are brand-statement
// pages with no visible product or service, so they sit under 'Studio & brand'
// and their blurbs describe the page rather than guessing at the business.
//
// Six categories, never fewer than two builds in each. An earlier pass had
// eight for fourteen builds, which left four singletons and a filter row that
// read as padding. Grouped by what the site has to DO for its visitor — book,
// sell, explain, impress — rather than by industry label, because that is the
// axis a prospect actually shops on.
export const CATEGORIES = [
  'Hospitality & wellness',
  'Food & drink',
  'Retail',
  'Studio & brand',
  'Technology',
  'Automotive',
  'Local trade',
]

const CATALOGUE = [
  { slug: 'halcyon',        name: 'Halcyon',        category: 'Hospitality & wellness', image: '/builds/halcyon-hero.jpeg',         blurb: 'Day spa and retreat. Atmosphere doing the selling, with Book the only thing to click.',
    own: true,
    url: 'https://halcyon-spa-demo.vercel.app/',
    year: '2025',
    discipline: 'Design & build',
    challenge: 'A spa sells a feeling, but a website has to sell an appointment. The two pull in opposite directions: atmosphere wants space and quiet, booking wants to be unmissable.',
    approach: 'Let the photography carry the mood with almost no copy over it, and give Book exactly one place to live - fixed, always reachable, never competing with anything else on the page.',
    outcome: 'A page that feels unhurried and still puts a booking two taps away. Nothing on it asks the visitor to make a second decision.',
  },
  { slug: 'elixir',         name: 'Elixir',         category: 'Hospitality & wellness', image: '/builds/elixir-hotel-hero.jpeg',    blurb: 'City hotel. Rooms, rates and a booking flow that survives being used on a phone in a taxi.',
    own: true,
    url: 'https://elixir-hotel-demo.vercel.app',
    year: '2025',
    discipline: 'Design & build',
    challenge: 'Hotel booking usually happens on a phone, often in transit, often one-handed. Most hotel sites are built as though it happens on a desktop with time to spare.',
    approach: 'Rooms, rates and availability collapse into a single vertical flow with no modals and no horizontal scroll. Every tap target is sized for a thumb rather than a cursor.',
    outcome: 'A booking path that survives being used badly - in a taxi, on bad signal, with one hand - because none of it depends on precision.',
  },
  { slug: 'piment',         name: 'Piment',         category: 'Food & drink', image: '/builds/piment-hero.jpeg',          blurb: 'Restaurant. Menu, hours and a reservation link above the fold, because that is all anyone came for.',
    own: true,
    provenance: 'A commissioned build for a working restaurant — real work, not a concept piece.',
    url: 'https://piment-demo.vercel.app/',
    year: '2025',
    discipline: 'Design & build',
    challenge: 'Nearly everyone arriving at a restaurant site wants one of three things: the menu, the hours, or a table. Most restaurant sites bury all three under a photo carousel.',
    approach: 'Menu, hours and reservations sit above the fold and stay there. The atmosphere shots come after, for the people who kept scrolling because they had already decided.',
    outcome: 'The three things people actually came for are answered before any scrolling happens. Everything else is a bonus rather than an obstacle.',
  },
  { slug: 'drinksom',       name: 'Drinksom',       category: 'Retail',                 image: '/builds/drinksom-hero.jpeg',        blurb: 'Drinks brand. One product, one claim, and a waitlist button where the shop would be.',
    own: false,
    url: 'https://www.drinksom.eu/',
    year: '2025',
    discipline: 'Study',
    challenge: 'A single-product drinks brand has the opposite problem to a catalogue: too little to say, and a whole page to say it in. Padding it out reads as insecurity.',
    approach: 'One product, one claim, and a great deal of empty space treated as confidence rather than a gap. The call to action is the only element competing for attention.',
    outcome: 'A page short enough to read in full, which is rarer and more persuasive than a page long enough to seem thorough.',
  },
  { slug: 'khufus',         name: 'Khufus',         category: 'Food & drink', image: '/builds/khufus-hero.jpeg',          blurb: 'Restaurant. Heavy on photography, light on everything else.',
    own: false,
    url: 'https://khufus.com/',
    year: '2025',
    discipline: 'Study',
    challenge: 'Restaurant photography is the strongest asset most restaurants own, and the thing their websites most often shrink into thumbnails.',
    approach: 'Full-bleed imagery with type kept deliberately small and out of the way. The interface recedes until the visitor wants something from it.',
    outcome: 'The food does the persuading. The site\'s only job is to not interrupt it, then hand over a reservation link at the right moment.',
  },
  { slug: 'meridian',       name: 'Meridian',       category: 'Studio & brand',        image: '/builds/meridian-hero.png',         blurb: 'Design studio. A portfolio that gets out of the way of the work.',
    own: true,
    provenance: 'A commissioned build for a working design studio — real work, not a concept piece.',
    url: 'https://summitsites-agency.github.io/meridian-studio/',
    year: '2025',
    discipline: 'Design & build',
    challenge: 'A design studio\'s portfolio has to demonstrate taste through its own restraint. Over-designing it undermines the argument it is trying to make.',
    approach: 'An editorial grid, generous margins, and no interface flourishes at all. The work sits on the page at scale with nothing decorating it.',
    outcome: 'A portfolio that gets out of the way of the work - which for a studio is the entire pitch, made structurally rather than stated.',
  },
  { slug: 'monads',         name: 'Monads',         category: 'Technology',   image: '/builds/monads-hero.jpeg',          blurb: 'Enterprise IT consultancy. SAP and agile work introduced in one plain sentence, not a capability deck.',
    own: false,
    url: 'https://www.monads.ch/',
    year: '2025',
    discipline: 'Study',
    challenge: 'Enterprise consultancies default to capability decks: long lists of acronyms that tell a visitor nothing about whether they can help.',
    approach: 'Lead with a single plain sentence about what the work actually is, then let the detail unfold for the people who need it. No jargon above the fold.',
    outcome: 'A technical firm that reads as legible rather than impressive, which is the harder and more useful of the two.',
  },

  { slug: 'sterling',       name: 'Sterling',       category: 'Automotive',   image: '/builds/sterling-hero.jpeg',        blurb: 'Luxury car dealership. The marque, the lineup and the gallery up top — Reserve pinned to the corner.',
    own: true,
    url: 'https://sterling-motors-demo.vercel.app/',
    year: '2025',
    discipline: 'Design & build',
    challenge: 'Luxury automotive sites tend to bury the one thing a serious buyer wants: a way to reserve a specific car without a phone call.',
    approach: 'The marque, the lineup and the gallery lead, with Reserve pinned to the corner throughout so it is never more than a glance away.',
    outcome: 'Browsing and buying stop competing. The visitor can spend as long as they like in the gallery without losing the thread back to the enquiry.',
  },
  { slug: 'handhold',       name: 'Handhold',       category: 'Technology',   image: '/builds/handhold-hero.jpeg',        blurb: 'B2B software. One promise, one demo button, and a row of logos doing the rest of the work.',
    own: false,
    url: 'https://handhold.io',
    year: '2025',
    discipline: 'Study',
    challenge: 'B2B software has to explain something unfamiliar to a sceptical reader in the time it takes them to decide to leave.',
    approach: 'One promise, one demo action, and social proof doing the rest of the work instead of a feature matrix nobody reads.',
    outcome: 'A page that makes the product understood before it tries to make it wanted.',
  },

  { slug: 'air-center',     name: 'Air Center',     category: 'Studio & brand',        image: '/builds/aircenter-hero.jpg',        blurb: 'Brand teaser. Three letters, one line of copy, one button — and nothing else on the screen.',
    own: false,
    url: 'https://aircenter.space/',
    year: '2025',
    discipline: 'Study',
    challenge: 'A three-letter brand with no product to show has to make an abstraction feel like a place worth enquiring about.',
    approach: 'Three letters, one line of copy, one action, and nothing else on the screen. Scale and emptiness do all the work.',
    outcome: 'A teaser that reads as deliberate rather than unfinished - a distinction that rests entirely on spacing.',
  },
  { slug: 'brand-cosmetics',name: 'Brand Cosmetics',category: 'Retail',       image: '/builds/brand-cosmetics-hero.jpeg', blurb: 'Online beauty store. Product grid built to survive a catalogue three times the size.',
    own: true,
    url: 'https://brand-cosmetics.vercel.app/',
    year: '2025',
    discipline: 'Design & build',
    challenge: 'A cosmetics catalogue grows. A grid that looks elegant with twelve products often collapses at forty.',
    approach: 'A product grid designed against a catalogue three times the current size, so growth never forces a redesign.',
    outcome: 'A layout that will still hold when the range expands, which is the cheapest thing to get right early and the most expensive to retrofit.',
  },
  { slug: 'lamborghini',    name: 'Lamborghini',    category: 'Automotive',   image: '/builds/lamborghini-hero.jpeg',     blurb: 'Concept exercise. An excuse to build something loud and see how far the layout stretches.',
    own: true,
    url: 'https://lamborghini-centenario-showcase.vercel.app/',
    year: '2025',
    discipline: 'Concept exercise',
    challenge: 'A pure exercise: take a subject with no brief, no commission and no constraints, and find out where the layout language actually breaks.',
    approach: 'Push scale, contrast and motion further than any real project would tolerate, then see which decisions still hold up.',
    outcome: 'A useful map of the edges. Several restraint decisions elsewhere on this site came from finding out what too much looked like here.',
  },
  { slug: 'cuts-and-edges',  name: 'Cuts and Edges', category: 'Local trade',  image: '/builds/cutsandedges-hero.jpeg',    blurb: 'Lawn care, presented as editorial rather than trades. Drone footage, a serif masthead, and the services as a numbered list.',
    own: true,
    provenance: 'A commissioned build for a working lawn care company — real work, not a concept piece.',
    url: 'https://cutsandedges.vercel.app/',
    year: '2025',
    discipline: 'Design & build',
    challenge: 'Lawn care sites almost all look the same: a template, a stock photo of a mower, a quote form. Looking like every competitor is the fastest way to end up competing on price alone.',
    approach: 'Treat it as an editorial brand instead. Drone footage of the actual work, a serif masthead, a cream palette, and the services as a numbered list rather than a grid of icons. Built bilingual, EN and FR, because Montreal.',
    outcome: 'It reads like a company that takes the work seriously, which is the whole argument for charging more than the person using the template.',
  },
  { slug: 'gloryn',          name: 'Gloryn Custom',  category: 'Local trade',  image: '/builds/glorync-hero.jpeg',         blurb: 'Car aesthetics. Ambient lighting and starlight headliners, sold the only way they can be - by showing them.',
    own: true,
    provenance: 'A commissioned build for a working car aesthetics shop — real work, not a concept piece.',
    url: 'https://gloryncustom.com/',
    year: '2025',
    discipline: 'Design & build',
    challenge: 'Interior lighting is almost impossible to describe and immediate to recognise. Every word spent explaining it is a word that loses the reader.',
    approach: 'Lead with the work at full bleed, in the dark, where the lighting actually reads. Copy is kept to the few things a photograph cannot say.',
    outcome: 'The effect sells itself in the first second. The rest of the page only has to make booking easy.',
  },
  // `provenance` overrides the default "concept build, not commissioned" line,
  // which would be untrue here.
  { slug: 'heavn-one',       name: 'HEAVN One',      category: 'Retail',       image: '/builds/heavn-one-hero.jpg',        blurb: 'Desk luminaire. One product, photographed like an object rather than listed like a spec sheet.',
    own: true,
    // No url, so this has to say why — see the provenance test in
    // tests/unit/builds.test.js. It is also the honest line: nothing was
    // commissioned here and nothing is deployed.
    provenance: 'A concept piece, made from inspiration rather than a brief — not commissioned, and not deployed.',
    year: '2026',
    discipline: 'Concept exercise',
    challenge: 'A single premium product has to justify its price before it explains itself. Lead with the specification and it reads as hardware; lead with the claim and there is nothing to look at.',
    approach: 'Show the luminaire at scale and lit by its own light, and hold the numbers back until someone has scrolled far enough to want them.',
    outcome: 'The object does the persuading and the specification closes it, which is the order a considered purchase is actually made in.',
  },
  { slug: 'da-maria',        name: 'Da Maria',       category: 'Food & drink', image: '/builds/da-maria-hero.jpg',         blurb: 'Italian restaurant. Menu, reservations and the room itself, with the booking link never more than one tap away.',
    own: true,
    provenance: 'A commissioned build for a working restaurant — real work, not a concept piece.',
    url: 'https://da-maria-demo.vercel.app/',
    year: '2026',
    discipline: 'Design & build',
    challenge: 'A restaurant site carries four jobs at once — menu, reservations, the shop, and the atmosphere that makes someone want any of them. Most sites pick one and bury the rest a click deeper.',
    approach: 'Separate pages for menu, reservations and shop, each reachable from anywhere, with the photography carrying the room rather than a paragraph describing it.',
    outcome: 'The three things people came to do are one tap apart, and the atmosphere is doing its work behind them instead of standing in their way.',
  },
  { slug: 'aurora',          name: 'Aurora',         category: 'Retail',       image: '/builds/aurora-hero.jpg',           blurb: 'Handmade swimwear. One silhouette, seven colourways, and a page that takes on the colour of whichever one you are looking at.',
    own: true,
    provenance: 'A commissioned build, in progress — shown here before launch.',
    url: 'https://aurora-swimwear.vercel.app/',
    year: '2026',
    discipline: 'Design & build',
    challenge: 'A swim label with one silhouette and seven colourways has nothing to separate the products except colour, and colour is the first thing a grid of small thumbnails flattens.',
    approach: 'The page wears the colour. Hovering a shade, or opening it, tweens the whole ground to that tone and floats the garment straight onto the tint instead of parking it in a white box.',
    outcome: 'Seven near-identical products read as seven distinct things, because the page commits to one of them completely for as long as it is being looked at.',
  },
  // An inspiration piece, not a build — hence own: false and the Study
  // discipline. Every line below was written with the three captures open:
  // the day/night toggle, the 25-residence count and the New Golden Mile
  // location are all stated on the page itself.
  { slug: 'era-residence',   name: 'ERA Residence', category: 'Hospitality & wellness', image: '/builds/era-residence-hero.jpg',  blurb: 'Residences in Estepona. A masthead over open sky, a by day / by night switch, and an enquiry never further than the corner.',
    own: false,
    url: 'https://era-residence.com/',
    year: '2026',
    discipline: 'Study',
    challenge: 'A gated development of twenty-five homes is sold long before anyone can walk through one. The page has to carry a place that does not exist yet, to a buyer deciding on feeling first and floorplans second.',
    approach: 'A display masthead sits on open sky with the render underneath it, and a single by day / by night toggle re-lights the whole scene rather than opening a gallery. Select an Apartment and Book a call stay pinned in the corner through every section.',
    outcome: 'The scale of the typography and the quiet of the palette do the persuading, and the two things a serious enquirer needs are reachable from any point on a very long page.',
  },
]

/**
 * The running order, strongest first. CATALOGUE above stays grouped the way it
 * reads as data; this is the order a visitor meets the work in, and it is the
 * one thing about the list that is a judgement call rather than a fact, so it
 * lives on its own where it can be changed without touching a build's record.
 *
 * Anything not named here keeps its catalogue position and falls in behind —
 * sort is stable, so the tail stays put. A slug that no longer exists is
 * ignored rather than leaving a hole.
 */
const ORDER = [
  'aurora',
  'cuts-and-edges',
  'air-center',
  // Da Maria took Piment's place in the home page's top five on 2026-09-16.
  // Both are restaurants, so only one of them belongs in a five-slot teaser;
  // Piment stays immediately behind it rather than dropping to the catalogue
  // tail, which keeps the portfolio's running order intact.
  'da-maria',
  'drinksom',
  'piment',
  'khufus',
  'lamborghini',
  'brand-cosmetics',
  'gloryn',
  'elixir',
]

const rank = (build) => {
  const i = ORDER.indexOf(build.slug)
  return i === -1 ? ORDER.length : i
}

export const BUILDS = [...CATALOGUE].sort((a, b) => rank(a) - rank(b))

/**
 * The two live sites whose rows carry a "View live site" link, wherever the work
 * list is drawn. Owner's pick: change the slugs here and the links follow. Any
 * that fall outside the homepage's first five are added to it.
 */
export const LIVE_SITES = ['cuts-and-edges', 'gloryn']

/**
 * @param {typeof BUILDS} builds
 * @param {string} category - a value from CATEGORIES, or 'all'
 */
export function filterBuilds(builds, category) {
  if (category === 'all') return builds
  return builds.filter((b) => b.category === category)
}
