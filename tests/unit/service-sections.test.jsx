import { describe, it, expect } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import BrandBoard from '../../src/components/BrandBoard.jsx'
import BrandCreative from '../../src/components/BrandCreative.jsx'
import ClinicWebsites from '../../src/components/ClinicWebsites.jsx'
import { BRANDS } from '../../src/data/brands.js'
import { SERVICE_SECTIONS } from '../../src/data/service-sections.js'

const wrap = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>)

/** Every key path in an object, so two languages can be compared for gaps. */
const shape = (value, path = '') =>
  value && typeof value === 'object'
    ? Object.entries(value).flatMap(([key, v]) => shape(v, `${path}.${key}`))
    : [path]

/** Every { en, fr } pair in the brand data. */
const translations = (value) => {
  if (!value || typeof value !== 'object') return []
  if ('en' in value || 'fr' in value) return [value]
  return Object.values(value).flatMap(translations)
}

describe('service section copy', () => {
  it('has the same shape in both languages', () => {
    expect(shape(SERVICE_SECTIONS.fr)).toEqual(shape(SERVICE_SECTIONS.en))
  })

  it('translates every piece of brand text', () => {
    for (const pair of translations(BRANDS)) {
      expect(pair.en, JSON.stringify(pair)).toBeTruthy()
      expect(pair.fr, JSON.stringify(pair)).toBeTruthy()
    }
  })
})

describe.each(['en', 'fr'])('clinic websites section (%s)', (lang) => {
  it('lists the five services and links Explore to pricing', () => {
    const { feature, services } = SERVICE_SECTIONS[lang].websites
    wrap(<ClinicWebsites lang={lang} />)
    expect(screen.getAllByTestId('service-row')).toHaveLength(5)
    for (const { title } of services) expect(screen.getByText(title)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: new RegExp(feature.cta) })).toHaveAttribute(
      'href',
      '/#pricing',
    )
  })

  it('marks the featured site as a concept', () => {
    wrap(<ClinicWebsites lang={lang} />)
    expect(screen.getByTestId('concept-badge')).toHaveTextContent('Concept')
  })
})

describe('language', () => {
  it('follows the address: French on /fr, English elsewhere', () => {
    const at = (path) =>
      render(
        <MemoryRouter initialEntries={[path]}>
          <ClinicWebsites />
          <BrandCreative />
        </MemoryRouter>,
      )
    const french = at('/fr')
    expect(screen.getByText('Conception de site web')).toBeInTheDocument()
    expect(screen.getByText('La clarté à fleur de peau.')).toBeInTheDocument()
    french.unmount()
    at('/')
    expect(screen.getByText('Website design')).toBeInTheDocument()
    expect(screen.getByText('Skin, clear as ice.')).toBeInTheDocument()
  })
})

describe('brand boards', () => {
  const words = SERVICE_SECTIONS.en.brand.board
  const [brand] = BRANDS

  it('renders one board per brand, with every block', () => {
    wrap(<BrandCreative />)
    expect(screen.getAllByTestId('brand-board')).toHaveLength(BRANDS.length)
    for (const block of ['purpose', 'palette', 'typography', 'iconography', 'elements', 'mark', 'applications']) {
      expect(screen.getAllByText(words[block])).toHaveLength(BRANDS.length)
    }
  })

  it('lead to the branding prices, in both languages', () => {
    for (const [lang, name, href] of [
      ['en', /See branding prices/, '/pricing#branding'],
      ['fr', /Voir les prix d'image de marque/, '/fr/forfaits#branding'],
    ]) {
      const { unmount } = wrap(<BrandCreative lang={lang} />)
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', href)
      unmount()
    }
  })

  it('badges a concept, and badges a brand that forgot to say', () => {
    const { rerender } = render(<BrandBoard brand={brand} words={words} />)
    expect(screen.getByTestId('concept-badge')).toHaveTextContent('Concept')
    rerender(<BrandBoard brand={{ ...brand, isConcept: undefined }} words={words} />)
    expect(screen.getByTestId('concept-badge')).toBeInTheDocument()
    rerender(<BrandBoard brand={{ ...brand, isConcept: false }} words={words} />)
    expect(screen.queryByTestId('concept-badge')).toBeNull()
  })

  it('replaces a missing image instead of showing a broken one', () => {
    render(<BrandBoard brand={brand} words={words} />)
    const tile = screen.getByAltText('Ice texture')
    expect(tile.tagName).toBe('IMG')
    fireEvent.error(tile)
    expect(screen.getByRole('img', { name: 'Ice texture' }).tagName).toBe('DIV')
  })

  it('keeps every image in the brand’s own folder', () => {
    for (const b of BRANDS) {
      const images = [b.logo, ...b.elements.map((e) => e.image), ...b.applications.map((a) => a.image)]
      for (const src of images) expect(src.startsWith(`/images/brands/${b.slug}/`)).toBe(true)
    }
  })
})
