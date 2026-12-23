import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Portfolio from '../../src/pages/Portfolio.jsx'
import Services from '../../src/pages/Services.jsx'
import Pricing from '../../src/pages/Pricing.jsx'
import { BUILDS } from '../../src/lib/builds.js'
import { PLANS, ADD_ONS, COMPARE } from '../../src/lib/plans.js'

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

  it('promises no ranking, and says who gets the analytics report', () => {
    const { container } = wrap(<Services />)
    expect(container.textContent).not.toMatch(/\brank/i)
    expect(screen.getByText('Monthly analytics report (Growth plan or add-on)')).toBeInTheDocument()
  })
})

describe('pricing page', () => {
  it('shows three plans with their setup, term and features', () => {
    wrap(<Pricing />)
    const blocks = screen.getAllByTestId('plan-block')
    expect(blocks).toHaveLength(3)
    PLANS.en.forEach((plan, i) => {
      expect(blocks[i]).toHaveTextContent(plan.price)
      expect(blocks[i]).toHaveTextContent(plan.setup)
      expect(blocks[i]).toHaveTextContent(plan.paidFirst)
      if (plan.term) expect(blocks[i]).toHaveTextContent(plan.term)
      for (const feature of plan.features) expect(blocks[i]).toHaveTextContent(feature)
    })
  })

  it('says what has to be in before the build starts', () => {
    wrap(<Pricing />)
    expect(screen.getByTestId('build-start')).toHaveTextContent(
      'We start building once we have your payment, logo, photos and hours.',
    )
  })

  it('lists every add-on under the plans', () => {
    wrap(<Pricing />)
    const list = screen.getByTestId('add-ons')
    for (const item of ADD_ONS.en) {
      expect(list).toHaveTextContent(item.name)
      expect(list).toHaveTextContent(`${item.price}${item.per}`)
    }
    expect(list).not.toHaveTextContent(/better deal/i)
  })

  it('compares the plans side by side, prices included', () => {
    wrap(<Pricing />)
    const table = within(screen.getByTestId('plan-compare')).getByRole('table')
    expect(within(table).getAllByRole('rowheader').map((th) => th.textContent)).toEqual(
      COMPARE.map((r) => r.label),
    )
    for (const plan of PLANS.en) {
      expect(within(table).getByRole('columnheader', { name: plan.name })).toBeInTheDocument()
      expect(within(table).getByText(plan.price)).toBeInTheDocument()
    }
  })

  it('states the guarantee, then where a bigger project goes', () => {
    wrap(<Pricing />)
    const box = screen.getByTestId('guarantee')
    expect(box.querySelector('p').textContent).toBe(
      "Love it or your money back. If you don't approve your site after 2 rounds of changes, you get a full refund.",
    )
    expect(within(box).getByRole('link', { name: /Bigger project\? Let's talk\./ })).toHaveAttribute(
      'href',
      '/contact',
    )
  })

  it('carries no discount language', () => {
    const { container } = wrap(<Pricing />)
    expect(container.textContent).not.toMatch(/sale|was previously|\/day|save \$/i)
  })

  it('marks Setup as the recommended plan, and only Setup', () => {
    wrap(<Pricing />)
    const featured = screen
      .getAllByTestId('plan-block')
      .filter((el) => el.dataset.featured === 'true')
    expect(featured).toHaveLength(1)
    expect(featured[0]).toHaveTextContent(/Setup — recommended/)
  })
})
