# Posters

Print artwork for promoting the studio in person. Generated from the site's own
tokens and data, so a price or a colour can never drift from mossimo.studio.

```bash
npm run posters          # everything, + verify the QR codes decode
```

Output lands in `posters/out/` (gitignored — it is reproducible). Open
`posters/out/index.html` first: it is a contact sheet of every preview, and each
thumbnail links to its PDF.

```bash
node posters/render.mjs --format=tabloid     # one format
node posters/render.mjs --hook=audit --lang=fr
node posters/render.mjs --previews           # PNGs only, fast while designing
node posters/check-safe-area.mjs            # after changing a layout
```

`check-safe-area.mjs` loads every sheet and asserts that no element paints
outside the area the guillotine is guaranteed to leave behind. Run it whenever a
layout changes — it takes a couple of minutes and it has already caught a
business card whose QR ran past the trim.

## What exists

Four formats × seven hooks × two languages, minus the combinations a small format
cannot carry (a business card gets no screenshot grid). The `info` sheet prints
at a density set per format — full on the posters, headings-and-numbers on the
tear-off, service names only on the card — because the same three columns that
breathe on a tabloid overflow a letter sheet that has already given 2.2in to
tabs.

`masthead` is offered on `tabloid` and `a3` only. A tear-off gives 2.2in of its
height to the tab strip, and the logo at a size worth calling big plus the
services, plans, facts and footer measures 12.3in against 7.7in of frame — the
only ways to close that are shrinking the type or cutting the content, and
`tearoff` + `info` already carries the same information.

| Format | Trim | Where it goes |
|---|---|---|
| `tabloid` | 11 × 17 in | Café corkboards, community boards, shop windows |
| `a3` | 297 × 420 mm | The same poster for metric print shops |
| `tearoff` | 8.5 × 11 in | Boards where people take something away — 10 pull-tabs |
| `card` | 3.5 × 2 in | Hand to someone. Two-sided |

| Hook | The pitch |
|---|---|
| `statement` | Logo and one line. No ask. For venues where a pitch reads badly |
| `work` | Nine real builds. Lets the design argue |
| `price` | The three plans, live from `src/lib/plans.js` |
| `audit` | Free site review. Best response rate for cold local outreach |
| `proof` | Seven years of web design, one person who answers |
| `info` | The reference sheet — services, plans with setup fees, studio facts |
| `masthead` | The same reference sheet, led by the logo with the services set large. **Posters only** |

## Sending these to a printer

**Send the PDFs, not the PNGs.** The PNGs are 144 dpi screen previews. The PDFs
carry live type, embedded fonts, bleed and crop marks, and stay sharp at any
size the shop rasterises them to.

Tell the shop:

- **Bleed is already included.** The PDF page is larger than the finished size —
  0.125 in on every edge (3 mm on A3). Crop marks show the trim. Do not ask them
  to "scale to fit"; that shrinks the artwork inside the page and the crop marks
  stop meaning anything.
- **Colour is RGB.** Fine for digital and short-run printing, which is what
  these quantities are. For offset, ask the shop to convert — the paper, ink and
  accent yellow all sit inside CMYK gamut and convert cleanly.
- **Stock:** uncoated. The design carries a paper grain and assumes ink sinking
  into a tooth. On gloss it will look like a screenshot of a poster.
- **`card`** is two PDF pages — front then back. Double-sided, short-edge flip.
- **`tearoff`** needs the tab strip along the foot **slit, not cut** — ten
  vertical cuts stopping at the dashed line.

## Before any print run

Print one tabloid at home, scaled to letter, and scan the QR with a phone from
three feet. `npm run posters` already decodes both the poster code and the
smallest tear-off tab code out of the rendered pixels at print resolution, but
that proves the artwork, not your printer's toner.

## Changing things

- **Copy** — `copy.mjs`. Both languages live side by side so one cannot be
  updated without the other being obviously stale.
- **Sizes, bleed, type scale** — `formats.mjs`.
- **Layout and design** — `print.css` and `template.mjs`.
- **Prices, stats, build list** — do not edit here. They are imported from
  `src/lib/`. Change them there and the posters follow.

`tests/unit/posters.test.js` guards the things that cannot be fixed once printed:
prices matching the site, French currency set as `69 $`, English copy in the
studio's plural voice, content inside the trim, QR codes big enough to scan.
