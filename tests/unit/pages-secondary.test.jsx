import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import About from '../../src/pages/About.jsx'
import Faq from '../../src/pages/Faq.jsx'
import Contact from '../../src/pages/Contact.jsx'
import PrivacyPolicy from '../../src/pages/PrivacyPolicy.jsx'
import TermsOfService from '../../src/pages/TermsOfService.jsx'
import ContactLinks from '../../src/components/ContactLinks.jsx'
import { FAQS } from '../../src/lib/faq.js'

const wrap = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>)

describe('about page', () => {
  // The heading stopped naming the owner when the site moved to the plural
  // voice: "Hi - I'm Mossimo" became "Small studio. Montreal." The page still
  // has to establish who and where at a glance, so that is what is asserted.
  it('leads with what the studio is and where it is', () => {
    wrap(<About />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/studio/i)
  })

  it('states the location', () => {
    const { container } = wrap(<About />)
    expect(container.textContent).toMatch(/montréal/i)
  })

  it('makes the no-handoff promise, which is the whole pitch', () => {
    const { container } = wrap(<About />)
    expect(container.textContent).toMatch(/no account manager/i)
  })

  // Track record belongs on the facts table, not in the prose — the numbers are
  // the same ones the home page quotes, from src/lib/stats.js.
  it('states years of experience, and no client count', () => {
    const { container } = wrap(<About />)
    expect(container.textContent).toMatch(/7 years of web design experience/)
    expect(container.textContent).not.toMatch(/\d+\+/)
  })

  it('claims no headcount', () => {
    const { container } = wrap(<About />)
    expect(container.textContent).not.toMatch(/\bour team\b|\d+\s+(people|designers|developers)\b/i)
  })
})

describe('faq page', () => {
  it('renders every question', () => {
    for (const lang of ['en', 'fr']) {
      const { unmount } = wrap(<Faq lang={lang} />)
      for (const f of FAQS[lang]) expect(screen.getByText(f.q)).toBeInTheDocument()
      unmount()
    }
  })
})

describe('contact page', () => {
  it('offers the email as a mailto link', () => {
    wrap(<Contact />)
    expect(screen.getByRole('link', { name: /contact@mossimo\.studio/ })).toHaveAttribute(
      'href',
      'mailto:contact@mossimo.studio',
    )
  })
})

describe('contact links', () => {
  it('puts the studio Instagram beside the email', () => {
    wrap(<ContactLinks />)
    expect(screen.getByRole('link', { name: 'Message us on Instagram' })).toHaveAttribute(
      'href',
      'https://instagram.com/mossimo.studio/',
    )
  })

  it('draws the Instagram button only once there is an address for it', () => {
    const { unmount } = wrap(<ContactLinks instagram="" />)
    expect(screen.queryByRole('link', { name: /instagram/i })).toBeNull()
    unmount()
    wrap(<ContactLinks instagram="https://example.com/dm" />)
    expect(screen.getByRole('link', { name: /instagram/i })).toHaveAttribute(
      'href',
      'https://example.com/dm',
    )
  })
})

describe('legal pages', () => {
  // The ported copy says "the date above reflects the most recent revision" and
  // "contact us using the details below". Only the SECTIONS arrays came across
  // from the old site, so both sentences pointed at nothing until the shell
  // supplied them. A legal document citing a date it does not show is a defect,
  // not a cosmetic gap.
  it('shows the effective date its own copy refers to', () => {
    for (const Page of [PrivacyPolicy, TermsOfService]) {
      const { unmount } = wrap(<Page />)
      expect(screen.getByTestId('legal-effective-date')).toHaveTextContent(/effective \w+/i)
      unmount()
    }
  })

  it('shows the contact details its own copy refers to', () => {
    // Privacy requests go to the person responsible, everything else to the studio.
    for (const [Page, email] of [
      [PrivacyPolicy, 'moss@mossimo.studio'],
      [TermsOfService, 'contact@mossimo.studio'],
    ]) {
      const { unmount } = wrap(<Page />)
      expect(screen.getByTestId('legal-contact')).toBeInTheDocument()
      expect(screen.getByRole('link', { name: email })).toHaveAttribute('href', `mailto:${email}`)
      unmount()
    }
  })

  // "Summit Sites Agency" -> a literal swap produced "mossimo Agency", an entity
  // name that appears nowhere else on the site.
  it('names one consistent entity', () => {
    for (const Page of [PrivacyPolicy, TermsOfService]) {
      const { container, unmount } = wrap(<Page />)
      expect(container.textContent).not.toMatch(/mossimo Agency/i)
      unmount()
    }
  })

  it('never mention the retired brand', () => {
    for (const Page of [PrivacyPolicy, TermsOfService]) {
      const { container, unmount } = wrap(<Page />)
      expect(container.textContent).not.toMatch(/summit sites/i)
      unmount()
    }
  })
})
