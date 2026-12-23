import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { HEAD } from '../../src/lib/head.js'

const root = (p) => resolve(__dirname, '../../', p)
const html = readFileSync(root('index.html'), 'utf8')

describe('document head', () => {
  it('titles the site Mossimo Studio', () => {
    expect(html).toMatch(/<title>Mossimo Studio\b/)
    expect(html).not.toMatch(/mossimo studios/i)
  })

  // vite.config.js swaps these for the French ones to write fr/index.html, and
  // fails the build when one is missing. This says so sooner.
  it('carries the English set from lib/head.js word for word', () => {
    const { htmlLang, title, description, ogTitle, ogDescription, ogLocale } = HEAD.en
    expect(html).toContain(`<html lang="${htmlLang}">`)
    expect(html).toContain(`<title>${title}</title>`)
    for (const text of [description, ogTitle, ogDescription, ogLocale]) {
      expect(html).toContain(`content="${text}"`)
    }
  })

  it('shares an image that exists, at a full address', () => {
    const image = html.match(/property="og:image" content="([^"]+)"/)[1]
    expect(image).toMatch(/^https:\/\/mossimo\.studio\//)
    expect(existsSync(root(`public${new URL(image).pathname}`))).toBe(true)
  })

  it('never mentions the retired brand', () => {
    expect(html).not.toMatch(/summit/i)
  })

  // What a pasted link shows. It has to speak to the people it is sent to.
  it('speaks to Montréal clinics wherever the link is shared, in both languages', () => {
    for (const { title, description, ogDescription } of Object.values(HEAD)) {
      for (const text of [title, description, ogDescription]) {
        expect(text).toMatch(/clini(c|que)s/)
        expect(text).toMatch(/Montréal/)
      }
    }
    expect(JSON.stringify(HEAD)).not.toMatch(/answer the phone|local business|commerce|canada/i)
  })

  // Must track --color-paper, or the browser chrome on mobile sits in a
  // different colour to the page it frames.
  it('sets the theme colour to the paper token', () => {
    const css = readFileSync(root('src/index.css'), 'utf8')
    const paper = css.match(/--color-paper:\s*(#[0-9a-f]{6})/i)[1]
    expect(html.toLowerCase()).toContain(`name="theme-color" content="${paper.toLowerCase()}"`)
  })

  it('still loads the webfonts from here, where they survive the build', () => {
    expect(html).toMatch(/fonts\.googleapis\.com/)
  })
})

describe('favicon', () => {
  const files = [
    'public/favicon.ico',
    'public/favicon/favicon.svg',
    'public/favicon/favicon-16.png',
    'public/favicon/favicon-32.png',
    'public/favicon/apple-touch-icon.png',
    'public/favicon/icon-192.png',
    'public/favicon/icon-512.png',
  ]

  for (const file of files) {
    it(`ships ${file}`, () => {
      expect(existsSync(root(file))).toBe(true)
    })
  }

  it('references every icon it ships, and ships every icon it references', () => {
    const referenced = [...html.matchAll(/href="(\/favicon[^"]+)"/g)].map((m) => m[1])
    expect(referenced.length).toBeGreaterThan(0)
    for (const ref of referenced) {
      expect(existsSync(root(`public${ref}`)), `${ref} is referenced but missing`).toBe(true)
    }
  })

  it('lists only icons that exist in the manifest', () => {
    const manifest = JSON.parse(readFileSync(root('public/favicon/site.webmanifest'), 'utf8'))
    expect(manifest.name).toBe('Mossimo Studio')
    for (const { src } of manifest.icons) expect(existsSync(root(`public${src}`)), src).toBe(true)
  })

  it('drops the Vite scaffold icons', () => {
    expect(existsSync(root('public/favicon.svg'))).toBe(false)
    expect(existsSync(root('public/icons.svg'))).toBe(false)
  })
})

describe('spa rewrites', () => {
  // Without this, a hard refresh on /portfolio/halcyon 404s in production —
  // which no local dev or preview run would ever reveal.
  it('routes every path to index.html', () => {
    const config = JSON.parse(readFileSync(root('vercel.json'), 'utf8'))
    expect(config.rewrites).toContainEqual({ source: '/(.*)', destination: '/index.html' })
  })
})
