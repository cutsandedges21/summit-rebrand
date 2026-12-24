import { describe, it, expect } from 'vitest'
import { ADD_ONS, COMPARE, PLANS, PRICING } from '../../src/lib/plans.js'
import { COPY } from '../../src/lib/copy.js'
import { SERVICES } from '../../src/lib/services.js'
import { FAQS } from '../../src/lib/faq.js'
import { TERMS_SECTIONS } from '../../src/lib/legal.js'

const NBSP = '\u00a0'

describe('the plans', () => {
  // Typed out rather than derived, so a change to a price has to be made twice
  // and on purpose.
  it('are exactly these three', () => {
    expect(PLANS.en.map((p) => [p.name, p.setup, p.price, p.term])).toEqual([
      ['Setup', '$399 setup', '$69', 'Month to month'],
      ['No setup', '$0 setup', '$119', '12-month commitment'],
      ['Growth', '$999 setup', '$149', undefined],
    ])
  })

  it('say on the card that the deposit comes off the first month', () => {
    expect(PLANS.en[1].paidFirst).toBe(
      '$99 deposit, paid before we build, comes off your first month',
    )
    expect(PLANS.fr[1].paidFirst).toBe(
      `Dépôt de 99${NBSP}$, payable avant la création, déduit de votre premier mois`,
    )
  })

  it('recommend Setup, and only Setup', () => {
    for (const plans of Object.values(PLANS)) {
      expect(plans.filter((p) => p.featured).map((p) => p.id)).toEqual(['setup'])
    }
  })

  it('all include both languages and going live in 7 days', () => {
    for (const p of PLANS.en) {
      expect(p.features).toEqual(expect.arrayContaining(['French and English included', 'Live in 7 days']))
    }
    for (const p of PLANS.fr) {
      expect(p.features).toEqual(expect.arrayContaining(['Français et anglais inclus', 'En ligne en 7 jours']))
    }
  })

  it('give Growth its four extras', () => {
    expect(PLANS.en[2].features.slice(2)).toEqual([
      'Online booking',
      'Google Business Profile setup',
      'Up to 10 pages',
      'Monthly analytics report',
    ])
  })
})

describe('the add-ons', () => {
  it('are exactly these six', () => {
    expect(ADD_ONS.en.map((a) => [a.name, a.price + a.per])).toEqual([
      ['Google Business Profile setup', '$99 one-time'],
      ['Online booking', '$149 one-time'],
      ['Extra page', '$79 per page'],
      ['Priority edits', '+$29/month'],
      ['Monthly analytics report', '+$29/month'],
      ['Instagram feed on your site', '$49 one-time'],
    ])
    expect(ADD_ONS.en[3].note).toBe('Same-day, up to 1 hour/month')
  })

  // French is part of every plan now.
  it('do not sell French', () => {
    expect(JSON.stringify(ADD_ONS)).not.toMatch(/french|français|bilingu/i)
  })
})

describe('the comparison table', () => {
  const row = (label) => COMPARE.find((r) => r.label === label).values

  it('has one value per plan in every row', () => {
    for (const { values } of COMPARE) expect(values).toHaveLength(PLANS.en.length)
  })

  it('quotes the same prices as the cards', () => {
    expect(row('Setup fee')).toEqual(['$399', '$0', '$999'])
    expect(row('Monthly')).toEqual(['$69', '$119', '$149'])
    expect(row('Paid before we build')).toEqual(['$399', '$99 deposit', '$999'])
  })

  // A tick that no card backs up is a promise nobody made.
  it('ticks a Growth extra for Growth only, and prices the ones sold separately', () => {
    for (const extra of PLANS.en[2].features.slice(2)) {
      expect(row(extra)[2]).toBe(true)
      expect(row(extra)[0]).not.toBe(true)
      expect(row(extra)[1]).not.toBe(true)
    }
    expect(row('Online booking')[0]).toBe('$149 add-on')
    expect(row('Google Business Profile setup')[0]).toBe('$99 add-on')
    expect(row('Monthly analytics report')[0]).toBe('+$29/month add-on')
  })
})

describe('the Terms match the offer', () => {
  const body = (h) => TERMS_SECTIONS.find((s) => s.h === h).body.join(' ')

  it('include two rounds of changes and refund in full after them', () => {
    expect(body('Revisions')).toMatch(/two rounds of changes/i)
    expect(body('Money-Back Guarantee')).toMatch(/after two rounds of changes.*refund in full/i)
    expect(body('Commitment & Termination')).toMatch(/except under the money-back guarantee/i)
  })

  it('state the 12-month commitment and the month of notice', () => {
    expect(body('Commitment & Termination')).toMatch(/No setup plan has a 12-month commitment/)
    expect(body('Commitment & Termination')).toMatch(/one month of written notice/)
  })

  it('take payment before the build, deposit included', () => {
    const text = body('Quotes, Fees & Payment')
    expect(text).toMatch(/Setup plan \(\$399\).*Growth plan \(\$999\).*before we start building/)
    expect(text).toMatch(/No setup plan, a \$99 deposit is paid before we start building/)
    expect(text).toMatch(/build starts once we have your payment, logo, photos, and opening hours/)
  })

  // The homepage promises a full refund, so the deposit cannot be kept from
  // someone who used the guarantee.
  it('keep the deposit when a client backs out, and refund it under the guarantee', () => {
    const text = body('Quotes, Fees & Payment')
    expect(text).toMatch(/cancel before your site goes live, or stop replying.*deposit is not refunded/)
    expect(text).toMatch(/after two rounds of changes, we refund the deposit in full/)
    expect(body('Money-Back Guarantee')).toMatch(/refund in full.*including the setup fee or deposit/)
  })

  it('and the FAQ take the deposit off the first month', () => {
    expect(body('Quotes, Fees & Payment')).toMatch(/first monthly fee is therefore \$20, .*11 months .*\$119/)
    for (const [lang, figure] of [['en', '$20'], ['fr', '20\u00a0$']]) {
      expect(FAQS[lang].map((f) => f.a).join(' ')).toContain(figure)
    }
  })

  // The FAQ leaves the timing to the Terms, by the owner's choice. It must send
  // the reader there, and never answer with a plain yes the Terms take back.
  it('say when the site changes hands, and the FAQ points to them', () => {
    const terms = body('Ownership & Intellectual Property')
    const faq = FAQS.en.find((f) => f.q === 'Do I own the site?').a
    for (const text of [terms, faq]) {
      expect(text).toMatch(/domain (name )?is always (registered )?in your name/)
    }
    expect(terms).toMatch(/12-month commitment are paid in full/)
    expect(faq).toMatch(/depends on your plan.*Terms of Service/)
    expect(faq).not.toMatch(/^yes/i)
  })

  it('give 12-month clients 30 days of notice before a change', () => {
    expect(body('Changes to These Terms')).toMatch(/12-month commitment.*30 days after that notice/)
  })

  it('no longer promise unlimited anything', () => {
    expect(JSON.stringify(TERMS_SECTIONS)).not.toMatch(/unlimited/i)
  })
})

describe('French prices', () => {
  const figures = (list, key) => list.map((x) => x[key].match(/\d+/)[0])

  it('are the same figures as the English ones', () => {
    for (const key of ['price', 'setup']) {
      expect(figures(PLANS.fr, key)).toEqual(figures(PLANS.en, key))
    }
    expect(figures(ADD_ONS.fr, 'price')).toEqual(figures(ADD_ONS.en, 'price'))
  })

  it('put the sign after the amount, on a space that cannot break', () => {
    for (const { price } of [...PLANS.fr, ...ADD_ONS.fr]) {
      expect(price).toMatch(new RegExp(`^\\+?\\d+${NBSP}\\$$`))
    }
    expect(JSON.stringify([PLANS.fr, ADD_ONS.fr, PRICING.fr])).not.toMatch(/\$\d/)
  })
})

describe('discount language stays out of every copy module', () => {
  // The savings pattern allows a short gap between the verb and the figure:
  // "saving you $676/mo versus buying them separately" was real copy once.
  const BANNED = [
    /\bsale\b/i,
    /was previously/i,
    /\/day\b/i,
    /\bsav(?:e|es|ing)\b[^.]{0,24}\$/i,
    /\bwas \$/i,
    /\bdiscount/i,
  ]
  const modules = { SERVICES, FAQS, PLANS, ADD_ONS, PRICING, COPY }

  for (const [name, mod] of Object.entries(modules)) {
    it(`${name} carries none`, () => {
      const blob = JSON.stringify(mod)
      for (const banned of BANNED) expect(blob).not.toMatch(banned)
    })
  }
})

// "Unlimited edits" with nothing narrowing it reads as "send forty requests a
// month and have them all done tomorrow". Every unlimited-edit promise has to
// say content edits, which the Terms then define. The pattern allows
// words in between, because "unlimited pages and edits" makes the same promise.
export const BARE_UNLIMITED_EDITS = /\bunlimited\b(?:(?!\bcontent\b)[^.,:;]){0,24}?\bedits\b/i

describe('the unlimited-edits guard itself', () => {
  it('catches an unqualified promise, however it is worded', () => {
    for (const bad of ['Unlimited edits', 'Unlimited pages and edits', 'unlimited edits, priority']) {
      expect(bad).toMatch(BARE_UNLIMITED_EDITS)
    }
  })

  it('lets content edits through', () => {
    for (const ok of ['Unlimited content edits', 'unlimited content edits, priority turnaround']) {
      expect(ok).not.toMatch(BARE_UNLIMITED_EDITS)
    }
  })
})

describe('unlimited edits are always content edits', () => {
  const modules = { PLANS, ADD_ONS, PRICING, COMPARE, FAQS, TERMS_SECTIONS }

  for (const [name, mod] of Object.entries(modules)) {
    it(`${name} never promises bare unlimited edits`, () => {
      expect(JSON.stringify(mod)).not.toMatch(BARE_UNLIMITED_EDITS)
    })
  }

  it('the Terms define content edits by what they exclude', () => {
    const body = TERMS_SECTIONS.find((s) => s.h === 'Content Edits').body.join(' ')
    for (const excluded of [/new pages/i, /new features/i, /integrations/i, /redesigns/i]) {
      expect(body).toMatch(excluded)
    }
  })
})
