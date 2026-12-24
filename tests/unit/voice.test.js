import { describe, it, expect } from 'vitest'
import { STEPS } from '../../src/lib/process.js'

// The brand is a personal name, but the site speaks as "we" — decided 2026-09-06,
// reversing the earlier first-person-singular direction. This guard keeps that
// consistent: singular "I / my / me / mine" must never leak back in.
//
// Whole-word matching throughout, so "Business" does not trip "us" and "time"
// does not trip "me". Verified by the self-test below.
export const SINGULAR = /\bI\b|\bI'[a-z]+|\b(?:my|mine|me)\b/i

describe('the voice guard itself', () => {
  // A guard nobody has watched work is not a guard. These pin its exact edges,
  // because the whole-word behaviour is the only thing keeping it from firing
  // on ordinary words that happen to contain "me" or "my".
  it('catches first person singular', () => {
    for (const bad of ['I build websites', "I'm available", 'my process', 'tell me more']) {
      expect(bad).toMatch(SINGULAR)
    }
  })

  it('does not fire on ordinary words that contain those letters', () => {
    for (const ok of ['We build websites', 'Business email setup', 'Sometimes', 'company']) {
      expect(ok).not.toMatch(SINGULAR)
    }
  })
})

describe('process copy', () => {
  it('has four steps', () => {
    expect(STEPS.en).toHaveLength(4)
  })

  it('gives every step a number, title and body', () => {
    for (const step of STEPS.en) {
      expect(step.num).toMatch(/^0[1-4]$/)
      expect(step.title.length).toBeGreaterThan(0)
      expect(step.body.length).toBeGreaterThan(0)
    }
  })

  it('speaks as "we", never as "I"', () => {
    for (const step of STEPS.en) {
      expect(`${step.title} ${step.body}`).not.toMatch(SINGULAR)
    }
  })
})

import { ADD_ONS, PLANS, PRICING } from '../../src/lib/plans.js'
import { COPY } from '../../src/lib/copy.js'

describe('pricing copy', () => {
  it('speaks as "we", never as "I"', () => {
    expect(JSON.stringify([PLANS.en, ADD_ONS.en, PRICING.en])).not.toMatch(SINGULAR)
  })
})

// English only: "me" and "mine" are ordinary French words.
describe('homepage, nav and footer copy', () => {
  it('speaks as "we", never as "I"', () => {
    expect(JSON.stringify(COPY.en)).not.toMatch(SINGULAR)
  })
})

import { BRANDING, PACKAGES } from '../../src/lib/branding.js'
import { SERVICES, SERVICES_PAGE } from '../../src/lib/services.js'
import { FAQS } from '../../src/lib/faq.js'

describe('services copy', () => {
  it('has four services', () => {
    expect(SERVICES.en).toHaveLength(4)
    expect(SERVICES.fr).toHaveLength(4)
  })

  it('speaks as "we", never as "I"', () => {
    expect(JSON.stringify([SERVICES.en, SERVICES_PAGE.en, BRANDING.en, PACKAGES.en])).not.toMatch(
      SINGULAR,
    )
  })
})

describe('faq copy', () => {
  it('gives every entry a question and an answer', () => {
    for (const f of [...FAQS.en, ...FAQS.fr]) {
      expect(f.q.endsWith('?')).toBe(true)
      expect(f.a.length).toBeGreaterThan(0)
    }
  })

  // Only the ANSWERS are brand voice. The questions are the customer speaking,
  // so "Do I own the site?" is correct and must not be flagged.
  it('answers as "we", never as "I"', () => {
    expect(FAQS.en.map((f) => f.a).join(' ')).not.toMatch(SINGULAR)
  })
})

import { PRIVACY_SECTIONS, TERMS_SECTIONS } from '../../src/lib/legal.js'

describe('legal copy', () => {
  it('has sections with headings', () => {
    for (const set of [PRIVACY_SECTIONS, TERMS_SECTIONS]) {
      expect(set.length).toBeGreaterThan(0)
      for (const section of set) {
        expect(section.h.length).toBeGreaterThan(0)
        expect(section.body || section.list).toBeTruthy()
      }
    }
  })

  it('speaks as "we", never as "I"', () => {
    const blob = JSON.stringify({ PRIVACY_SECTIONS, TERMS_SECTIONS })
    expect(blob).not.toMatch(SINGULAR)
  })

  it('never names the retired brand', () => {
    const blob = JSON.stringify({ PRIVACY_SECTIONS, TERMS_SECTIONS })
    expect(blob).not.toMatch(/summit sites/i)
  })
})
