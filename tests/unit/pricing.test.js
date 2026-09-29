import { describe, it, expect } from 'vitest'
import {
  PLANS,
  ADDON_GROUPS,
  CARE_PLUS,
  COMPARE,
  CONTENT_EDITS_NOTE,
  PRICING_NOTE,
} from '../../src/lib/plans.js'
import { SERVICES } from '../../src/lib/services.js'
import { FAQS } from '../../src/lib/faq.js'
import { PLAN_NOTES } from '../../src/lib/inked-by-her.js'
import { TERMS_SECTIONS } from '../../src/lib/legal.js'

describe('pricing data', () => {
  it('keeps the three plans at their existing prices', () => {
    expect(PLANS.map((p) => [p.name, p.price, p.setup])).toEqual([
      ['Launch', '$79', '$750'],
      ['Growth', '$129', '$2,200'],
      ['Everything', '$399', '$6,900+'],
    ])
  })

  it('marks exactly one plan as featured', () => {
    expect(PLANS.filter((p) => p.featured)).toHaveLength(1)
  })

  // Both ladders have to keep climbing: each step up should cost a bigger
  // multiple than the step before it. A build ladder that flattens at the top
  // (the $3,500 Everything fee did, at 1.6x after Growth's 2.9x) makes the
  // premium tier look like an afterthought rather than the ceiling.
  it('escalates both ladders, step over step', () => {
    const num = (s) => Number(s.replace(/[^0-9]/g, ''))
    for (const key of ['price', 'setup']) {
      const steps = PLANS.map((p) => num(p[key]))
      const jumps = steps.slice(1).map((v, i) => v / steps[i])
      expect(jumps[1]).toBeGreaterThan(jumps[0])
    }
  })

  it('carries no discount fields on any plan', () => {
    for (const plan of PLANS) {
      expect(plan).not.toHaveProperty('badge')
      expect(plan).not.toHaveProperty('wasPrice')
      expect(plan).not.toHaveProperty('perDay')
    }
  })

  it('uses no discount language anywhere in pricing copy', () => {
    const blob = JSON.stringify({ PLANS, ADDON_GROUPS, CARE_PLUS })
    for (const banned of [/sale/i, /was previously/i, /\/day/i, /save \$/i, /\bwas \$/i]) {
      expect(blob).not.toMatch(banned)
    }
  })

  it('prices the Care+ bundle without a struck-through comparison', () => {
    expect(CARE_PLUS.price).toBe('$249')
    expect(CARE_PLUS).not.toHaveProperty('wasPrice')
  })

  // Care+ and the plan cards render in the same display type on the pricing
  // page. Two products showing the same monthly figure reads as a mistake, so
  // the bundle price has to stay off every plan's price.
  it('keeps Care+ clear of every plan price', () => {
    expect(PLANS.map((p) => p.price)).not.toContain(CARE_PLUS.price)
  })

  // Care+ claims to be the whole Ongoing column, so it only earns its place if
  // it beats buying that column piecemeal. Any add-on landing in Ongoing later
  // is automatically part of this sum, which is the point.
  it('prices Care+ below the add-ons it bundles', () => {
    const ongoing = ADDON_GROUPS.find((g) => g.label === 'Ongoing')
    const sum = ongoing.items.reduce((t, i) => t + Number(i.price.replace(/[^0-9]/g, '')), 0)
    expect(Number(CARE_PLUS.price.slice(1))).toBeLessThan(sum)
  })
})

// Discount language was only ever guarded on plans.js, but the old site's FAQ is
// where most of it actually lived — "saving you $676/mo versus buying them
// separately" and similar. Task 16 ports FAQ answers, so the guard has to cover
// the copy modules a porting task might carry it into.
describe('discount language stays out of every copy module', () => {
  // `/save \$/` alone misses "saving you $676/mo versus buying them separately",
  // which is the actual phrasing in the old site's FAQ — so the savings pattern
  // allows a short gap between the verb and the figure.
  const BANNED = [
    /sale/i,
    /was previously/i,
    /\/day\b/i,
    /\bsav(?:e|es|ing)\b[^.]{0,24}\$/i,
    /\bwas \$/i,
    /\bdiscount/i,
  ]

  const modules = { SERVICES, FAQS, PLANS, ADDON_GROUPS, CARE_PLUS }

  for (const [name, mod] of Object.entries(modules)) {
    it(`${name} carries none`, () => {
      const blob = JSON.stringify(mod)
      for (const banned of BANNED) {
        expect(blob).not.toMatch(banned)
      }
    })
  }
})

// "Unlimited edits" with nothing narrowing it reads as "send forty requests a
// month and have them all done tomorrow". Every unlimited-edit promise has to
// say content edits, which CONTENT_EDITS_NOTE then defines. The pattern allows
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
  const modules = { PLANS, ADDON_GROUPS, CARE_PLUS, PRICING_NOTE, COMPARE, FAQS, PLAN_NOTES }

  for (const [name, mod] of Object.entries(modules)) {
    it(`${name} never promises bare unlimited edits`, () => {
      expect(JSON.stringify(mod)).not.toMatch(BARE_UNLIMITED_EDITS)
    })
  }

  // The definition only protects the margin if it says what is NOT included.
  it('defines content edits by what they exclude as well as include', () => {
    expect(CONTENT_EDITS_NOTE).toMatch(/text/i)
    expect(CONTENT_EDITS_NOTE).toMatch(/new pages/i)
    expect(CONTENT_EDITS_NOTE).toMatch(/new features/i)
    expect(CONTENT_EDITS_NOTE).toMatch(/quoted/i)
  })
})

describe('plan positioning', () => {
  it('gives every plan a tagline and a line on who it is for', () => {
    for (const plan of PLANS) {
      expect(plan.tagline.length, plan.name).toBeGreaterThan(0)
      expect(plan.audience, plan.name).toMatch(/^For businesses/)
    }
  })

  // The middle plan is the one to sell: it is where a website starts getting
  // customers, not just existing.
  it('recommends Growth', () => {
    expect(PLANS.find((p) => p.featured).name).toBe('Growth')
  })

  // Animation and 3D is real, but it is not what a business owner pays $6,900
  // for. It may appear in the top tier, just never as one of the lines that
  // carries the justification.
  it('keeps animation and 3D out of the lead benefits', () => {
    const top = PLANS.at(-1).features
    const at = top.findIndex((f) => /3D|animat/i.test(f))
    expect(at).toBe(top.length - 1)
  })
})

describe('comparison table', () => {
  it('has one value per plan on every row', () => {
    for (const row of COMPARE) {
      expect(row.values, row.label).toHaveLength(PLANS.length)
    }
  })

  // Prices come from PLANS at render time. A price typed into the table is a
  // second copy that can drift.
  it('states no price of its own', () => {
    expect(JSON.stringify(COMPARE)).not.toMatch(/\$/)
  })

  // A tick in a lower tier's column with a dash above it would mean the upgrade
  // loses something.
  it('never takes a tick away on the way up', () => {
    for (const row of COMPARE) {
      const has = row.values.map((v) => v !== false)
      for (let i = 1; i < has.length; i++) {
        if (has[i - 1]) expect(has[i], row.label).toBe(true)
      }
    }
  })
})

// The pricing page defines content edits for the visitor; the Terms define them
// for the contract. Both have to exist, and both have to draw the same line.
describe('the Terms back up the content-edit promise', () => {
  const terms = JSON.stringify(TERMS_SECTIONS)

  it('never promise bare unlimited edits', () => {
    expect(terms).not.toMatch(BARE_UNLIMITED_EDITS)
  })

  it('define content edits, and exclude the same work the pricing page does', () => {
    const section = TERMS_SECTIONS.find((s) => s.h === 'Content Edits')
    expect(section).toBeDefined()
    const body = section.body.join(' ')
    for (const excluded of [/new pages/i, /new features/i, /integrations/i, /redesigns/i]) {
      expect(body).toMatch(excluded)
      expect(CONTENT_EDITS_NOTE).toMatch(excluded)
    }
  })
})
