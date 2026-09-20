import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Routes } from '../../src/App.jsx'
import Nav from '../../src/components/Nav.jsx'
import Footer from '../../src/components/Footer.jsx'
import { PLANS } from '../../src/lib/plans.js'
import * as MODULE from '../../src/lib/inked-by-her.js'

const PATH = '/inked-by-her'

// A module namespace object is not plain, so it is spread before serialising.
const COPY = { ...MODULE }
const blob = JSON.stringify(COPY)

// The same guard tests/unit/voice.test.js applies to every other copy module,
// restated rather than imported: importing a test file re-registers its suites
// here, and the site would then run the process and pricing voice tests twice.
const SINGULAR = /\bI\b|\bI'[a-z]+|\b(?:my|mine|me)\b/i

function renderProposal() {
  return render(
    <MemoryRouter initialEntries={[PATH]}>
      <Routes />
    </MemoryRouter>,
  )
}

describe('the Inked by Her proposal', () => {
  it('renders at its own url', () => {
    renderProposal()
    expect(screen.getByTestId('inked-by-her-page')).toBeInTheDocument()
  })

  it('names the reader in the page itself', () => {
    const { container } = renderProposal()
    expect(container.textContent).toMatch(/Inked by Her/)
  })

  // The whole point of the shell: a proposal is a document, not another tab of
  // the marketing site. If Nav ever creeps back on, these are what say so.
  it('arrives without the site navigation', () => {
    renderProposal()
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    for (const label of ['Portfolio', 'Services', 'Pricing', 'About', 'Contact']) {
      expect(screen.queryByRole('link', { name: label })).not.toBeInTheDocument()
    }
  })

  it('titles the tab for the reader, under the studio', () => {
    renderProposal()
    expect(document.title).toBe('Inked by Her — mossimo Studios')
  })

  // Unlisted, so the direct link is the only way in. A robots rule cannot stop a
  // link being forwarded, but it does stop the page being indexed if one is.
  it('asks search engines not to index it', () => {
    renderProposal()
    const tag = document.head.querySelector('meta[name="robots"]')
    expect(tag).not.toBeNull()
    expect(tag.getAttribute('content')).toBe('noindex, nofollow')
  })
})

describe('the proposal is reachable only by its link', () => {
  const wrap = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>)

  it('is not linked from the nav', () => {
    const { container } = wrap(<Nav />)
    expect(container.querySelector(`a[href*="inked-by-her"]`)).toBeNull()
  })

  it('is not linked from the footer', () => {
    const { container } = wrap(<Footer />)
    expect(container.querySelector(`a[href*="inked-by-her"]`)).toBeNull()
  })
})

// The page argues that her work deserves room, so the work has to actually be
// on it. A broken src here is the one failure that would make the argument
// embarrassing rather than merely wrong.
describe('her own work is on the page', () => {
  it('shows every piece', () => {
    renderProposal()
    expect(screen.getAllByTestId('proposal-shot')).toHaveLength(COPY.SHOTS.length)
  })

  it('describes every image for a screen reader, and sizes it against reflow', () => {
    for (const shot of [...COPY.SHOTS, COPY.HERO.portrait]) {
      expect(shot.alt.length).toBeGreaterThan(20)
      expect(shot.w).toBeGreaterThan(0)
      expect(shot.h).toBeGreaterThan(0)
    }
  })

  it('points every src at a file that exists', () => {
    for (const shot of [...COPY.SHOTS, COPY.HERO.portrait]) {
      expect(existsSync(resolve(__dirname, '../../public', shot.src.slice(1)))).toBe(true)
    }
  })

  it('leads with the studio shot rather than lazy-loading it', () => {
    renderProposal()
    const portrait = screen.getByAltText(COPY.HERO.portrait.alt)
    expect(portrait).not.toHaveAttribute('loading', 'lazy')
  })
})

describe('the proposal quotes the real plans', () => {
  it('shows every plan at the price lib/plans.js carries', () => {
    renderProposal()
    for (const plan of PLANS) {
      expect(screen.getByText(new RegExp(plan.price.replace('$', '\\$')))).toBeInTheDocument()
      expect(
        screen.getByText(new RegExp(plan.setup.replace(/[$+]/g, (c) => `\\${c}`))),
      ).toBeInTheDocument()
    }
  })

  // The proposal copy frames the plans; it must never restate a figure, because
  // a second copy of a price is a price that can drift out of sync with plans.js.
  it('states no price of its own', () => {
    expect(blob).not.toMatch(/\$/)
  })

  it('recommends exactly one plan, and it is the featured one', () => {
    renderProposal()
    const best = screen
      .getAllByTestId('proposal-plan')
      .filter((el) => el.dataset.best === 'true')
    expect(best).toHaveLength(1)
    expect(COPY.BEST_FIT).toBe(PLANS.find((p) => p.featured).name)
  })

  it('shows the recommended plan in full and the others in part', () => {
    renderProposal()
    const growth = PLANS.find((p) => p.name === COPY.BEST_FIT)
    for (const feature of growth.features) {
      expect(screen.getByText(feature)).toBeInTheDocument()
    }
    // The quieter columns are trimmed, and say so rather than implying the list
    // ends there.
    expect(screen.getAllByText(/more included/).length).toBe(PLANS.length - 1)
  })
})

describe('the proposal ends in the contact method the site already uses', () => {
  it('opens an email to the studio', () => {
    renderProposal()
    const cta = screen.getByTestId('proposal-cta')
    expect(cta.getAttribute('href')).toMatch(/^mailto:mossimo\.studios@gmail\.com/)
  })

  it('does not push a calendar booking', () => {
    const { container } = renderProposal()
    expect(container.querySelector('a[href*="calendly"], a[href*="cal.com"]')).toBeNull()
  })
})

describe('proposal copy', () => {
  it('speaks as "we", never as "I"', () => {
    expect(blob).not.toMatch(SINGULAR)
  })

  it('never names the retired brand', () => {
    expect(blob).not.toMatch(/summit sites/i)
  })

  it('gives every listed piece of the build a title and a body', () => {
    expect(COPY.BUILD.length).toBeGreaterThanOrEqual(5)
    expect(COPY.BUILD.length).toBeLessThanOrEqual(7)
    for (const item of [...COPY.BUILD, ...COPY.IDEAS]) {
      expect(item.title.length).toBeGreaterThan(0)
      expect(item.body.length).toBeGreaterThan(0)
    }
  })
})
