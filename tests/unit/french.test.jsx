import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Routes } from '../../src/App.jsx'
import { BUILDS } from '../../src/lib/builds.js'
import { COPY } from '../../src/lib/copy.js'
import { BRANDING, COMPARE_PACKAGES, PACKAGES } from '../../src/lib/branding.js'
import { HEAD } from '../../src/lib/head.js'
import { ADD_ONS, COMPARE, PLANS, PRICING } from '../../src/lib/plans.js'
import { STEPS } from '../../src/lib/process.js'
import { SERVICES, SERVICES_PAGE } from '../../src/lib/services.js'

const at = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes />
    </MemoryRouter>,
  )

/** Every key path in an object, so a line missing from one language shows up. */
const shape = (value, path = '') =>
  value && typeof value === 'object'
    ? Object.entries(value).flatMap(([key, v]) => shape(v, `${path}.${key}`))
    : [path]

const digits = (value) => (JSON.stringify(value).match(/\d+/g) ?? []).sort()

describe('the two languages', () => {
  it('say the same things about the process, the plans and the page head', () => {
    const sets = [STEPS, PLANS, ADD_ONS, COMPARE, PRICING, HEAD, PACKAGES, COMPARE_PACKAGES, BRANDING, SERVICES, SERVICES_PAGE]
    for (const set of sets) {
      expect(shape(set.fr)).toEqual(shape(set.en))
    }
  })

  it('have the same homepage, nav and footer lines', () => {
    // French-only by nature: English reads the builds' own words.
    const known = /^\.work\.(categories|blurbs)\./
    const lines = (lang) => shape(COPY[lang]).filter((path) => !known.test(path))
    expect(lines('fr')).toEqual(lines('en'))
  })

  it('quote the same numbers in the plans and the guarantee', () => {
    expect(digits([PLANS.fr, PRICING.fr.guarantee])).toEqual(digits([PLANS.en, PRICING.en.guarantee]))
    for (const set of [COMPARE, PACKAGES, COMPARE_PACKAGES, BRANDING]) {
      expect(digits(set.fr)).toEqual(digits(set.en))
    }
  })
})

describe('/fr', () => {
  it('has every section of the English homepage, in the same order', () => {
    const sections = (path) => {
      const { container, unmount } = at(path)
      const found = [...container.querySelectorAll('main [id], main [data-testid]')].map(
        (el) => el.id || el.dataset.testid,
      )
      unmount()
      return found
    }
    expect(sections('/fr')).toEqual(sections('/'))
  })

  it('describes every build it shows in French', () => {
    at('/fr')
    const shown = screen
      .getAllByTestId('work-row')
      .map((row) => row.getAttribute('href').split('/').pop())
    for (const slug of shown) {
      const { category } = BUILDS.find((b) => b.slug === slug)
      expect(COPY.fr.work.blurbs[slug], slug).toBeTruthy()
      expect(COPY.fr.work.categories[category], category).toBeTruthy()
    }
  })

  it('tells the browser which language it is in, and changes back', () => {
    const fr = at('/fr')
    expect(document.documentElement.lang).toBe('fr-CA')
    expect(document.title).toBe(HEAD.fr.title)
    expect(document.head.querySelectorAll('link[hreflang]')).toHaveLength(2)
    fr.unmount()
    at('/about')
    expect(document.documentElement.lang).toBe('en')
    expect(document.head.querySelectorAll('link[hreflang]')).toHaveLength(0)
  })

  it('states the facts from the brief', () => {
    const { container } = at('/fr')
    const text = container.textContent
    for (const line of [
      "7 ans d'expérience en conception web",
      'Fondé par Mossimo Bianco, moss@mossimo.studio',
      'contact@mossimo.studio',
      ...COPY.fr.trust,
    ]) {
      expect(text).toContain(line)
    }
  })
})
