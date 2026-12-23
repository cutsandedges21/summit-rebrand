/**
 * Renders every poster to a print-ready PDF and a screen preview.
 *
 *   node posters/render.mjs                    # everything
 *   node posters/render.mjs --format=tabloid   # one format
 *   node posters/render.mjs --hook=audit --lang=fr
 *   node posters/render.mjs --previews         # PNG only, fast iteration
 *   node posters/render.mjs --check-qr         # decode a rendered code and verify
 *
 * PDF rather than PNG as the deliverable because Chromium keeps type as vector
 * and embeds the fonts, so an 11×17 stays sharp however the shop rasterises it
 * — and because a print shop asked for "300 dpi" will accept a vector PDF from
 * anyone. The PNGs are for looking at on a screen, not for printing.
 *
 * Follows the Playwright pattern in scripts/capture-aurora.mjs.
 */
import { chromium } from 'playwright'
import { mkdir, writeFile, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { FORMATS, SUPPORTED, pageSize } from './formats.mjs'
import { buildHtml } from './template.mjs'
import { LANGS, URL } from './copy.mjs'
import { ROOT } from './tokens.mjs'

const OUT = resolve(ROOT, 'posters/out')
const args = process.argv.slice(2)
const flag = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1]
const has = (name) => args.includes(`--${name}`)

const only = { format: flag('format'), hook: flag('hook'), lang: flag('lang') }
const previewsOnly = has('previews')

// 1in = 96 CSS px. 1.5 gives a 144dpi preview: legible on screen, and small
// enough that forty of them do not turn into half a gigabyte.
const PREVIEW_SCALE = 1.5

// The HTML is written to disk and navigated to, rather than pushed in with
// setContent. A setContent document has an about:blank origin, and Chromium
// refuses to load file:// subresources into one — so every logo and every
// screenshot rendered as a broken-image icon while the type and the QR came out
// perfectly. Navigating to a real file:// URL puts the document in the same
// origin as the assets it is asking for.
const WORK = resolve(OUT, '.work')
await mkdir(WORK, { recursive: true })

const jobs = []
for (const [key, format] of Object.entries(FORMATS)) {
  if (only.format && only.format !== key) continue
  for (const hook of SUPPORTED[key]) {
    if (only.hook && only.hook !== hook) continue
    for (const lang of LANGS) {
      if (only.lang && only.lang !== lang) continue
      jobs.push({ key, format, hook, lang, name: `${lang}-${key}-${hook}` })
    }
  }
}

if (jobs.length === 0) {
  console.error('No posters match those filters.')
  process.exit(1)
}

const browser = await chromium.launch()

for (const job of jobs) {
  const page = pageSize(job.format)
  const ctx = await browser.newContext({
    viewport: { width: Math.round(page.w * 96), height: Math.round(page.h * 96) },
    deviceScaleFactor: PREVIEW_SCALE,
  })
  const tab = await ctx.newPage()

  const html = await buildHtml(job)
  const src = resolve(WORK, `${job.name}.html`)
  await writeFile(src, html, 'utf8')
  await tab.goto(pathToFileURL(src).href, { waitUntil: 'networkidle' })

  // Two separate waits, both load-bearing. networkidle says the font FILES
  // arrived; document.fonts.ready says the faces are applied and the text has
  // been laid out in them. Print between the two and the poster comes out in
  // whatever fallback Chromium reached for — which for Instrument Serif is
  // Georgia, at different metrics, so the headline rewraps.
  await tab.evaluate(() => document.fonts.ready)
  // networkidle means the image bytes arrived, not that they are decoded and
  // paintable. Screenshotting between the two gives a poster with holes where
  // the screenshots should be.
  await tab.evaluate(() =>
    Promise.all(Array.from(document.images).map((img) => img.decode().catch(() => {}))),
  )
  await tab.waitForTimeout(250)

  const sheets = await tab.locator('.sheet').all()
  for (const [i, sheet] of sheets.entries()) {
    const suffix = sheets.length > 1 ? `-${i === 0 ? 'front' : 'back'}` : ''
    await sheet.screenshot({ path: `${OUT}/${job.name}${suffix}.png` })
  }

  if (!previewsOnly) {
    await tab.pdf({
      path: `${OUT}/${job.name}.pdf`,
      width: `${page.w}in`,
      height: `${page.h}in`,
      printBackground: true,
      // No margin, and no header/footer. Chromium's default print margin would
      // shrink the artwork inside the page and every crop mark would lie.
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
      preferCSSPageSize: true,
    })
  }

  await ctx.close()
  console.log(`  ${job.name}${previewsOnly ? '' : '  (pdf + png)'}`)
}

/* ── verification ────────────────────────────────────────────────────────── */

/**
 * Re-renders the tear-off flyer at print resolution and returns ONE tab, so the
 * smallest QR on the set can be decoded at the density it will actually be
 * printed at rather than at preview density.
 *
 * One tab, not the whole strip, for two reasons. It is what a person actually
 * walks away with. And jsQR returns a single symbol per image: handed the full
 * strip it mixes finder patterns across ten adjacent codes and decodes none of
 * them, which reads as a failure of the artwork when it is a limit of the
 * decoder. Cropped to one tab the same pixels decode first time.
 */
async function printResTab(b) {
  const f = FORMATS.tearoff
  const page = pageSize(f)
  const ctx = await b.newContext({
    viewport: { width: Math.round(page.w * 96), height: Math.round(page.h * 96) },
    deviceScaleFactor: 300 / 96,
  })
  const p = await ctx.newPage()
  const html = await buildHtml({ format: f, key: 'tearoff', hook: 'audit', lang: 'en' })
  const src = resolve(WORK, 'check-tearoff.html')
  await writeFile(src, html, 'utf8')
  await p.goto(pathToFileURL(src).href, { waitUntil: 'networkidle' })
  await p.evaluate(() => document.fonts.ready)

  const name = '.check-one-tab.png'
  await p.locator('.tab').first().screenshot({ path: `${OUT}/${name}` })
  await ctx.close()
  return name
}

if (has('check-qr')) {
  const { default: jsQR } = await import('jsqr')
  const { default: sharp } = await import('sharp')

  // Decodes the rendered PIXELS, grain and all — not the string that went into
  // the encoder. That is the failure worth catching: a symbol that renders but
  // will not resolve at the size and contrast it actually printed at.
  const decode = async (file, crop) => {
    let pipe = sharp(resolve(OUT, file))
    if (crop) pipe = pipe.extract(crop)
    const { data, info } = await pipe.ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    return jsQR(new Uint8ClampedArray(data), info.width, info.height)
  }

  const files = await readdir(OUT)
  const checks = []

  // The biggest code, and the one most posters carry.
  const poster = files.find((f) => f.startsWith('en-tabloid') && f.endsWith('.png'))
  if (poster) checks.push({ file: poster, what: 'poster QR', crop: null })

  // And the smallest — the 0.66in tear-off tab, against the poster's 1.5in.
  //
  // This one gets its own capture at 300 dpi rather than reading the 144 dpi
  // preview, and that distinction is the whole point of the check. At preview
  // resolution a 0.66in symbol is ~2.3 pixels per module and jsQR cannot read
  // it — which says nothing about the print, where the same symbol is 0.51mm
  // per module on paper. Decoding the preview would have failed a code that is
  // fine, and passing on the poster's big code alone would have told us nothing
  // about the small one. So: render the tab strip at the resolution it will
  // actually be printed at, and decode that.
  const oneTab = await printResTab(browser)
  checks.push({ file: oneTab, what: 'tear-off tab QR @300dpi', crop: null })

  for (const check of checks) {
    const found = await decode(check.file, check.crop)
    if (!found) {
      console.error(`\n  check-qr: FAILED — no ${check.what} decoded from ${check.file}`)
      process.exit(1)
    }
    if (found.data !== URL) {
      console.error(`\n  check-qr: FAILED — ${check.what} decoded "${found.data}", expected "${URL}"`)
      process.exit(1)
    }
    console.log(`  check-qr: ${check.what} → "${found.data}"  (${check.file})`)
  }
}

await browser.close()

/* ── contact sheet ───────────────────────────────────────────────────────── */

// Dot-prefixed files are verification captures, not deliverables.
const previews = (await readdir(OUT))
  .filter((f) => f.endsWith('.png') && !f.startsWith('.'))
  .sort()
const rows = previews
  .map((png) => {
    const pdf = png.replace(/(-front|-back)?\.png$/, '.pdf')
    const [lang, key, ...rest] = png.replace(/\.png$/, '').split('-')
    const f = FORMATS[key]
    return `<figure>
      <a href="${pdf}"><img src="${png}" alt="${png}"></a>
      <figcaption>
        <strong>${rest.join(' ')}</strong>
        <span>${lang.toUpperCase()} · ${f ? f.label : key} · ${f ? `${+f.trim.w.toFixed(2)} × ${+f.trim.h.toFixed(2)} in` : ''}</span>
        <a href="${pdf}">${pdf}</a>
      </figcaption>
    </figure>`
  })
  .join('')

await writeFile(
  `${OUT}/index.html`,
  `<!doctype html><meta charset="utf-8"><title>mossimo — poster contact sheet</title>
<style>
 body{background:#1b1a15;color:#f9f7ef;font:14px/1.5 system-ui;margin:0;padding:40px}
 h1{font-weight:500;letter-spacing:-.02em}
 p{color:#a8a296;max-width:60ch}
 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:32px;margin-top:32px}
 figure{margin:0}
 img{width:100%;display:block;background:#f9f7ef}
 figcaption{margin-top:10px;display:flex;flex-direction:column;gap:2px;font-size:12px}
 figcaption span{color:#a8a296}
 figcaption a{color:#f9ea55;text-decoration:none}
</style>
<h1>mossimo — poster contact sheet</h1>
<p>${previews.length} previews. Click any one for its print-ready PDF. PDFs carry
bleed and crop marks; send those to the printer, not the PNGs.</p>
<div class="grid">${rows}</div>`,
)

console.log(`\n${jobs.length} posters → posters/out/`)
console.log(`Contact sheet: posters/out/index.html`)
