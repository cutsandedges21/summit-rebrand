import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from '../../src/pages/Home.jsx'
import { BUILDS, LIVE_SITES } from '../../src/lib/builds.js'

const renderHome = () =>
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  )

describe('home page', () => {
  it('leads with the arc hero', () => {
    renderHome()
    expect(screen.getByTestId('hero-stage')).toBeInTheDocument()
  })

  it('puts the three promises right under the hero', () => {
    renderHome()
    const strip = screen.getByTestId('trust-strip')
    expect(within(strip).getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'Live in 14 days',
      'French and English included',
      'Love it or your money back',
    ])
    expect(screen.getByTestId('hero-stage').nextElementSibling).toBe(strip)
  })

  it('previews a handful of builds, always with the two live client sites', () => {
    renderHome()
    expect(screen.getAllByTestId('work-row')).toHaveLength(6)
    const live = screen.getAllByRole('link', { name: /view live site/i })
    expect(live.map((a) => a.getAttribute('href'))).toEqual(
      LIVE_SITES.map((slug) => BUILDS.find((b) => b.slug === slug).url),
    )
  })

  it('has the sections the nav and the plans link to', () => {
    const { container } = renderHome()
    for (const id of ['work', 'process', 'pricing', 'add-ons', 'contact']) {
      expect(container.querySelectorAll(`#${id}`), id).toHaveLength(1)
    }
  })

  it('includes the pinned process section', () => {
    renderHome()
    expect(screen.getByTestId('process-pin')).toBeInTheDocument()
  })

  // Owner-supplied, and no client count beside it: that was retired on purpose.
  it('shows the track record in years, with no client count', () => {
    const { container } = renderHome()
    expect(screen.getByTestId('track-record')).toHaveTextContent('7 years of web design experience')
    expect(container.textContent).not.toMatch(/\d+\+/)
  })

  it('previews pricing without discount language', () => {
    const { container } = renderHome()
    expect(container.textContent).toMatch(/\$69/)
    expect(container.textContent).toMatch(/\$399 setup/)
    expect(container.textContent).not.toMatch(/sale|was previously|save \$/i)
  })

  it('exposes exactly one h1', () => {
    renderHome()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })
})
