import { describe, it, expect } from 'vitest'
import { ADD_ONS, COMPARE, FROM_PRICE, PLANS, PRICING } from '../../src/lib/plans.js'
import { COPY } from '../../src/lib/copy.js'
import { SERVICES } from '../../src/lib/services.js'
import { BRANDING, COMPARE_PACKAGES, PACKAGES } from '../../src/lib/branding.js'
import { FAQS } from '../../src/lib/faq.js'
import { TERMS_SECTIONS } from '../../src/lib/legal.js'
import { TERMS_SECTIONS_FR } from '../../src/lib/legal-fr.js'

const NBSP = '\u00a0'
const plan = (id, lang = 'en') => PLANS[lang].find((p) => p.id === id)

describe('the plans', () => {
  // Typed out rather than derived, so a change to a price has to be made twice
  // and on purpose.
  it('are exactly these four, most expensive first', () => {
    expect(PLANS.en.map((p) => [p.name, p.setup, p.price, p.term])).toEqual([
      ['Growth', '$999 setup', '$149', undefined],
      ['Express', '$799 setup', '$69', 'Month to month'],
      ['Setup', '$399 setup', '$69', 'Month to month'],
      ['No setup', '$0 setup', '$119', '12-month commitment'],
    ])
    expect(PLANS.fr.map((p) => p.id)).toEqual(PLANS.en.map((p) => p.id))
  })

  // The first plan is the dearest, so "from" cannot be read off the top.
  it('start from the lowest monthly price', () => {
    expect(FROM_PRICE).toEqual({ en: '$69', fr: `69${NBSP}$` })
  })

  it('say on the card that the deposit comes off the first month', () => {
    expect(plan('no-setup').paidFirst).toBe(
      '$99 deposit, paid before we build, comes off your first month',
    )
    expect(plan('no-setup', 'fr').paidFirst).toBe(
      `Dépôt de 99${NBSP}$, payable avant la création, déduit de votre premier mois`,
    )
  })

  it('recommend Setup, and only Setup', () => {
    for (const plans of Object.values(PLANS)) {
      expect(plans.filter((p) => p.featured).map((p) => p.id)).toEqual(['setup'])
    }
  })

  it('all include both languages, and go live in 14 days, or 7 with Express', () => {
    for (const p of PLANS.en) {
      const days = p.id === 'express' ? 7 : 14
      expect(p.features.slice(0, 2)).toEqual(['French and English included', `Live in ${days} days`])
    }
    for (const p of PLANS.fr) {
      const days = p.id === 'express' ? 7 : 14
      expect(p.features.slice(0, 2)).toEqual(['Français et anglais inclus', `En ligne en ${days} jours`])
    }
  })

  it('say Express is Setup in half the time', () => {
    expect(plan('express').adds).toEqual(['Same as Setup, delivered in half the time'])
    expect(plan('express').price).toBe(plan('setup').price)
    expect(plan('express').term).toBe(plan('setup').term)
  })

  it('give Growth its four extras', () => {
    expect(plan('growth').features.slice(2)).toEqual([
      'Online booking',
      'Google Business Profile setup',
      'Up to 10 pages',
      'Monthly analytics report',
    ])
  })
})

describe('the add-ons', () => {
  it('are exactly these seven', () => {
    expect(ADD_ONS.en.map((a) => [a.name, a.price + a.per])).toEqual([
      ['Google Business Profile setup', '$99 one-time'],
      ['Online booking', '$149 one-time'],
      ['Logo', '$149 one-time'],
      ['Extra page', '$79 per page'],
      ['Priority edits', '+$29/month'],
      ['Monthly analytics report', '+$29/month'],
      ['Instagram feed on your site', '$49 one-time'],
    ])
    const note = (name) => ADD_ONS.en.find((a) => a.name === name).note
    expect(note('Priority edits')).toBe('Same-day, up to 1 hour/month')
    expect(note('Logo')).toBe('With a website plan')
  })

  // French is part of every plan now.
  it('do not sell French', () => {
    expect(JSON.stringify(ADD_ONS)).not.toMatch(/french|français|bilingu/i)
  })
})

describe('the comparison table', () => {
  const row = (label) => COMPARE.en.find((r) => r.label === label).values

  it('has one value per plan in every row', () => {
    for (const { values } of [...COMPARE.en, ...COMPARE.fr]) {
      expect(values).toHaveLength(PLANS.en.length)
    }
  })

  it('quotes the same prices as the cards', () => {
    expect(row('Setup fee')).toEqual(['$999', '$799', '$399', '$0'])
    expect(row('Monthly')).toEqual(['$149', '$69', '$69', '$119'])
    expect(row('Paid before we build')).toEqual(['$999', '$799', '$399', '$99 deposit'])
    expect(row('Commitment')).toEqual(['None', 'None', 'None', '12 months'])
    expect(row('Live in')).toEqual(['14 days', '7 days', '14 days', '14 days'])
  })

  // A tick that no card backs up is a promise nobody made.
  it('ticks a Growth extra for Growth only, and prices the ones sold separately', () => {
    for (const extra of plan('growth').adds) {
      expect(row(extra).map((v) => v === true)).toEqual([true, false, false, false])
    }
    expect(row('Online booking')[1]).toBe('$149 add-on')
    expect(row('Google Business Profile setup')[1]).toBe('$99 add-on')
    expect(row('Monthly analytics report')[1]).toBe('+$29/month add-on')
  })
})

describe('the branding packages', () => {
  // Typed out, like the plans.
  it('are exactly these three', () => {
    expect(PACKAGES.en.map((p) => [p.name, p.price, p.time, p.monthly, p.term, p.save])).toEqual([
      ['Brand Refresh', '$799', '2 weeks', undefined, undefined, undefined],
      ['Full Rebrand', '$2,499', '3–4 weeks', undefined, undefined, undefined],
      [
        'Rebrand + Website',
        '$2,999',
        '3–4 weeks, then your site in 14 days',
        '+ $149/month',
        '12-month commitment',
        'Save $499',
      ],
    ])
    expect(PACKAGES.fr.map((p) => p.price)).toEqual([
      `799${NBSP}$`,
      `2${NBSP}499${NBSP}$`,
      `2${NBSP}999${NBSP}$`,
    ])
    expect(PACKAGES.fr[2].save).toBe(`Économisez 499${NBSP}$`)
  })

  // The one saving the site claims, so it has to be true.
  it('save what the two would cost apart', () => {
    const n = (price) => Number(price.replace(/\D/g, ''))
    const [, full, bundle] = PACKAGES.en
    expect(n(full.price) + n(plan('growth').setup) - n(bundle.price)).toBe(n(bundle.save))
  })

  it('state the payment terms under the cards', () => {
    expect(BRANDING.en.note).toBe(
      '50% due before we start, 50% on delivery. 2 rounds of revisions included, extra rounds $75 each. You own all final files once paid in full.',
    )
    expect(BRANDING.fr.note).toBe(
      `50${NBSP}% avant de commencer, 50${NBSP}% à la livraison. 2 rondes de modifications incluses, 75${NBSP}$ par ronde additionnelle. Tous les fichiers finaux vous appartiennent une fois le projet payé en entier.`,
    )
  })

  it('compare with one value per package, at the same prices', () => {
    for (const lang of ['en', 'fr']) {
      for (const { values } of COMPARE_PACKAGES[lang]) expect(values).toHaveLength(3)
      expect(COMPARE_PACKAGES[lang][0].values).toEqual(PACKAGES[lang].map((p) => p.price))
    }
  })

  it('match the Terms, in both languages', () => {
    const en = TERMS_SECTIONS.find((s) => s.h === 'Branding').body.join(' ')
    const fr = TERMS_SECTIONS_FR.find((s) => s.h === 'Image de marque').body.join(' ')
    for (const { price } of PACKAGES.en) expect(en).toContain(price)
    for (const { price } of PACKAGES.fr) expect(fr).toContain(price)
    expect(en).toMatch(/deposit of 50%.*before work starts/)
    expect(en).toMatch(/first concepts are delivered, it is non-refundable/)
    expect(en).toMatch(/Each extra round is \$75/)
    expect(en).toMatch(/transfers to you once the package is paid in full/)
    expect(en).toMatch(/portfolio unless you ask us in writing not to/)
    expect(fr).toContain(`75${NBSP}$`)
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
  // lib/branding.js is left out: its one "Save $499" was asked for, and is
  // checked against the real prices above.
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
