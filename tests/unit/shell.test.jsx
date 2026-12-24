import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Nav from '../../src/components/Nav.jsx'
import Footer from '../../src/components/Footer.jsx'

const wrap = (ui, path = '/') =>
  render(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>)
const toggle = () => screen.getByTestId('language-toggle').querySelector('a')

describe('nav', () => {
  it('shows the logo', () => {
    wrap(<Nav />)
    expect(screen.getByAltText('Mossimo Studio')).toHaveAttribute('src', '/brand/logo.svg')
  })

  it('switches language, to the matching section where there is one', () => {
    for (const [from, to] of [
      ['/', '/fr'],
      ['/about', '/fr'],
      ['/faq', '/fr/faq'],
      ['/terms-of-service', '/fr/conditions-de-service'],
      ['/fr/politique-de-confidentialite', '/privacy-policy'],
      ['/pricing', '/fr/forfaits'],
      ['/fr/services', '/services'],
      ['/contact', '/fr#contact'],
      ['/portfolio', '/fr#work'],
      ['/fr', '/'],
    ]) {
      const { unmount } = wrap(<Nav />, from)
      expect(toggle(), from).toHaveAttribute('href', to)
      unmount()
    }
  })

  it('speaks French on /fr and stays there', () => {
    wrap(<Nav />, '/fr')
    expect(screen.getByRole('link', { name: 'Forfaits' })).toHaveAttribute('href', '/fr/forfaits')
    expect(screen.getByRole('link', { name: 'Marque' })).toHaveAttribute(
      'href',
      '/fr/services#branding',
    )
    expect(screen.getByRole('link', { name: 'Mossimo Studio, accueil' })).toHaveAttribute('href', '/fr')
    expect(screen.queryByRole('link', { name: 'Pricing' })).toBeNull()
  })

  it('links to every primary page', () => {
    wrap(<Nav />)
    for (const label of ['Portfolio', 'Services', 'Branding', 'Pricing', 'About', 'Contact']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
  })

  it('never says Summit Sites', () => {
    const { container } = wrap(<Nav />)
    expect(container.textContent).not.toMatch(/summit/i)
  })
})

describe('footer', () => {
  it('lists Branding with the services, in both languages', () => {
    for (const [path, name, to] of [
      ['/', 'Branding', '/services#branding'],
      ['/fr', 'Image de marque', '/fr/services#branding'],
    ]) {
      const { unmount } = wrap(<Footer />, path)
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', to)
      unmount()
    }
  })

  it('states the location from the spec', () => {
    wrap(<Footer />)
    expect(screen.getByText(/Based in Montréal\./)).toHaveTextContent('Websites for clinics.')
  })

  it('links the contact email as a mailto', () => {
    wrap(<Footer />)
    const link = screen.getByRole('link', { name: /contact@mossimo\.studio/ })
    expect(link).toHaveAttribute('href', 'mailto:contact@mossimo.studio')
  })

  it('names the founder with their own address', () => {
    wrap(<Footer />)
    expect(
      screen.getByRole('link', { name: 'Founder: Mossimo Bianco, moss@mossimo.studio' }),
    ).toHaveAttribute('href', 'mailto:moss@mossimo.studio')
  })

  it('never shows the retired brand name', () => {
    const { container } = wrap(<Footer />)
    expect(container.textContent).not.toMatch(/summit/i)
  })

  it('does not use the retired tagline', () => {
    const { container } = wrap(<Footer />)
    expect(container.textContent).not.toMatch(/your business, elevated/i)
  })
})
