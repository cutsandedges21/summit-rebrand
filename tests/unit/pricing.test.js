import { describe, it, expect } from 'vitest'
import { PLANS, ADDON_GROUPS, CARE_PLUS } from '../../src/lib/plans.js'
import { SERVICES } from '../../src/lib/services.js'
import { FAQS } from '../../src/lib/faq.js'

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
