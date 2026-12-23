/**
 * Builds every image that is made FROM the logo: the favicon set and the share
 * image. Run it again if the logo changes:
 *
 *   node scripts/build-brand.mjs
 *
 * Two sources go in:
 *
 *   docs/brand/logo-original.png   the artwork as supplied, on its paper
 *   public/brand/logo.svg          the same mark traced to vector, cropped to
 *                                  its own edges. The site draws this one.
 *
 * The full logo is unreadable at 16px, so the icons use its own first letter
 * over its own yellow rather than a shrunken wordmark. Browser tabs get the
 * letter on a disc, which holds up on light and dark tab bars alike. Phone home
 * screens have room, so there the letter crosses the yellow shape on paper, the
 * way it does in the logo.
 */
import { readFile, writeFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PAPER = '#f8f4eb' // the stock in logo-original.png

const logo = await readFile(resolve(ROOT, 'public/brand/logo.svg'), 'utf8')
const [shape, letters] = [...logo.matchAll(/<path fill="(#[0-9a-f]{6})"[^>]* d="([^"]+)"/g)].map(
  ([, fill, d]) => ({ fill, d }),
)

const boxOf = (d) => {
  const n = d.match(/-?\d+(\.\d+)?/g).map(Number)
  const x = n.filter((_, i) => i % 2 === 0)
  const y = n.filter((_, i) => i % 2 === 1)
  return { x: Math.min(...x), y: Math.min(...y), r: Math.max(...x), b: Math.max(...y) }
}

// The first letter: the leftmost outline in the ink path.
const m = letters.d.match(/M[^M]+/g).sort((a, b) => boxOf(a).x - boxOf(b).x)[0]

/** A path from the logo, centred on (cx, cy) and drawn `width` wide on a 100-unit tile. */
const place = (d, fill, cx, cy, width) => {
  const box = boxOf(d)
  const s = width / (box.r - box.x)
  const [ox, oy] = [-(box.x + box.r) / 2, -(box.y + box.b) / 2]
  return `<path fill="${fill}" d="${d}" transform="translate(${cx} ${cy}) scale(${s.toFixed(4)}) translate(${ox.toFixed(1)} ${oy.toFixed(1)})"/>`
}

const tile = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Mossimo Studio">${body}</svg>\n`

const tab = tile(
  `<circle cx="50" cy="50" r="50" fill="${shape.fill}"/>${place(m, letters.fill, 50, 50, 80)}`,
)
// Full bleed and square: iOS and Android cut their own corners.
const app = tile(
  `<rect width="100" height="100" fill="${PAPER}"/>${place(shape.d, shape.fill, 55, 47, 78)}${place(m, letters.fill, 47, 55, 68)}`,
)

const png = (svg, size) =>
  sharp(Buffer.from(svg), { density: 72 * Math.max(1, (size * 4) / 100) })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer()

/** An .ico is a small directory followed by ordinary PNG files. */
const ico = (images) => {
  const head = Buffer.alloc(6 + images.length * 16)
  head.writeUInt16LE(1, 2)
  head.writeUInt16LE(images.length, 4)
  let offset = head.length
  images.forEach(({ size, data }, i) => {
    const at = 6 + i * 16
    head.writeUInt8(size, at)
    head.writeUInt8(size, at + 1)
    head.writeUInt16LE(1, at + 4)
    head.writeUInt16LE(32, at + 6)
    head.writeUInt32LE(data.length, at + 8)
    head.writeUInt32LE(offset, at + 12)
    offset += data.length
  })
  return Buffer.concat([head, ...images.map((i) => i.data)])
}

const out = async (path, data) => {
  await writeFile(resolve(ROOT, 'public', path), data)
  console.log(`  public/${path}  ${(data.length / 1024).toFixed(1)} kB`)
}

await out('favicon/favicon.svg', Buffer.from(tab))
for (const size of [16, 32]) await out(`favicon/favicon-${size}.png`, await png(tab, size))
await out(
  'favicon.ico',
  ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(tab, size) })))),
)
await out('favicon/apple-touch-icon.png', await png(app, 180))
for (const size of [192, 512]) await out(`favicon/icon-${size}.png`, await png(app, size))

// The share image is the artwork itself, paper and all, cut to 1200x630 around
// the mark. JPEG because WhatsApp drops previews much over 300 kB, and the
// paper grain makes a PNG of this several times that.
const art = sharp(resolve(ROOT, 'docs/brand/logo-original.png'))
const { width } = await art.metadata()
const height = Math.round((width * 630) / 1200)
const mark = boxOf(shape.d)
const middle = (mark.y + boxOf(letters.d).b) / 2
await out(
  'brand/og.jpg',
  await art
    .extract({ left: 0, top: Math.round(middle - height / 2), width, height })
    .resize(1200, 630)
    .jpeg({ quality: 86, mozjpeg: true })
    .toBuffer(),
)
