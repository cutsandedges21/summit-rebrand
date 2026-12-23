/**
 * Checks that nothing on any sheet paints outside its safe area.
 *
 *   node posters/check-safe-area.mjs
 *
 * The safe area is the .frame box — the trim inset by the format's `pad`. A
 * commercial guillotine drifts, so anything outside that box is a gamble on
 * every sheet in the run, and a poster cannot be re-cut after the fact.
 *
 * This is a separate pass from `render.mjs --check-qr` because it needs its own
 * browser run and takes a couple of minutes across the full matrix. Run it after
 * changing a layout, not on every render.
 *
 * Measured with bounding boxes rather than scrollHeight. An earlier version
 * compared scrollHeight to clientHeight and reported all 46 sheets as
 * overflowing, including ones with four inches of whitespace — line boxes
 * routinely exceed their container's client height by a pixel or two of
 * leading, so that signal is noise. Where an element's painted box actually
 * falls relative to the frame is the thing that matters on paper.
 */
import { chromium } from 'playwright'
import { mkdir, writeFile, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { FORMATS, SUPPORTED, pageSize } from './formats.mjs'
import { buildHtml } from './template.mjs'
import { LANGS } from './copy.mjs'
import { ROOT } from './tokens.mjs'

// A couple of pixels of tolerance. Sub-pixel layout rounding and a serif's
// overshoot are not print defects, and flagging them trains you to ignore the
// check — which is worse than not having it.
const TOLERANCE_PX = 2

const WORK = resolve(ROOT, 'posters/out/.safe')
await mkdir(WORK, { recursive: true })

const browser = await chromium.launch()
let checked = 0
const failures = []

for (const [key, f] of Object.entries(FORMATS)) {
  for (const hook of SUPPORTED[key]) {
    for (const lang of LANGS) {
      const page = pageSize(f)
      const ctx = await browser.newContext({
        viewport: { width: Math.round(page.w * 96), height: Math.round(page.h * 96) },
      })
      const tab = await ctx.newPage()

      // A unique file per sheet, and `load` rather than `networkidle`. Reusing
      // one temp path and waiting for network silence on every one of 46 runs
      // hammered the webfont host until it started timing out mid-scan.
      const src = resolve(WORK, `${lang}-${key}-${hook}.html`)
      await writeFile(src, await buildHtml({ format: f, key, hook, lang }), 'utf8')
      await tab.goto(pathToFileURL(src).href, { waitUntil: 'load' })
      await tab.evaluate(() => document.fonts.ready)
      await tab.evaluate(() =>
        Promise.all(Array.from(document.images).map((img) => img.decode().catch(() => {}))),
      )

      const escapes = await tab.evaluate((tol) => {
        const frames = [...document.querySelectorAll('.frame')]
        const out = []
        for (const frame of frames) {
          const box = frame.getBoundingClientRect()
          for (const el of frame.querySelectorAll('*')) {
            if (el.tagName !== 'IMG' && !el.textContent.trim()) continue
            const r = el.getBoundingClientRect()
            if (r.height === 0 || r.width === 0) continue
            const over = Math.max(
              box.top - r.top,
              r.bottom - box.bottom,
              box.left - r.left,
              r.right - box.right,
            )
            if (over > tol) out.push({ el: el.className || el.tagName, px: Math.round(over) })
          }
        }
        return out.sort((a, b) => b.px - a.px).slice(0, 3)
      }, TOLERANCE_PX)

      checked++
      if (escapes.length) failures.push({ sheet: `${lang}-${key}-${hook}`, escapes })
      await ctx.close()
    }
  }
}

await browser.close()
await rm(WORK, { recursive: true, force: true })

if (failures.length) {
  for (const f of failures) {
    const worst = f.escapes.map((e) => `${e.el} +${e.px}px`).join(', ')
    console.error(`  OUTSIDE SAFE AREA  ${f.sheet}  ${worst}`)
  }
  console.error(`\n${failures.length} of ${checked} sheets have content outside the safe area.`)
  process.exit(1)
}

console.log(`${checked} sheets: every element inside the safe area.`)
