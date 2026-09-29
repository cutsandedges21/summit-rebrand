import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Portfolio from '../../src/pages/Portfolio.jsx'
import Services from '../../src/pages/Services.jsx'
import Pricing from '../../src/pages/Pricing.jsx'
import { BUILDS } from '../../src/lib/builds.js'
import { PLANS, COMPARE, CONTENT_EDITS_NOTE } from '../../src/lib/plans.js'

const wrap = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>)

describe('portfolio page', () => {
  it('shows every build with the filter', () => {
    wrap(<Portfolio />)
    expect(screen.getAllByTestId('work-row')).toHaveLength(BUILDS.length)
    expect(screen.getByTestId('work-filter')).toBeInTheDocument()
  })

  // The index sells; it does not disclaim. Provenance is stated per case study
  // instead, and tests/unit/project.test.jsx asserts that a site we did not
  // build can never be labelled as our work. Two rules keep this honest:
  it('does not imply the whole set is client work', () => {
    const { container } = wrap(<Portfolio />)
    expect(container.textContent).not.toMatch(/our clients|client list/i)
  })

  it('does not claim a headcount or a team size', () => {
    const { container } = wrap(<Portfolio />)
    expect(container.textContent).not.toMatch(/our team|staff|\d+\s+designers?/i)
  })
})

describe('services page', () => {
  it('lists four services with their inclusions', () => {
    wrap(<Services />)
    expect(screen.getAllByTestId('service-block')).toHaveLength(4)
    expect(screen.getByText('Local SEO')).toBeInTheDocument()
  })
})

describe('pricing page', () => {
  it('shows three plans, add-ons and the bundle', () => {
    wrap(<Pricing />)
    expect(screen.getAllByTestId('plan-block')).toHaveLength(3)
    expect(screen.getByText(/care\+/i)).toBeInTheDocument()
  })

  it('carries no discount language', () => {
    const { container } = wrap(<Pricing />)
    expect(container.textContent).not.toMatch(/sale|was previously|\/day|save \$/i)
  })

  it('marks Growth as the recommended plan, and only Growth', () => {
    wrap(<Pricing />)
    const featured = screen
      .getAllByTestId('plan-block')
      .filter((el) => el.dataset.featured === 'true')
    expect(featured).toHaveLength(1)
    expect(featured[0]).toHaveTextContent(/Growth — recommended/)
  })

  it('says who each plan is for', () => {
    wrap(<Pricing />)
    for (const plan of PLANS) {
      expect(screen.getByText(plan.audience)).toBeInTheDocument()
    }
  })

  // Build and Monthly, then one row per COMPARE entry.
  it('compares the plans side by side, prices included', () => {
    wrap(<Pricing />)
    const table = within(screen.getByTestId('plan-compare')).getByRole('table')
    const rows = within(table).getAllByRole('rowheader')
    expect(rows).toHaveLength(2 + COMPARE.length)
    for (const plan of PLANS) {
      expect(within(table).getByText(plan.price)).toBeInTheDocument()
      expect(within(table).getByText(plan.setup)).toBeInTheDocument()
    }
  })

  it('defines content edits on the page', () => {
    wrap(<Pricing />)
    expect(screen.getByTestId('content-edits-note')).toHaveTextContent(CONTENT_EDITS_NOTE)
  })
})
