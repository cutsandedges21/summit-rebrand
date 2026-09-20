import { useRef } from 'react'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import Magnetic from '../components/Magnetic.jsx'
import { useBackdrop } from '../components/Backdrop.jsx'
import Textify from '../lib/textify.jsx'
import { PLANS } from '../lib/plans.js'
import { scrollToElement } from '../lib/smooth-scroll.js'
import {
  APPROACH,
  APPROACH_INTRO,
  BEST_FIT,
  BUILD,
  CLOSING,
  HERO,
  IDEAS,
  IDEA_INTRO,
  MAILTO,
  META,
  OPTIONS_INTRO,
  OPTIONS_NOTE,
  OPTIONS_TRUNCATED,
  PLAN_NOTES,
  PROPOSAL,
  SHOTS,
  WHY,
  WORK,
} from '../lib/inked-by-her.js'

/**
 * A private proposal for one reader, reached only by its direct link. It hangs
 * off ProposalLayout rather than Layout, so it arrives with no nav and no
 * sitemap footer — see the note in components/ProposalLayout.jsx.
 *
 * Every price on this page comes from lib/plans.js untouched. The only thing
 * written for this reader is the framing around them (lib/inked-by-her.js).
 */

/** Shared anatomy: hairline over the column, then a display numeral. */
function Numbered({ n, title, body }) {
  return (
    <>
      <p className="font-sans text-[11px] font-semibold tracking-[0.11em] text-ink-faint">{n}</p>
      <h3 className="mt-3 font-display leading-tight tracking-tight" style={{ fontSize: '22px' }}>
        {title}
      </h3>
      {/* Capped rather than filling the column: the idea cards run two-up, and
          on a wide screen an uncapped 13px paragraph reaches a ~90 character
          measure, which is past the point anyone reads comfortably. */}
      <p className="mt-3 max-w-md font-sans text-[13px] leading-relaxed text-ink-muted">{body}</p>
    </>
  )
}

/**
 * The homepage, sketched — phone first, then the same page wide.
 *
 * Hairlines and one accent fill, which is the site's whole visual language, and
 * it keeps the sketch inside the design rules the e2e suite asserts: nothing
 * rounded, nothing dark, no border over 2px. Diagonals mark a photograph the way
 * a paper wireframe does, so nobody mistakes this for the design itself.
 */
const INK = 'var(--color-ink)'
// Not --color-rule. The sketch sits in the section that washes the page to
// clay, and the rule tint was sampled against paper — on clay it is a 1.1:1
// line, which is to say no line at all. ink-faint is the quietest tone that
// still draws on both.
const DRAFT = 'var(--color-ink-faint)'

function Plate({ x, y, w, h }) {
  return (
    <g stroke={DRAFT} strokeWidth="1" fill="none">
      <rect x={x} y={y} width={w} height={h} />
      <path d={`M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}`} />
    </g>
  )
}

function PhoneSketch() {
  return (
    <svg viewBox="0 0 150 340" className="block h-auto w-full" aria-hidden="true">
      <rect x="0.5" y="0.5" width="149" height="339" fill="none" stroke={INK} strokeWidth="1" />
      <path d="M0 28H150" stroke={DRAFT} strokeWidth="1" />
      <path d="M10 19H46" stroke={INK} strokeWidth="2" />
      <Plate x={10} y={40} w={130} h={118} />
      <path d="M10 176H84" stroke={INK} strokeWidth="2" />
      <path d="M10 186H120M10 194H102" stroke={DRAFT} strokeWidth="1" />
      <rect x="10" y="206" width="54" height="13" fill="var(--color-accent)" />
      <Plate x={10} y={234} w={62} h={46} />
      <Plate x={78} y={234} w={62} h={46} />
      <Plate x={10} y={288} w={62} h={46} />
      <Plate x={78} y={288} w={62} h={46} />
    </svg>
  )
}

function DesktopSketch() {
  return (
    <svg viewBox="0 0 520 340" className="block h-auto w-full" aria-hidden="true">
      <rect x="0.5" y="0.5" width="519" height="339" fill="none" stroke={INK} strokeWidth="1" />
      <path d="M0 36H520" stroke={DRAFT} strokeWidth="1" />
      <path d="M16 24H74" stroke={INK} strokeWidth="2" />
      <path d="M350 22H386M398 22H430" stroke={DRAFT} strokeWidth="1" />
      <rect x="450" y="14" width="54" height="14" fill="var(--color-accent)" />
      <Plate x={16} y={52} w={488} h={146} />
      <path d="M16 220H160" stroke={INK} strokeWidth="2" />
      <path d="M16 230H300" stroke={DRAFT} strokeWidth="1" />
      <Plate x={16} y={246} w={152} h={78} />
      <Plate x={184} y={246} w={152} h={78} />
      <Plate x={352} y={246} w={152} h={78} />
    </svg>
  )
}

export default function InkedByHer() {
  // Pricing wears pink everywhere on this site, and the closing ask wears sage,
  // the same green the contact page uses. The idea section takes clay so the
  // page warms slightly as it starts making its case. Everything else is paper.
  const idea = useBackdrop('clay')
  const options = useBackdrop('pink')
  const closing = useBackdrop('sage')

  const ideaTop = useRef(null)

  const toIdea = (event) => {
    event.preventDefault()
    // Routed through Lenis so the smooth scroll and the browser's own do not
    // fight; falls back to scrollIntoView when Lenis is off.
    scrollToElement(ideaTop.current, { offset: -24 })
  }

  return (
    <div data-testid="inked-by-her-page">
      {/* ---------------------------------------------------------------- hero */}
      <section className="px-6 pt-14 pb-24 md:px-12 md:pt-24 md:pb-32">
        <Reveal as="p" variant="up" duration={0.7} className="label">
          {HERO.eyebrow}
        </Reveal>

        <Textify
          as="h1"
          preset="riseLines"
          delay={0.08}
          amount={0.2}
          className="mt-6 max-w-5xl font-display leading-[1.02] tracking-tight"
          style={{ fontSize: 'calc(var(--text-hero) * 0.88)' }}
        >
          Your work deserves <br />a room of its <em>own</em>
        </Textify>

        {/* The headline runs the full width above this; only the standfirst and
            the CTA share the row with the photograph. Constraining the h1 to a
            text column instead would have wrapped it at every width between
            1024 and 1440, which is most of them. */}
        <div className="mt-8 grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)] md:items-start md:gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
          <div>
            <Reveal as="p" variant="up" delay={0.22} className="max-w-xl font-sans leading-relaxed text-ink-muted">
              {HERO.intro}
            </Reveal>

            <Reveal variant="up" delay={0.34} className="mt-10">
              <Magnetic>
                <a
                  href="#the-idea"
                  onClick={toIdea}
                  className="group relative inline-block overflow-hidden bg-accent px-5 py-3 font-sans text-[11px] font-semibold tracking-[0.06em] uppercase"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.87,0,.13,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none"
                  />
                  <span className="relative transition-colors duration-500 group-hover:text-paper group-focus-visible:text-paper">
                    {HERO.cta}
                  </span>
                </a>
              </Magnetic>
            </Reveal>
          </div>

          {/* Her own studio shot, uncovered from the bottom edge — the site's
              image reveal, unchanged. Width and height are declared so the row
              does not reflow when it decodes. */}
          <Reveal as="figure" variant="curtain" delay={0.2} className="max-w-[360px]">
            <img
              src={HERO.portrait.src}
              alt={HERO.portrait.alt}
              width={HERO.portrait.w}
              height={HERO.portrait.h}
              className="block w-full"
            />
            <figcaption className="mt-3 font-sans text-[11px] text-ink-faint">
              {HERO.portrait.caption}
            </figcaption>
          </Reveal>
        </div>

        {/* The letterhead line. Three facts, set like the front matter of a
            document, which is most of what tells the reader this was written
            for her rather than published for everyone. */}
        <Reveal
          variant="fade"
          stagger={0.1}
          amount={0.2}
          className="mt-20 grid max-w-2xl gap-6 sm:grid-cols-3"
        >
          {META.map((item) => (
            <RevealItem key={item.k} className="border-t border-rule pt-3">
              <p className="label">{item.k}</p>
              <p className="mt-1 font-sans text-[13px] font-medium">{item.v}</p>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* ----------------------------------------------------------- the idea */}
      <section id="the-idea" ref={ideaTop} className="px-6 py-24 md:px-12 md:py-32">
        <div ref={idea}>
          <Reveal as="p" variant="up" duration={0.7} className="label mb-4">
            The idea
          </Reveal>
          <Textify
            as="h2"
            preset="riseLines"
            amount={0.3}
            className="max-w-3xl font-display leading-[1.06] tracking-tight"
            style={{ fontSize: 'var(--text-section)' }}
          >
            A place that is <em>yours</em>, <br />not a grid you rent
          </Textify>
          <Reveal
            as="p"
            variant="up"
            delay={0.18}
            className="mt-6 max-w-xl font-sans leading-relaxed text-ink-muted"
          >
            {IDEA_INTRO}
          </Reveal>

          <Reveal
            variant="fade"
            stagger={0.12}
            amount={0.2}
            className="mt-16 grid gap-10 sm:grid-cols-2"
          >
            {IDEAS.map((item) => (
              <RevealItem key={item.n} className="border-t border-ink pt-4">
                <Numbered {...item} />
              </RevealItem>
            ))}
          </Reveal>

          {/* The sketch. Phone first and larger in the reading order, because
              that is the screen this site is designed on and nearly every one of
              her clients will arrive on one. */}
          <Reveal variant="up" amount={0.15} className="mt-20 border-t border-rule pt-10">
            <p className="label mb-8">Roughly the shape of it</p>
            <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:gap-12">
              <figure className="w-[140px] shrink-0">
                <PhoneSketch />
                <figcaption className="mt-3 font-sans text-[11px] text-ink-faint">
                  Phone — designed first
                </figcaption>
              </figure>
              <figure className="min-w-0 flex-1 sm:max-w-[620px]">
                <DesktopSketch />
                <figcaption className="mt-3 font-sans text-[11px] text-ink-faint">
                  Desktop — the same page, given width
                </figcaption>
              </figure>
            </div>
            <p className="mt-8 max-w-lg font-sans text-[13px] leading-relaxed text-ink-muted">
              A sketch, not the design. The real one is drawn from your photography and your
              palette once we have talked.
            </p>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------- her own work */}
      {/* Deliberately paper rather than a colour plate. Five dark photographs
          are the only saturated thing on this page, and a tinted backdrop under
          them turns a portfolio into a swatch. */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <Reveal as="p" variant="up" duration={0.7} className="label mb-4">
          {WORK.label}
        </Reveal>
        <Textify
          as="h2"
          preset="riseLines"
          amount={0.3}
          className="max-w-3xl font-display leading-[1.06] tracking-tight"
          style={{ fontSize: 'var(--text-section)' }}
        >
          Most artists pick <br />a <em>lane</em>
        </Textify>
        <Reveal
          as="p"
          variant="up"
          delay={0.18}
          className="mt-6 max-w-2xl font-sans leading-relaxed text-ink-muted"
        >
          {WORK.intro}
        </Reveal>

        {/* A masonry, not a tidy grid of squares. Every piece keeps its own
            aspect ratio, because cropping a back piece to fit a tile is exactly
            what the feed already does to her — and what this page is arguing
            against.

            One column on a phone, not two. The section's whole claim is that a
            grid makes her work small, and a two-up grid of 160px thumbnails on
            the page making that claim would be answering itself. */}
        <Reveal
          variant="fade"
          stagger={0.08}
          amount={0.05}
          className="mt-16 columns-1 gap-5 sm:columns-2 md:columns-3 md:gap-8"
        >
          {SHOTS.map((shot) => (
            <RevealItem
              key={shot.src}
              as="figure"
              variant="curtain"
              data-testid="proposal-shot"
              className="mb-8 break-inside-avoid md:mb-12"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                width={shot.w}
                height={shot.h}
                loading="lazy"
                className="block w-full"
              />
              <figcaption className="mt-3">
                <span className="block font-sans text-[11px] font-semibold tracking-[0.11em] uppercase">
                  {shot.style}
                </span>
                <span className="mt-1 block font-sans text-[12px] leading-relaxed text-ink-muted">
                  {shot.note}
                </span>
              </figcaption>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal
          as="p"
          variant="up"
          className="mt-4 max-w-xl border-t border-ink pt-4 font-sans text-[13px] leading-relaxed text-ink-muted"
        >
          {WORK.outro}
        </Reveal>
      </section>

      {/* ------------------------------------------------------ what we'd build */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <Reveal as="p" variant="up" duration={0.7} className="label mb-4">
          What we would build
        </Reveal>
        <Textify
          as="h2"
          preset="riseLines"
          amount={0.3}
          className="max-w-3xl font-display leading-[1.06] tracking-tight"
          style={{ fontSize: 'var(--text-section)' }}
        >
          Seven pieces, <em>one</em> site
        </Textify>

        <Reveal
          variant="fade"
          stagger={0.09}
          amount={0.15}
          as="ol"
          className="mt-16 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3"
        >
          {BUILD.map((item) => (
            <RevealItem key={item.n} as="li" className="border-t border-ink pt-4">
              <Numbered {...item} />
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* ------------------------------------------------------- our approach */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <Reveal as="p" variant="up" duration={0.7} className="label mb-4">
          Our approach
        </Reveal>
        <Textify
          as="h2"
          preset="riseLines"
          amount={0.3}
          className="max-w-3xl font-display leading-[1.06] tracking-tight"
          style={{ fontSize: 'var(--text-section)' }}
        >
          Built around the brand, <br />not around a <em>template</em>
        </Textify>
        <Reveal
          as="p"
          variant="up"
          delay={0.18}
          className="mt-6 max-w-xl font-sans leading-relaxed text-ink-muted"
        >
          {APPROACH_INTRO}
        </Reveal>

        <Reveal
          variant="fade"
          stagger={0.1}
          amount={0.2}
          as="dl"
          className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {APPROACH.map((item) => (
            <RevealItem key={item.title} className="border-t border-rule pt-3">
              <dt className="font-sans text-[11px] font-semibold tracking-[0.11em] uppercase">
                {item.title}
              </dt>
              <dd className="mt-3 font-sans text-[13px] leading-relaxed text-ink-muted">
                {item.body}
              </dd>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* ------------------------------------------------------- the options */}
      <section ref={options} className="px-6 py-24 md:px-12 md:py-32">
        <Reveal as="p" variant="up" duration={0.7} className="label mb-4">
          The options
        </Reveal>
        <Textify
          as="h2"
          preset="riseLines"
          amount={0.3}
          className="max-w-3xl font-display leading-[1.06] tracking-tight"
          style={{ fontSize: 'var(--text-section)' }}
        >
          Three ways to <em>do it</em>
        </Textify>
        <Reveal
          as="p"
          variant="up"
          delay={0.18}
          className="mt-6 max-w-xl font-sans leading-relaxed text-ink-muted"
        >
          {OPTIONS_INTRO}
        </Reveal>

        {/* Four columns, and the recommended plan takes two of them. Prominence
            is built out of the things this design system already has — a wider
            column, a 2px hairline instead of 1, the accent chip, the larger
            display size and the full list — rather than out of a card, a shadow
            or a badge, none of which exist anywhere else on this site. */}
        <Reveal
          variant="fade"
          stagger={0.12}
          amount={0.15}
          className="mt-16 grid items-start gap-10 md:grid-cols-4"
        >
          {PLANS.map((plan) => {
            const best = plan.name === BEST_FIT
            const shown = best ? plan.features : plan.features.slice(0, OPTIONS_TRUNCATED)
            const rest = plan.features.length - shown.length

            return (
              <RevealItem
                key={plan.name}
                data-testid="proposal-plan"
                data-best={String(best)}
                className={
                  best
                    ? 'border-t-2 border-ink pt-4 md:col-span-2'
                    : 'border-t border-ink pt-4'
                }
              >
                <p
                  className={`mb-3 inline-block px-2 py-0.5 font-sans text-[11px] font-semibold ${
                    best ? 'bg-accent' : '-ml-2'
                  }`}
                >
                  {best ? `${plan.name} — best fit` : plan.name}
                </p>
                <p
                  className="font-display leading-none"
                  style={{ fontSize: best ? 'var(--text-section)' : 'var(--text-sub)' }}
                >
                  {plan.price}
                  <span className="ml-1 font-sans text-[12px] text-ink-muted">/mo</span>
                </p>
                <p className="mt-2 font-sans text-[12px] text-ink-muted">
                  {plan.setup} to build. {plan.tagline}.
                </p>

                <p
                  className={`mt-5 font-sans leading-relaxed text-ink-muted ${
                    best ? 'max-w-xl text-[14px]' : 'text-[13px]'
                  }`}
                >
                  {PLAN_NOTES[plan.name]}
                </p>

                <ul className={best ? 'mt-6 sm:columns-2 sm:gap-8' : 'mt-6'}>
                  {shown.map((f) => (
                    <li
                      key={f}
                      className="break-inside-avoid border-t border-rule py-2 font-sans text-[13px] text-ink-muted"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                {rest > 0 && (
                  <p className="mt-3 font-sans text-[12px] text-ink-faint">
                    {rest} more included — the full list comes with the quote.
                  </p>
                )}
              </RevealItem>
            )
          })}
        </Reveal>

        <Reveal
          as="p"
          variant="up"
          className="mt-12 max-w-2xl border-t border-ink pt-4 font-sans text-[13px] leading-relaxed text-ink-muted"
        >
          {OPTIONS_NOTE}
        </Reveal>
      </section>

      {/* -------------------------------------------------------------- why us */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <Reveal as="p" variant="up" duration={0.7} className="label mb-4">
          Why {PROPOSAL.studio}
        </Reveal>
        <Reveal
          variant="fade"
          stagger={0.1}
          amount={0.2}
          as="dl"
          className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {WHY.map((item) => (
            <RevealItem key={item.title} className="border-t border-ink pt-4">
              <dt
                className="font-display leading-tight tracking-tight"
                style={{ fontSize: '20px' }}
              >
                {item.title}
              </dt>
              <dd className="mt-3 font-sans text-[13px] leading-relaxed text-ink-muted">
                {item.body}
              </dd>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* ------------------------------------------------------------ closing */}
      <section ref={closing} className="border-t border-ink px-6 py-28 md:px-12 md:py-36">
        <Reveal as="p" variant="up" duration={0.7} className="label mb-4">
          {CLOSING.eyebrow}
        </Reveal>
        <Textify
          as="h2"
          preset="riseLines"
          amount={0.3}
          className="max-w-4xl font-display leading-[1.04] tracking-tight"
          style={{ fontSize: 'var(--text-section)' }}
        >
          Like the direction? <br />
          Let's bring it to <em>life</em>
        </Textify>
        <Reveal
          as="p"
          variant="up"
          delay={0.2}
          className="mt-6 max-w-xl font-sans leading-relaxed text-ink-muted"
        >
          {CLOSING.body}
        </Reveal>

        <Reveal variant="up" delay={0.3} className="mt-10 flex flex-wrap items-center gap-6">
          <Magnetic>
            <a
              href={MAILTO}
              data-testid="proposal-cta"
              className="group relative inline-block overflow-hidden bg-accent px-5 py-3 font-sans text-[11px] font-semibold tracking-[0.06em] uppercase"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.87,0,.13,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none"
              />
              <span className="relative transition-colors duration-500 group-hover:text-paper group-focus-visible:text-paper">
                {CLOSING.cta}
              </span>
            </a>
          </Magnetic>
          <a
            href={MAILTO}
            className="group relative font-sans text-[13px] text-ink-muted transition-colors duration-300 hover:text-ink"
          >
            {PROPOSAL.email}
            <span
              aria-hidden="true"
              className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.87,0,.13,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
            />
          </a>
        </Reveal>

        {/* The sign-off, not a footer. A proposal ends the way a document ends. */}
        <div className="mt-24 flex flex-wrap items-baseline justify-between gap-4 border-t border-rule pt-4">
          <p className="label">
            Prepared for {PROPOSAL.client} · {PROPOSAL.date}
          </p>
          <p className="font-sans text-[11px] text-ink-faint">
            © {new Date().getFullYear()} {PROPOSAL.studio}
          </p>
        </div>
      </section>
    </div>
  )
}
