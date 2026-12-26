/**
 * Composes the HTML for one (format, hook, language) poster.
 *
 * The split is deliberate: the FORMAT owns the shell — page size, bleed, which
 * slots exist, how big the type is — and the HOOK owns what goes in the slots.
 * That is what keeps forty-odd artifacts from being forty-odd designs. Adding a
 * sixth hook means adding copy; adding a sixth format means adding a shell.
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { COLOR, FONT, FONT_LINK, ROOT } from './tokens.mjs'
import { pageSize } from './formats.mjs'
import { qrSvg } from './qr.mjs'
import { LOGO } from './marks.mjs'
import { BRAND } from '../src/lib/brand.js'
import { BUILDS } from '../src/lib/builds.js'
import {
  HOOKS, FOOT, STATS, PLAN_COLUMNS, AUDIT_POINTS, SHOWCASE, URL, URL_SHORT, EMAIL,
  SERVICE_LIST, FACTS, PLAN_ROWS, INFO_HEADS,
} from './copy.mjs'

const CSS = readFileSync(resolve(ROOT, 'posters/print.css'), 'utf8')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** `*run*` marks the italic. One emphasis gesture, matching the site's hero. */
const headline = (s) =>
  esc(s)
    .split('*')
    .map((part, i) => (i % 2 ? `<em>${part}</em>` : part))
    .join('')

/** Chromium loads these off disk; a bare /builds/... path resolves to nothing. */
const asset = (publicPath) => pathToFileURL(resolve(ROOT, 'public', publicPath.replace(/^\//, ''))).href

/**
 * Hook visuals need different amounts of the page. The screenshot grid and the
 * price table are themselves large blocks of information, so their headlines
 * step down to leave the room — otherwise the visual gets squeezed into a strip
 * and stops being evidence.
 */
const HEAD_SCALE = {
  statement: 1, work: 0.7, price: 0.84, audit: 0.88, proof: 0.9, info: 0.58,
  // Unused — the masthead sheet has its own shell and no .head element. Listed
  // so the lookup never returns undefined and quietly multiplies a size to NaN.
  masthead: 1,
}

/** How wide the logo prints on the masthead sheet. */
const mastLogoWidth = (f) => (f.masthead ? (f.trim.w * f.masthead.width).toFixed(3) : 0)

const shots = (n) =>
  SHOWCASE.map((slug) => {
    const build = BUILDS.find((b) => b.slug === slug)
    if (!build) throw new Error(`posters/copy.mjs: SHOWCASE names "${slug}", which is not in BUILDS`)
    return { src: asset(build.image), alt: build.name }
  }).slice(0, n)

/* ── the pieces ──────────────────────────────────────────────────────────── */

const visual = (hook, lang, f) => {
  if (hook === 'statement') {
    return `<div class="lockup"><img class="mark" src="${LOGO}" alt="${BRAND}"></div>`
  }

  if (hook === 'work') {
    const list = shots(f.shots)
      .map((s) => `<img src="${s.src}" alt="${esc(s.alt)}">`)
      .join('')
    return `<div class="shots shots-${f.shots}">${list}</div>`
  }

  if (hook === 'price') {
    const cols = PLAN_COLUMNS[lang]
      .map(
        (p) => `<div class="plan">
          <span class="plan-name${p.featured ? ' is-featured' : ''}">${esc(p.name)}</span>
          <div class="plan-price">${esc(p.price)}<small>${lang === 'fr' ? '/mois' : '/mo'}</small></div>
          <div class="plan-note">${esc(p.note)}</div>
        </div>`,
      )
      .join('')
    return `<div class="plans">${cols}</div>`
  }

  if (hook === 'audit') {
    const points = AUDIT_POINTS[lang].map((p) => `<li>${esc(p)}</li>`).join('')
    return `<div class="audit">
      <div class="audit-blob blob"><span>${lang === 'fr' ? 'Gratuit' : 'Free'}</span></div>
      <ul class="audit-points">${points}</ul>
    </div>`
  }

  if (hook === 'info') return infoSheet(lang, f)

  // proof
  const cards = STATS[lang]
    .map((s) => `<div class="stat"><div class="stat-v">${esc(s.v)}</div><div class="stat-k">${esc(s.k)}</div></div>`)
    .join('')
  return `<div class="stats">${cards}</div>`
}

/**
 * The information sheet's three columns: what the studio does, what each plan
 * costs to build and to keep, and the facts someone would otherwise have to
 * email to ask for.
 *
 * Three columns on a poster, one stacked column on a business card. The card
 * keeps the services and the entry price and drops the facts table — at 3.5in
 * a six-row table of two-word values is unreadable, and the two things a card
 * has to carry are what this is and what it starts at.
 */
const infoSheet = (lang, f) => {
  const h = INFO_HEADS[lang]
  const density = f.info
  const terse = density !== 'full'

  const services = SERVICE_LIST[lang]
    .map(
      (s) => `<div class="info-item">
        <div class="info-t">${esc(s.title)}</div>
        ${terse ? '' : `<div class="info-b">${esc(s.blurb)}</div>`}
      </div>`,
    )
    .join('')

  const plans = PLAN_ROWS[lang]
    .map(
      (p) => `<div class="info-item">
        <div class="info-plan">
          <span class="info-plan-name${p.featured ? ' is-featured' : ''}">${esc(p.name)}</span>
          <span class="info-plan-price">${esc(p.price)}<small>${esc(p.per)}</small></span>
        </div>
        <div class="info-b">${terse ? esc(p.setup) : `${esc(p.setup)}. ${esc(p.note)}.`}</div>
      </div>`,
    )
    .join('')

  const facts = FACTS[lang]
    .map(
      (fact) => `<div class="info-item info-fact">
        <dt>${esc(fact.k)}</dt><dd>${esc(fact.v)}</dd>
      </div>`,
    )
    .join('')

  const col = (heading, items, tag = 'div') =>
    `<${tag} class="info-col">
      <div class="info-h">${esc(heading)}</div>
      <div class="info-items">${items}</div>
    </${tag}>`

  // A card has no room for three columns or for a heading that repeats the
  // eyebrow directly above it. It gets the service names and nothing else; the
  // entry price is added by the card shell, which owns that row.
  if (density === 'stacked') {
    return `<div class="info info-stack">
      <div class="info-col"><div class="info-items">${services}</div></div>
    </div>`
  }

  return `<div class="info info-full${density === 'dense' ? ' info-dense' : ''}">
    ${col(h.services, services)}
    ${col(h.plans, plans)}
    ${col(h.facts, facts, 'dl')}
  </div>`
}

const foot = (lang, qr) => `<div class="foot">
  <div class="rule"></div>
  <div class="foot-row">
    <div class="foot-left">
      <div class="qr">${qr}</div>
      <div>
        <div class="scanline">${esc(FOOT[lang].scan)}</div>
        <div class="foot-url">${esc(URL_SHORT)}</div>
        <div class="foot-text">${esc(EMAIL)}</div>
      </div>
    </div>
    <div class="foot-text" style="text-align:right">${esc(FOOT[lang].where).replace('. ', '.<br>')}</div>
  </div>
</div>`

const tabs = (lang, tabQr) => {
  const what = lang === 'fr' ? 'sites web · Montréal' : 'web design · Montreal'
  const one = `<div class="tab"><div class="tab-inner">
      <div class="tab-qr">${tabQr}</div>
      <div><div class="tab-url">${esc(URL_SHORT)}</div><div class="tab-what">${esc(what)}</div></div>
    </div></div>`
  return `<div class="tabs">${one.repeat(10)}</div>`
}

/* ── the shells ──────────────────────────────────────────────────────────── */

const posterShell = (hook, lang, f, qr, tabQr, key) => {
  const c = HOOKS[hook][lang]
  const isTearoff = key === 'tearoff'
  return `<section class="sheet">
    ${grainAndCrops()}
    <article class="frame"${isTearoff ? ` style="bottom:calc(var(--bleed) + var(--tab-h) + var(--gap-md))"` : ''}>
      <div class="top">
        <div class="label">${esc(c.label)}</div>
        <img class="mark" src="${LOGO}" alt="${BRAND}">
      </div>
      <div class="head-block"><h1 class="head">${headline(c.head)}</h1></div>
      ${hook === 'info' && f.info === 'dense' ? '' : `<p class="sub">${esc(c.sub)}</p>`}
      <div class="visual${hook === 'work' ? ' fill' : ''}${hook === 'info' ? ' fill tight' : ''}">${visual(hook, lang, f)}</div>
      ${foot(lang, qr)}
    </article>
    ${isTearoff ? tabs(lang, tabQr) : ''}
  </section>`
}

/**
 * The logo-led reference sheet.
 *
 * Its own shell rather than a `visual` inside posterShell, because the standard
 * shell opens with an eyebrow, a big serif headline and a paragraph, and this
 * sheet's whole premise is that the MARK opens it. Reusing that shell would
 * have meant a headline competing with the logo for the top of the page.
 *
 * The small logo that every other poster carries top-right is dropped here for
 * the same reason.
 */
const mastheadShell = (hook, lang, f, qr, tabQr, key) => {
  const c = HOOKS[hook][lang]
  const h = INFO_HEADS[lang]
  const isTearoff = key === 'tearoff'

  const services = SERVICE_LIST[lang]
    .map(
      (s) => `<div class="svc">
        <div class="svc-t">${esc(s.title)}</div>
        <div class="svc-b">${esc(s.blurb)}</div>
      </div>`,
    )
    .join('')

  const plans = PLAN_ROWS[lang]
    .map(
      (p) => `<div class="info-item">
        <div class="info-plan">
          <span class="info-plan-name${p.featured ? ' is-featured' : ''}">${esc(p.name)}</span>
          <span class="info-plan-price">${esc(p.price)}<small>${esc(p.per)}</small></span>
        </div>
        <div class="info-b">${esc(p.setup)}. ${esc(p.note)}.</div>
      </div>`,
    )
    .join('')

  const facts = FACTS[lang]
    .map(
      (fact) => `<div class="info-item info-fact"><dt>${esc(fact.k)}</dt><dd>${esc(fact.v)}</dd></div>`,
    )
    .join('')

  // Four across on a tabloid, two-by-two on the narrower tear-off — at four
  // columns on 8.5in a service blurb wraps to six lines in a 1.8in column.
  const cols = isTearoff ? 2 : 4

  return `<section class="sheet">
    ${grainAndCrops()}
    <article class="frame masthead"${
      isTearoff ? ` style="bottom:calc(var(--bleed) + var(--tab-h) + var(--gap-md))"` : ''
    }>
      <div class="mast">
        <img class="mark mast-logo" src="${LOGO}" alt="${BRAND}">
        <h1 class="mast-line">${headline(c.head)}</h1>
        <p class="mast-sub">${esc(c.sub)}</p>
      </div>

      <div class="svc-wrap">
        <div class="info-h">${esc(h.services)}</div>
        <div class="svc-grid svc-${cols}">${services}</div>
      </div>

      <div class="mast-lower">
        <div class="info-col"><div class="info-h">${esc(h.plans)}</div><div class="info-items">${plans}</div></div>
        <dl class="info-col"><div class="info-h">${esc(h.facts)}</div><div class="info-items">${facts}</div></dl>
      </div>

      <div style="margin-top:auto">${foot(lang, qr)}</div>
    </article>
    ${isTearoff ? tabs(lang, tabQr) : ''}
  </section>`
}

const cardShells = (hook, lang, f, qr) => {
  const c = HOOKS[hook][lang]
  let points
  if (hook === 'audit') {
    points = `<ul class="card-points">${AUDIT_POINTS[lang].map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`
  } else if (hook === 'info') {
    // Services stacked, then the one number a card has to carry. The full
    // three-column sheet does not reduce to 3.5×2 and is not attempted.
    const from = lang === 'fr' ? 'Forfaits dès' : 'Plans from'
    // Setup: the lowest monthly price, and the lower setup fee of the two that share it.
    const entry = PLAN_ROWS[lang].find((p) => p.featured)
    points = `${infoSheet(lang, f)}
      <p class="foot-text"><strong>${esc(from)} ${esc(entry.price)}${esc(
        entry.per,
      )}</strong> · ${esc(entry.setup)}</p>`
  } else {
    points = `<p class="foot-text">${esc(c.sub)}</p>`
  }

  const front = `<section class="sheet">
    ${grainAndCrops()}
    <article class="frame">
      <div class="card-face card-front">
        <img class="mark" src="${LOGO}" alt="${BRAND}" style="width:var(--lockup-w)">
        <div class="foot-text">${esc(FOOT[lang].where)}</div>
      </div>
    </article>
  </section>`

  const back = `<section class="sheet">
    ${grainAndCrops()}
    <article class="frame">
      <div class="card-face">
        <div>
          <div class="label">${esc(c.label)}</div>
          ${
            hook === 'info'
              ? ''
              : `<h2 class="head" style="margin-top:var(--gap-sm)">${headline(c.head)}</h2>`
          }
        </div>
        ${points}
        <div class="card-row">
          <div class="qr">${qr}</div>
          <div style="text-align:right">
            <div class="foot-url">${esc(URL_SHORT)}</div>
            <div class="foot-text">${esc(EMAIL)}</div>
          </div>
        </div>
      </div>
    </article>
  </section>`

  return front + back
}

const grainAndCrops = () => `<div class="grain"></div>
  <div class="crops">
    <i class="h" style="left:0;top:var(--bleed)"></i><i class="v" style="left:var(--bleed);top:0"></i>
    <i class="h" style="right:0;top:var(--bleed)"></i><i class="v" style="right:var(--bleed);top:0"></i>
    <i class="h" style="left:0;bottom:var(--bleed)"></i><i class="v" style="left:var(--bleed);bottom:0"></i>
    <i class="h" style="right:0;bottom:var(--bleed)"></i><i class="v" style="right:var(--bleed);bottom:0"></i>
  </div>`

/* ── the page ────────────────────────────────────────────────────────────── */

export async function buildHtml({ format, key, hook, lang }) {
  const f = format
  const page = pageSize(f)
  const qr = await qrSvg(URL)
  // Lower correction, bigger modules. See posters/qr.mjs.
  const tabQr = await qrSvg(URL, 'M')
  const t = f.type

  // Gaps scale off the SHORT side, not the width, so a tall format does not
  // inherit a gap sized for a page it is narrower than.
  const base = Math.min(f.trim.w, f.trim.h)

  const vars = `
    --paper:${COLOR.paper}; --ink:${COLOR.ink}; --ink-muted:${COLOR.inkMuted};
    --ink-faint:${COLOR.inkFaint}; --rule:${COLOR.rule}; --accent:${COLOR.accent};
    --font-display:${FONT.display}; --font-sans:${FONT.sans};
    --page-w:${page.w}in; --page-h:${page.h}in;
    --bleed:${f.bleed}in; --pad:${f.pad}in;
    --t-label:${t.label}pt; --t-head:${(t.head * HEAD_SCALE[hook]).toFixed(1)}pt;
    --t-sub:${t.sub}pt; --t-stat:${t.stat}pt; --t-foot:${t.foot}pt;
    --t-url:${(t.sub * 1.4).toFixed(1)}pt;
    --t-info:${(t.sub * 0.82).toFixed(1)}pt;
    --t-svc:${t.svc ?? 0}pt; --t-svc-body:${t.svcBody ?? 0}pt;
    --t-mast-line:${(t.sub * 1.75).toFixed(1)}pt;
    --mast-logo-w:${mastLogoWidth(f)}in;
    --t-info-price:${(t.sub * 1.5).toFixed(1)}pt;
    --gap-sm:${(base * 0.035).toFixed(3)}in;
    --gap-md:${(base * 0.06).toFixed(3)}in;
    --gap-lg:${(base * 0.1).toFixed(3)}in;
    --qr:${f.qr}in;
    --mark-w:${(f.trim.w * 0.17).toFixed(3)}in;
    --lockup-w:${(f.trim.w * f.lockup).toFixed(3)}in;
    --blob:${(f.trim.w * 0.3).toFixed(3)}in;
    ${f.tabs ? `--tab-h:${f.tabs.height}in; --tab-qr:${f.tabs.qr}in;` : ''}
  `

  let body
  if (hook === 'masthead') body = mastheadShell(hook, lang, f, qr, tabQr, key)
  else if (key === 'card') body = cardShells(hook, lang, f, qr)
  else body = posterShell(hook, lang, f, qr, tabQr, key)

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONT_LINK}" rel="stylesheet">
<style>
@page { size: ${page.w}in ${page.h}in; margin: 0; }
:root { ${vars} }
${CSS}
</style>
</head>
<body>${body}</body>
</html>`
}
