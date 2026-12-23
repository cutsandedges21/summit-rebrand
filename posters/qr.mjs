/**
 * The QR code, as inline SVG.
 *
 * SVG rather than a PNG because Chromium keeps it as vector in the PDF, so the
 * modules stay geometrically exact at any output size. A rasterised QR resampled
 * by a print RIP is the classic way to get soft module edges, and soft edges are
 * what makes a code scan on the fourth try instead of the first.
 *
 * Three settings here are the difference between a code that works on a wall
 * and one that does not:
 *
 *   margin 4   — the quiet zone, in modules. The spec requires four. Scanners
 *                use it to find the symbol's edge; trimmed to zero to "tidy up"
 *                the layout, the code becomes unreadable against a busy page.
 *   ink/paper  — brand ink on brand paper, ~17:1. Never the accent behind it:
 *                #f9ea55 against #1b1a15 reads as low contrast to a camera
 *                metering a whole wall, and yellow is the one colour a cheap
 *                sensor blows out first.
 *
 * The correction level is a trade, and the two places these print land on
 * opposite sides of it:
 *
 *   'Q' on posters — 25% of the symbol can be lost and still decode. A poster
 *                    goes on an outdoor corkboard, gets thumbtacked through,
 *                    gets a flyer stapled over one corner, and gets rained on.
 *                    At 1.5in the extra modules cost nothing: 0.45mm each is
 *                    still twice the print floor.
 *   'M' on tabs    — a tear-off is 0.66in, and at 'Q' that is a 37-module
 *                    symbol with 0.45mm modules, right at the edge of what a
 *                    phone resolves. 'M' drops it to 33 modules and 0.51mm.
 *                    The damage tolerance buys less here anyway: a tab is in
 *                    someone's pocket, not on a wall.
 */
import QRCode from 'qrcode'
import { COLOR } from './tokens.mjs'

export async function qrSvg(text, level = 'Q') {
  const svg = await QRCode.toString(text, {
    type: 'svg',
    margin: 4,
    errorCorrectionLevel: level,
    color: { dark: COLOR.ink, light: COLOR.paper },
  })

  // The library emits a fixed width/height plus an XML prolog. Both are dropped
  // so the symbol fills whatever box the layout gives it, and the viewBox it
  // keeps is what preserves the aspect ratio.
  return svg
    .replace(/<\?xml[^>]*\?>/, '')
    .replace(/ (width|height)="[^"]*"/g, '')
    .replace('<svg', '<svg preserveAspectRatio="xMidYMid meet"')
    .trim()
}
