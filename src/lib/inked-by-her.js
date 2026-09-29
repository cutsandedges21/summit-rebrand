/**
 * Copy for the private proposal at /inked-by-her.
 *
 * Kept in lib rather than inline in the page for the same reason every other
 * page's words are: tests/unit/voice.test.js reads these modules and holds the
 * brand voice to "we", never "I". A proposal written for one reader is the copy
 * most likely to be rewritten in a hurry, so it gets the same guard.
 *
 * Nothing here invents a price. The plans come from lib/plans.js untouched; the
 * only additions are PLAN_NOTES, which frame what is already in those plans for
 * a tattoo artist rather than for a generic local business.
 *
 * The photography in public/proposals/inked-by-her/ is her own, taken from the
 * studio's public feed and cropped only to remove the viewer chrome that came
 * with the exports. It is shown back to her, in a proposal about it.
 */

export const PROPOSAL = {
  client: 'Inked by Her',
  artist: 'Séverine',
  place: 'Mauritius',
  studio: 'mossimo Studios',
  date: 'September 2026',
  email: 'mossimo.studios@gmail.com',
}

/** Prefilled so the reply lands already labelled. */
export const MAILTO = `mailto:${PROPOSAL.email}?subject=${encodeURIComponent(
  'Inked by Her — website',
)}`

export const HERO = {
  eyebrow: `Prepared for ${PROPOSAL.client}`,
  intro:
    "We went through the work before writing any of this — the One Piece chest piece, the poppy, the dotwork moth. Black and grey, full colour and blackwork, all held to the same standard, which is rarer than it sounds. The brand is already there too. What none of it has yet is somewhere of its own to live: right now it all sits on a feed, ordered by an algorithm, where last month's best piece is buried under this month's.",
  cta: 'See what we have in mind',
  portrait: {
    src: '/proposals/inked-by-her/artist.jpg',
    alt: `${PROPOSAL.artist} tattooing a client at the Inked by Her studio, under the studio's hat wordmark banner`,
    w: 635,
    h: 848,
    caption: `Inked by Her · ${PROPOSAL.place}`,
  },
}

export const META = [
  { k: 'Prepared for', v: `${PROPOSAL.artist} — ${PROPOSAL.client}` },
  { k: 'Prepared by', v: PROPOSAL.studio },
  { k: 'Date', v: PROPOSAL.date },
]

export const IDEA_INTRO =
  'Start with what already works: the hat is the mark, the mark is you, and it is the same on the banner, on the apron and on the feed. That consistency is the part most studios pay an agency to invent. What is missing is a place you own, doing four things a grid cannot.'

export const IDEAS = [
  {
    n: '01',
    title: 'The work goes first',
    body: 'No slideshow, no stock photography, no paragraph about passion above the fold. The site opens on your ink at a size a phone grid has never given it, and the first scroll is more of it.',
  },
  {
    n: '02',
    title: 'Style, stated plainly',
    body: 'Black and grey, colour, blackwork, fine line — grouped the way a client actually thinks, so someone who wants one of them can tell in three seconds that you do it, and do it properly.',
  },
  {
    n: '03',
    title: 'The nervous part, handled',
    body: 'Deposits, healing, aftercare, what a first session is really like. Answering that on the page settles the nerves that stop a first-timer from ever sending the message.',
  },
  {
    n: '04',
    title: 'One clear way in',
    body: 'An inquiry that asks for placement, size, reference and rough budget before it sends, then hands off to WhatsApp. You stop answering "how much for a small one" and start reading briefs.',
  },
]

export const WORK = {
  label: 'The work',
  intro:
    'Most artists pick one — black and grey, or colour, or blackwork — and stay there. Your feed has a One Piece chest piece with the smoke carrying it off the edge of the skin, a poppy with petal translucency that most colour work flattens, a moth in dotwork that is symmetrical to the millimetre, and orchids set inside hard geometry. That is four different disciplines at one standard.',
  outro:
    'Laid out together, the range reads as range. Scrolled past one post at a time, it reads as four different artists. That is the whole argument for a site, and it is already sitting in your camera roll.',
}

/**
 * Her own pieces, used to show the proposed gallery rather than to describe it.
 * Natural aspect ratios are kept and the layout is a masonry, because cropping
 * a tattoo to fit a tidy square is the opposite of the point being made.
 */
export const SHOTS = [
  {
    src: '/proposals/inked-by-her/luffy.jpg',
    w: 605,
    h: 803,
    alt: 'A black and grey chest piece of Luffy from One Piece, the portrait blending out into smoke at the edges',
    style: 'Black and grey realism',
    note: 'The smoke carries the piece off the edge of the skin instead of boxing it in.',
  },
  {
    src: '/proposals/inked-by-her/poppy.jpg',
    w: 554,
    h: 813,
    alt: 'A red poppy in colour realism across the upper back, its stem and leaves running down the spine',
    style: 'Colour realism',
    note: 'Petal translucency, which is the first thing most colour work flattens.',
  },
  {
    src: '/proposals/inked-by-her/moth.jpg',
    w: 757,
    h: 822,
    alt: 'A blackwork and dotwork moth across the upper back, wings spread beneath a sunburst of fine lines',
    style: 'Blackwork and dotwork',
    note: 'Symmetry held to the millimetre, with the stipple doing all the shading.',
  },
  {
    src: '/proposals/inked-by-her/orchid.jpg',
    w: 700,
    h: 840,
    alt: 'Pink orchids in colour realism down a forearm, overlaid with fine geometric circles and triangles',
    style: 'Colour and line',
    note: 'Photoreal florals against hard geometry, and neither one loses.',
  },
  {
    src: '/proposals/inked-by-her/otter.jpg',
    w: 425,
    h: 790,
    alt: 'A colour piece on a calf: an otter in a helmet and dreadlocks singing into a vintage microphone under a crown',
    style: 'Character work',
    note: 'Personality rather than likeness. A different muscle entirely.',
  },
]

export const BUILD = [
  {
    n: '01',
    title: 'A homepage that opens on ink',
    body: 'Full-width work above the fold, your name, one button. Designed on a phone first, because that is where every client will meet it.',
  },
  {
    n: '02',
    title: 'The portfolio, given room',
    body: 'Every piece at full size, sorted by style and placement, healed shots beside fresh ones. This is the part people will actually spend time in.',
  },
  {
    n: '03',
    title: 'What you take on — and what you do not',
    body: 'The styles you want more of, front and centre. Custom, flash, cover-ups, touch-ups — spelled out, so the wrong request stops arriving.',
  },
  {
    n: '04',
    title: 'The artist behind the name',
    body: 'Short, in your own words. Where you work, how you got here, what you like tattooing. People book a person, not a studio.',
  },
  {
    n: '05',
    title: 'What clients say afterwards',
    body: 'Reviews pulled forward from Google and Instagram and set where they do work — beside the booking step, not buried on a page nobody opens.',
  },
  {
    n: '06',
    title: 'Booking that arrives as a brief',
    body: 'Placement, size, reference images, budget, availability. It reaches you already sorted, and it can hand straight off to WhatsApp with the brief attached — the channel your clients already use.',
  },
  {
    n: '07',
    title: 'Found on Google, not just the explore page',
    body: `Set up to show for someone in ${PROPOSAL.place} searching for a tattoo artist, with your Google Business Profile pointing back at the site.`,
  },
]

export const APPROACH_INTRO =
  'There is no tattoo template here waiting to be recoloured. Every site is drawn around the brand in front of us and then built by hand. In your case the palette is already decided by the work — black, skin, bone, and colour saved for the pieces that earn it — which is a far better starting point than a mood board.'

export const APPROACH = [
  {
    title: 'Design',
    body: 'Drawn around Inked by Her — your palette, your type, your photography. You see it and say what is wrong before a line of code exists.',
  },
  {
    title: 'Build',
    body: 'Hand-built and fast. A gallery that stalls on a phone loses the client before the work gets a chance to.',
  },
  {
    title: 'Visibility',
    body: `Local SEO for ${PROPOSAL.place}, clean page structure, and a Google Business Profile that sends people somewhere worth landing.`,
  },
  {
    title: 'Care',
    body: 'Hosting, security, updates and edits after launch. New flash goes up without you touching anything technical.',
  },
]

export const OPTIONS_INTRO =
  'Three plans, each a flat monthly base rate plus a one-time build fee. The difference that matters is how much site there is and how hard it keeps working after launch.'

/**
 * One line per plan, framing what lib/plans.js already contains. No feature is
 * promised here that the plan does not list.
 */
export const PLAN_NOTES = {
  Launch: 'A sharp homepage and a gallery. Enough to look professional and take inquiries properly.',
  Growth:
    'Five to seven pages is exactly the site described above — homepage, portfolio, styles, about, reviews, booking — with nothing left out. It is also the first plan with local SEO and a Google Business Profile, which is what puts you in front of someone searching for an artist tonight instead of hoping they scroll past you.',
  Everything:
    'No page limit, unlimited content edits, ongoing SEO and a monthly report — for when the site changes as often as the flash does.',
}

export const BEST_FIT = 'Growth'

export const OPTIONS_NOTE =
  'Monthly prices are a base rate: they cover what the plan lists and nothing beyond it. Add-ons, extra pages and out-of-scope work are quoted and agreed before they ever reach an invoice, as are third-party costs like a domain. The full feature list and terms come with the quote — no surprises in either.'

/** Shown on the two quieter columns, which list four of their features. */
export const OPTIONS_TRUNCATED = 4

export const WHY = [
  {
    title: 'Custom to the artist',
    body: 'No template, no theme. The site is drawn around your work and your name, and it will not turn up on another artist somewhere else.',
  },
  {
    title: 'Built for the phone',
    body: 'Laid out on a phone screen first and scaled up from there. That is where nearly everyone will see it.',
  },
  {
    title: 'Made to turn a scroll into a booking',
    body: 'Every page has one obvious next step, and it is always the inquiry.',
  },
  {
    title: 'We stay on after launch',
    body: 'Updates, fixes and new work added under one flat monthly rate. Nothing for you to maintain.',
  },
]

export const CLOSING = {
  eyebrow: 'Next step',
  body: 'Nothing to sign and nothing to commit to. Tell us what feels right and what does not, and the next step is a real first look at your homepage, built around the pieces above.',
  cta: 'Start the conversation',
}
