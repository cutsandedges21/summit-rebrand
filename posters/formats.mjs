/**
 * Physical formats. Every length here is in INCHES, including the metric
 * format — Chromium's PDF page sizing takes CSS units, and mixing units across
 * this file is how a 3mm bleed quietly becomes a 3in one.
 *
 * `trim` is the finished size the guillotine cuts to. `bleed` is the extra
 * margin of background on every edge that gets cut away; artwork must reach the
 * bleed edge or a 1mm drift at the cutter leaves a white hairline down the
 * side. The PDF page is therefore trim + 2 × bleed.
 *
 * `pad` is the content inset measured from the TRIM, not from the page edge.
 * Nothing that has to be read may sit outside it.
 *
 * Type sizes are in points and set per format rather than derived from the
 * page width. Pure proportional scaling was tried first and breaks at the small
 * end: 2% of a tabloid is comfortable body copy, 2% of a business card is 5pt.
 */
const MM = 1 / 25.4

export const FORMATS = {
  tabloid: {
    label: 'Tabloid poster',
    use: 'Café corkboards, community boards, shop windows. The main poster.',
    trim: { w: 11, h: 17 },
    bleed: 0.125,
    pad: 0.75,
    pages: 1,
    shots: 9,
    qr: 1.5,
    lockup: 0.55,
    // How verbose the `info` reference sheet may be here. It is a property of
    // the format, not of the hook, because the same three columns that breathe
    // on a tabloid overflow a letter sheet that has already given 2.2in to a
    // tab strip — the first version painted the facts table straight through
    // the footer and the tear-off tabs.
    //   full    blurbs under every service, taglines under every plan
    //   dense   headings and numbers only, no supporting sentences
    //   stacked one column of service names, plus the entry price
    info: 'full',
    // The logo-led sheet. `width` is the share of the trim the logo takes.
    masthead: { width: 0.58 },
    type: { label: 11, head: 74, sub: 17, stat: 64, foot: 11, svc: 34, svcBody: 14 },
  },

  a3: {
    label: 'A3 poster',
    use: 'Same poster for metric print shops. Slightly wider and shorter.',
    trim: { w: 297 * MM, h: 420 * MM },
    bleed: 3 * MM,
    pad: 0.7,
    pages: 1,
    shots: 9,
    qr: 1.5,
    lockup: 0.55,
    info: 'full',
    masthead: { width: 0.58 },
    type: { label: 11, head: 76, sub: 17, stat: 66, foot: 11, svc: 35, svcBody: 14 },
  },

  tearoff: {
    label: 'Tear-off flyer',
    use: 'Boards where people take something away. Ten pull-tabs along the foot.',
    trim: { w: 8.5, h: 11 },
    bleed: 0.125,
    pad: 0.55,
    pages: 1,
    shots: 3,
    qr: 1.15,
    lockup: 0.55,
    info: 'dense',
    // The strip the tabs are cut from, measured up from the trim edge.
    //
    // tabQr is sized off the tab's WIDTH, which is the binding dimension: the
    // tab contents are rotated a quarter turn, so a 0.85in-wide tab gives the
    // code 0.85in to live in however long the strip is. It started at 0.52in
    // and that was too small to trust — a 41-module symbol at 0.52in puts each
    // module near 0.3mm, under what a phone resolves reliably. The tab is the
    // piece someone puts in a pocket and scans later, so it is the last QR on
    // the whole set that should be marginal.
    tabs: { count: 10, height: 2.2, qr: 0.66 },
    type: { label: 9.5, head: 42, sub: 13, stat: 38, foot: 9.5 },
  },


  card: {
    // Two PDF pages: front then back. Print double-sided, short-edge flip.
    label: 'Business card',
    use: 'Hand to someone. Front is the brand, back is the pitch and the code.',
    trim: { w: 3.5, h: 2 },
    bleed: 0.125,
    pad: 0.18,
    pages: 2,
    shots: 1,
    qr: 0.8,
    lockup: 0.62,
    info: 'stacked',
    type: { label: 6.5, head: 13, sub: 7.5, stat: 17, foot: 6 },
  },
}

/** Full page size including bleed on all four edges — what page.pdf() is given. */
export const pageSize = (f) => ({
  w: f.trim.w + f.bleed * 2,
  h: f.trim.h + f.bleed * 2,
})

/**
 * Which hooks a format can actually carry.
 *
 * `masthead` is posters only. A tear-off gives 2.2in of its height to the tab
 * strip, leaving 7.7in of frame, and the lockup at a size worth calling big
 * plus four services plus plans plus facts plus a footer measures 12.3in at the
 * sizes that stay legible — it was 6.8in over, and the only ways to close that
 * are shrinking the type or cutting the content. `tearoff` + `info` already
 * carries exactly the same information; it just leads with a headline instead
 * of the lockup.
 *
 * A business card cannot hold a nine-tile screenshot grid or a three-column
 * price table; forcing them in produces something technically rendered and
 * practically unreadable. It carries the three hooks that survive at 3.5×2 —
 * who this is, what the offer is, and the reference sheet, which reduces to a
 * short list rather than losing its point.
 */
export const SUPPORTED = {
  tabloid: ['statement', 'work', 'price', 'audit', 'proof', 'info', 'masthead'],
  a3: ['statement', 'work', 'price', 'audit', 'proof', 'info', 'masthead'],
  tearoff: ['statement', 'work', 'price', 'audit', 'proof', 'info'],
  card: ['statement', 'audit', 'info'],
}
