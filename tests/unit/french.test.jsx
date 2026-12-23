import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Routes } from '../../src/App.jsx'
import { BUILDS } from '../../src/lib/builds.js'
import { COPY } from '../../src/lib/copy.js'
import { HEAD } from '../../src/lib/head.js'
import { ADD_ONS, PLANS, PRICING } from '../../src/lib/plans.js'
import { STEPS } from '../../src/lib/process.js'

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
    for (const set of [STEPS, PLANS, ADD_ONS, PRICING, HEAD]) {
      expect(shape(set.fr)).toEqual(shape(set.en))
    }
  })

  it('have the same homepage, nav and footer lines', () => {
    // French-only by nature: English reads the builds' own words, and French has
    // no page for each service.
    const known = /^\.work\.(categories|blurbs)\.|^\.footer\.columns\.0\.items\.\d\.to$/
    const lines = (lang) => shape(COPY[lang]).filter((path) => !known.test(path))
    expect(lines('fr')).toEqual(lines('en'))
  })

  it('quote the same numbers in the plans and the guarantee', () => {
    expect(digits([PLANS.fr, PRICING.fr.guarantee])).toEqual(digits([PLANS.en, PRICING.en.guarantee]))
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
