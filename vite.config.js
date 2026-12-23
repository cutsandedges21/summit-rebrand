import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { HEAD, PAGES, frenchHeadFor } from './src/lib/head.js'

/**
 * Writes one file per French page, starting with fr/index.html: the built page
 * with its head in French. The app itself would draw them from index.html alone,
 * but link previews and some crawlers read the file without running it, and would
 * show the English title.
 *
 * Vercel serves a file that exists before it applies the rewrite in vercel.json,
 * so these addresses get their own file and every other route gets index.html.
 */
function frenchHead() {
  const swaps = [
    (h) => `<html lang="${h.htmlLang}">`,
    (h) => `<title>${h.title}</title>`,
    (h) => `content="${h.description}"`,
    (h) => `content="${h.ogTitle}"`,
    (h) => `content="${h.ogDescription}"`,
    (h) => `content="${h.ogLocale}"`,
  ]

  return {
    name: 'french-head',
    apply: 'build',
    // After Vite's own HTML step, which is what puts index.html in the bundle.
    enforce: 'post',
    generateBundle(_, bundle) {
      for (const page of PAGES) {
        let html = String(bundle['index.html'].source)
        for (const swap of swaps) {
          const english = swap(HEAD.en)
          if (!html.includes(english)) {
            this.error(`index.html no longer contains ${english}. It has to match src/lib/head.js.`)
          }
          html = html.replace(english, () => swap(frenchHeadFor(page)))
        }
        this.emitFile({ type: 'asset', fileName: `${page.fr.slice(1)}/index.html`, source: html })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), frenchHead()],
})
