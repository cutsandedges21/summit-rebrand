import { describe, it, expect } from 'vitest'
import { SINGULAR } from './voice.test.js'
import { PLANS } from '../../src/lib/plans.js'
import { EXPERIENCE, experience } from '../../src/lib/stats.js'
import { BUILDS } from '../../src/lib/builds.js'
import { FORMATS, SUPPORTED, pageSize } from '../../posters/formats.mjs'
import { SERVICES } from '../../src/lib/services.js'
import {
  HOOKS, LANGS, FOOT, STATS, PLAN_COLUMNS, AUDIT_POINTS, SHOWCASE,
  SERVICE_LIST, FACTS, PLAN_ROWS, INFO_HEADS,
  URL, URL_SHORT, EMAIL,
} from '../../posters/copy.mjs'

// A poster is the one brand surface with no undo. Everything these tests guard
// is something that, shipped wrong, is wrong for as long as the paper is on the
// wall: a stale price, a dead URL, a headline in the wrong voice, content
// printed outside the area the guillotine leaves behind.

const HOOK_NAMES = Object.keys(HOOKS)

describe('poster copy', () => {
  it('covers every hook in both languages', () => {
    for (const hook of HOOK_NAMES) {
      for (const lang of LANGS) {
        const c = HOOKS[hook][lang]
        expect(c, `${hook}.${lang}`).toBeTruthy()
        for (const field of ['label', 'head', 'sub', 'cta']) {
          expect(c[field]?.length, `${hook}.${lang}.${field}`).toBeGreaterThan(0)
        }
      }
    }
  })

  // The italic run is the brand's one emphasis gesture and the templates split
  // headlines on it. An odd number of markers means an unclosed <em> that
  // italicises the rest of the poster.
  it('balances the italic markers in every headline', () => {
    for (const hook of HOOK_NAMES) {
      for (const lang of LANGS) {
        const stars = (HOOKS[hook][lang].head.match(/\*/g) ?? []).length
        expect(stars % 2, `${hook}.${lang} has an unclosed italic`).toBe(0)
      }
    }
  })

  // Scoped to English on purpose. SINGULAR matches \bme\b and \bmine\b, which
  // are ordinary French words — "peu importe" and the rest would trip it. The
  // French voice is checked by reading it, not by this regex.
  it('speaks as "we", never as "I", in English', () => {
    const blob = HOOK_NAMES.map((h) => Object.values(HOOKS[h].en).join(' ')).join(' ')
    expect(blob).not.toMatch(SINGULAR)
    expect(
      JSON.stringify([FOOT.en, STATS.en, AUDIT_POINTS.en, SERVICE_LIST.en, FACTS.en, INFO_HEADS.en]),
    ).not.toMatch(SINGULAR)
  })

  it('never names the retired brand', () => {
    expect(JSON.stringify(HOOKS)).not.toMatch(/summit sites/i)
  })
})

describe('numbers come from the site, not from the poster', () => {
  it('quotes the lead plan price rather than a literal', () => {
    expect(HOOKS.price.en.sub).toContain(PLANS.en[0].price)
    expect(HOOKS.price.fr.sub).toContain(PLANS.fr[0].price)
  })

  it('prints all three plans at the prices PLANS defines', () => {
    for (const lang of LANGS) {
      expect(PLAN_COLUMNS[lang].map((p) => p.price)).toEqual(PLANS[lang].map((p) => p.price))
    }
  })

  it('marks the same plan as featured that the site features', () => {
    const site = PLANS.en.findIndex((p) => p.featured)
    for (const lang of LANGS) {
      expect(PLAN_COLUMNS[lang].findIndex((p) => p.featured)).toBe(site)
    }
  })

  it('quotes the track record from lib/stats.js, and no client count', () => {
    for (const lang of LANGS) expect(STATS[lang]).toEqual([EXPERIENCE[lang]])
  })

  it('counts the builds rather than naming a number', () => {
    for (const lang of LANGS) {
      expect(HOOKS.work[lang].sub).toContain(String(BUILDS.length))
    }
  })
})

describe('Quebec typography', () => {
  // "69 $" with a non-breaking space, not "$69". The single most common tell of
  // an English poster run through a translator, on the set whose entire purpose
  // is to read as French to a Montreal business owner.
  it('sets the currency sign after the amount', () => {
    for (const p of PLAN_COLUMNS.fr) {
      expect(p.price).toMatch(/^[\d,]+ \$$/)
    }
  })

  it('never leaves a leading dollar sign in French copy', () => {
    const blob = JSON.stringify([
      HOOK_NAMES.map((h) => HOOKS[h].fr),
      PLAN_COLUMNS.fr,
      PLAN_ROWS.fr,
      AUDIT_POINTS.fr,
      FOOT.fr,
      STATS.fr,
      SERVICE_LIST.fr,
      FACTS.fr,
      INFO_HEADS.fr,
    ])
    expect(blob).not.toMatch(/\$\d/)
  })
})

describe('the destination', () => {
  it('is one live URL, everywhere', () => {
    expect(URL).toBe('https://mossimo.studio/')
    expect(URL).toContain(URL_SHORT)
  })

  it('carries an email that matches the site', () => {
    expect(EMAIL).toBe('contact@mossimo.studio')
  })
})

describe('formats', () => {
  it('gives every format a bleed on all four edges', () => {
    for (const [key, f] of Object.entries(FORMATS)) {
      expect(f.bleed, key).toBeGreaterThan(0)
      const page = pageSize(f)
      expect(page.w).toBeCloseTo(f.trim.w + f.bleed * 2, 6)
      expect(page.h).toBeCloseTo(f.trim.h + f.bleed * 2, 6)
    }
  })

  // 0.125in is the floor a commercial guillotine's drift needs. Content inside
  // it survives a bad cut; content outside it is a gamble on every sheet.
  it('keeps content at least an eighth of an inch inside the trim', () => {
    for (const [key, f] of Object.entries(FORMATS)) {
      expect(f.pad, key).toBeGreaterThanOrEqual(0.125)
    }
  })

  // Below about 0.75in a QR stops being reliable for a phone held at arm's
  // length, which is the only way any of these are ever scanned.
  it('never prints a QR too small to scan', () => {
    for (const [key, f] of Object.entries(FORMATS)) {
      expect(f.qr, key).toBeGreaterThanOrEqual(0.75)
    }
  })

  it('only claims hooks that exist', () => {
    for (const [key, hooks] of Object.entries(SUPPORTED)) {
      expect(FORMATS[key], `SUPPORTED names format "${key}"`).toBeTruthy()
      for (const hook of hooks) {
        expect(HOOK_NAMES, `${key} claims hook "${hook}"`).toContain(hook)
      }
    }
  })

  it('has a shell for every format', () => {
    for (const key of Object.keys(FORMATS)) {
      expect(SUPPORTED[key]?.length, `${key} supports no hooks`).toBeGreaterThan(0)
    }
  })

  // The info sheet is the one hook whose content does not fit every format at
  // the same verbosity, so each format has to say how much it can carry.
  it('declares an info density every format knows how to render', () => {
    for (const [key, f] of Object.entries(FORMATS)) {
      expect(['full', 'dense', 'stacked'], `${key}.info`).toContain(f.info)
    }
  })

  it('leaves the tear-off tabs room inside the flyer', () => {
    expect(FORMATS.tearoff.tabs.height).toBeLessThan(FORMATS.tearoff.trim.h / 2)
  })

  // The tab code is rotated a quarter turn, so the tab's WIDTH is what limits
  // it. Both bounds matter: too small and the modules fall under what a phone
  // resolves; wider than the tab and it is cut in half by the next tab's line.
  it('sizes the tear-off tab QR to fit the tab and still scan', () => {
    const { tabs, trim } = FORMATS.tearoff
    const tabWidth = trim.w / tabs.count
    expect(tabs.qr).toBeGreaterThanOrEqual(0.6)
    expect(tabs.qr).toBeLessThan(tabWidth)
  })
})

describe('the showcase grid', () => {
  it('names only builds that exist', () => {
    for (const slug of SHOWCASE) {
      expect(BUILDS.find((b) => b.slug === slug), `SHOWCASE names "${slug}"`).toBeTruthy()
    }
  })

  it('has enough builds for the largest grid', () => {
    const biggest = Math.max(...Object.values(FORMATS).map((f) => f.shots))
    expect(SHOWCASE.length).toBeGreaterThanOrEqual(biggest)
  })

  // spec §2: the two images that belong to real businesses are barred from the
  // site's catalogue, and a poster is a wider distribution than the site.
  it('inherits the catalogue exclusions', () => {
    expect(SHOWCASE).not.toContain('cutsandedges')
    expect(SHOWCASE).not.toContain('glorync')
  })
})

describe('the info sheet', () => {
  it('lists every service the site lists, in both languages', () => {
    for (const lang of LANGS) {
      expect(SERVICE_LIST[lang]).toHaveLength(SERVICES[lang].length)
      for (const s of SERVICE_LIST[lang]) {
        expect(s.title.length).toBeGreaterThan(0)
        expect(s.blurb.length).toBeGreaterThan(0)
      }
    }
  })

  it('keeps the English services verbatim from services.js', () => {
    expect(SERVICE_LIST.en).toEqual(SERVICES.en.map((s) => ({ title: s.title, blurb: s.blurb })))
  })

  it('quotes both the monthly and the setup fee from PLANS', () => {
    for (const lang of LANGS) {
      expect(PLAN_ROWS[lang].map((p) => [p.price, p.setup])).toEqual(
        PLANS[lang].map((p) => [p.price, p.setup]),
      )
    }
  })

  it('says something under every plan, in both languages', () => {
    for (const lang of LANGS) {
      for (const row of PLAN_ROWS[lang]) expect(row.note?.length, row.name).toBeGreaterThan(0)
    }
  })

  it('sets the French setup fees the Quebec way', () => {
    for (const row of PLAN_ROWS.fr) {
      expect(row.setup).not.toMatch(/\$\d/)
      // The space before the sign must be NON-BREAKING. A normal space lets the
      // amount and the sign land on different lines, which is the one thing the
      // Quebec form is there to prevent.
      expect(row.setup).toMatch(/\d \$/)
    }
  })

  it('names the same plans as the price poster', () => {
    for (const lang of LANGS) {
      expect(PLAN_ROWS[lang].map((p) => p.name)).toEqual(PLAN_COLUMNS[lang].map((p) => p.name))
    }
  })

  it('gives the facts table the same rows in both languages', () => {
    expect(FACTS.fr).toHaveLength(FACTS.en.length)
    for (const lang of LANGS) {
      for (const fact of FACTS[lang]) {
        expect(fact.k.length).toBeGreaterThan(0)
        expect(fact.v.length).toBeGreaterThan(0)
      }
    }
  })

  it('derives the facts from the same sources the About page uses', () => {
    const en = Object.fromEntries(FACTS.en.map((f) => [f.k, f.v]))
    expect(en['Track record']).toBe(experience('en'))
    expect(en['Plans from']).toBe(`${PLANS.en[0].price} a month`)
  })

  it('heads every column in both languages', () => {
    for (const lang of LANGS) {
      for (const key of ['services', 'plans', 'facts', 'contact']) {
        expect(INFO_HEADS[lang][key]?.length, `${lang}.${key}`).toBeGreaterThan(0)
      }
    }
  })
})

describe('the masthead sheet', () => {
  const withMasthead = Object.entries(FORMATS).filter(([key]) =>
    SUPPORTED[key].includes('masthead'),
  )

  it('is offered on the posters and nowhere else', () => {
    expect(withMasthead.map(([key]) => key)).toEqual(['tabloid', 'a3'])
  })

  // The brief was "bigger logo, do not compromise legibility". These are the
  // floors that turn that into something a future edit cannot quietly undo.
  it('sets the services large enough to be the thing that stands out', () => {
    for (const [key, f] of withMasthead) {
      // Bigger than the sheet's own body copy, and genuinely display-scale.
      expect(f.type.svc, `${key}.type.svc`).toBeGreaterThanOrEqual(28)
      expect(f.type.svc, `${key}.type.svc`).toBeGreaterThan(f.type.sub)
      expect(f.type.svcBody, `${key}.type.svcBody`).toBeGreaterThanOrEqual(12)
    }
  })

  // Nothing on this sheet may be smaller than the same thing on the `info`
  // sheet — the extra room for the lockup comes out of whitespace and the
  // dropped headline, never out of the body sizes.
  it('never shrinks body copy below the info sheet it replaces', () => {
    for (const [key, f] of withMasthead) {
      expect(f.type.svcBody, `${key}`).toBeGreaterThanOrEqual(f.type.foot)
    }
  })

  it('declares a logo width', () => {
    for (const [key, f] of withMasthead) {
      expect(f.masthead.width, `${key}.masthead.width`).toBeGreaterThan(0.4)
      expect(f.masthead.width, `${key}.masthead.width`).toBeLessThanOrEqual(1)
    }
  })
})

describe('type floors', () => {
  // A poster cannot be zoomed. Anything under 6pt is decoration, not text, and
  // 6pt is already only defensible on a business card held in the hand.
  it('never specifies type below 6pt in any format', () => {
    for (const [key, f] of Object.entries(FORMATS)) {
      for (const [name, size] of Object.entries(f.type)) {
        expect(size, `${key}.type.${name}`).toBeGreaterThanOrEqual(6)
      }
    }
  })

  it('keeps wall-read formats at 9pt and up', () => {
    for (const key of ['tabloid', 'a3', 'tearoff']) {
      for (const [name, size] of Object.entries(FORMATS[key].type)) {
        expect(size, `${key}.type.${name}`).toBeGreaterThanOrEqual(9)
      }
    }
  })
})
