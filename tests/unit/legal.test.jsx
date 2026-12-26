import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Routes } from '../../src/App.jsx'
import { FAQS } from '../../src/lib/faq.js'
import { PAGES, frenchHeadFor } from '../../src/lib/head.js'
import { LEGAL } from '../../src/lib/legal.js'

const at = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes />
    </MemoryRouter>,
  )
const numbers = (value) => (JSON.stringify(value).match(/\d+/g) ?? []).sort()

// A clause that exists in one language only, or a figure that differs, is a
// contract that says two things.
describe('the French Terms and Privacy Policy', () => {
  for (const doc of ['terms', 'privacy']) {
    const { en, fr } = LEGAL[doc]

    it(`${doc}: same sections, same paragraphs, same figures`, () => {
      const outline = ({ sections }) => sections.map((s) => [s.body?.length, s.list?.length])
      expect(outline(fr)).toEqual(outline(en))
      fr.sections.forEach((s, i) => {
        expect(numbers(s), s.h).toEqual(numbers(en.sections[i]))
        expect(s.h).not.toBe(en.sections[i].h)
      })
    })
  }

  // Express is only worth its price for the 7 days, so the contract has to say them.
  it('give Express 7 days and the other plans 14, on the setup-fee terms', () => {
    const text = (lang) => LEGAL.terms[lang].sections.flatMap((s) => s.body ?? []).join(' ')
    expect(text('en')).toMatch(/within 14 days of .*, or within 7 days on the Express plan/)
    expect(text('fr')).toMatch(/dans les 14 jours suivant .*, ou dans les 7 jours avec le forfait Express/)
    expect(text('en')).toMatch(/Express plan \(\$799\).*setup fee is paid in full before we start building/)
    expect(text('fr')).toMatch(/forfait Express \(799\u00a0\$\).*payés en entier avant le début/)
    expect(text('en')).toMatch(/Setup, Express, and Growth plans, that is when the site is live/)
    expect(text('fr')).toMatch(/Démarrage, Express et Croissance, c'est lorsque le site est en ligne/)
  })

  it('name the person responsible under Law 25, with their own address', () => {
    for (const lang of ['en', 'fr']) {
      const [first] = LEGAL.privacy[lang].sections
      expect(first.body[0]).toMatch(/Mossimo Bianco.*(Law|Loi) 25.*moss@mossimo\.studio/)
    }
  })

  it('answer the same questions in both languages', () => {
    expect(FAQS.fr).toHaveLength(FAQS.en.length)
  })
})

describe('pages with a French address', () => {
  for (const page of PAGES) {
    it(`${page.fr} is French, titled in French, and tells search engines about ${page.en}`, () => {
      at(page.fr)
      expect(document.documentElement.lang).toBe('fr-CA')
      expect(document.title).toBe(frenchHeadFor(page).title)
      const links = [...document.head.querySelectorAll('link[hreflang]')].map((l) =>
        new URL(l.href).pathname,
      )
      expect(links).toEqual([page.en, page.fr])
    })
  }

  it('link the two versions of a contract to each other', () => {
    const en = at('/terms-of-service')
    expect(screen.getByRole('link', { name: 'Lire en français' })).toHaveAttribute(
      'href',
      '/fr/conditions-de-service',
    )
    en.unmount()
    at('/fr/conditions-de-service')
    expect(screen.getByRole('link', { name: 'Read in English' })).toHaveAttribute(
      'href',
      '/terms-of-service',
    )
  })

  it('leave nothing on the French site pointing at an English page it has in French', () => {
    const { container } = at('/fr')
    const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'))
    for (const { en, fr } of PAGES.slice(1)) {
      expect(hrefs).toContain(fr)
      expect(hrefs).not.toContain(en)
    }
  })
})
