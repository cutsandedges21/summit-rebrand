import { Link } from 'react-router-dom'
import {
  PLANS,
  COMPARE,
  CONTENT_EDITS_NOTE,
  ADDON_GROUPS,
  CARE_PLUS,
  PRICING_BASE_NOTE,
  PRICING_NOTE,
} from '../lib/plans.js'
import PageHeader from '../components/PageHeader.jsx'
import Reveal, { RevealItem } from '../components/Reveal.jsx'
import Textify from '../lib/textify.jsx'
import { useBackdrop } from '../components/Backdrop.jsx'

export default function Pricing() {
  // The plans are what the page is for, so they get the colour.
  const plans = useBackdrop('pink')

  return (
    <div data-testid="pricing-page" className="px-6 py-16 md:px-12">
      <PageHeader
        label="What it costs"
        heading="Simple, honest pricing"
        intro="Three plans, one flat monthly base rate each, plus a one-time build fee. No hidden fees. If something falls outside your plan, we'll quote it before any work is done."
      />

      <div ref={plans}>
      <Reveal
        variant="fade"
        stagger={0.12}
        amount={0.2}
        className="mt-16 grid gap-10 md:grid-cols-3"
      >
        {PLANS.map((plan) => (
          <RevealItem
            key={plan.name}
            data-testid="plan-block"
            data-featured={String(!!plan.featured)}
            // The recommended plan gets the heavier hairline. Its padding gives
            // the extra pixel back so all three prices still sit on one line.
            className={
              plan.featured ? 'border-t-2 border-ink pt-[15px]' : 'border-t border-ink pt-4'
            }
          >
            {/* Both branches carry identical box metrics so the three prices sit
                on one line; only the background differs. A padded chip against a
                plain paragraph dropped the featured column's price by ~6px on the
                homepage before this was fixed there. */}
            <p
              className={`mb-3 inline-block px-2 py-0.5 font-sans text-[11px] font-semibold ${
                plan.featured ? 'bg-accent' : '-ml-2'
              }`}
            >
              {plan.featured ? `${plan.name} — recommended` : plan.name}
            </p>
            <p className="font-display leading-none" style={{ fontSize: 'var(--text-sub)' }}>
              {plan.price}
              <span className="ml-1 font-sans text-[12px] text-ink-muted">/mo</span>
            </p>
            <p className="mt-2 font-sans text-[12px] text-ink-muted">{plan.setup} to build</p>
            {/* What the plan is for, before what it contains. The tagline is the
                rung of the ladder; the audience line says who stands on it. */}
            <p className="mt-6 font-display text-[24px] leading-tight italic">{plan.tagline}.</p>
            <p className="mt-2 max-w-xs font-sans text-[13px] leading-relaxed text-ink-muted">
              {plan.audience}
            </p>
            <ul className="mt-5">
              {plan.features.map((f) => (
                <li
                  key={f}
                  className="border-t border-rule py-2 font-sans text-[13px] text-ink-muted"
                >
                  {f}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="group relative mt-6 inline-block overflow-hidden border border-ink px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.06em] uppercase"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.87,0,.13,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none"
              />
              <span className="relative transition-colors duration-500 group-hover:text-paper group-focus-visible:text-paper">
                Get in touch
              </span>
            </Link>
          </RevealItem>
        ))}
      </Reveal>
      </div>

      {/* Sits with the plan columns rather than in the footnote block below,
          because it qualifies the figure printed on every card. A base rate the
          visitor only discovers in the Terms is the hidden fee this page claims
          not to have. */}
      <Reveal
        as="p"
        variant="up"
        data-testid="pricing-base-note"
        className="mt-10 max-w-2xl border-t border-ink pt-4 font-sans text-[13px] leading-relaxed text-ink-muted"
      >
        {PRICING_BASE_NOTE}
      </Reveal>

      <section data-testid="plan-compare" className="mt-24 border-t border-rule pt-14">
        <Reveal as="p" variant="up" duration={0.7} className="label mb-4">
          Side by side
        </Reveal>
        <Textify
          as="h2"
          preset="riseLines"
          className="font-display leading-tight tracking-tight"
          style={{ fontSize: 'var(--text-section)' }}
        >
          Compare plans
        </Textify>

        {/* A real table, so a screen reader can say which plan a tick belongs
            to. The fixed layout keeps the three plan columns equal whatever
            their values say; the scroll wrapper is only a fallback for the
            narrowest phones. */}
        <Reveal variant="up" className="mt-10 overflow-x-auto">
          <table className="w-full table-fixed border-collapse font-sans text-[12px] md:text-[13px]">
            <caption className="sr-only">What each plan includes</caption>
            <colgroup>
              <col className="w-[31%] md:w-[40%]" />
              {PLANS.map((plan) => (
                <col key={plan.name} />
              ))}
            </colgroup>
            <thead>
              <tr className="border-b border-ink">
                <th scope="col" className="py-3 text-left">
                  <span className="sr-only">Feature</span>
                </th>
                {PLANS.map((plan) => (
                  <th key={plan.name} scope="col" className="py-3 pl-2 text-right">
                    {/* Values sit flush right, so the plan name's text has to
                        end on the same edge. The chip's padding is pulled back
                        out with a negative margin; plain names carry none. */}
                    <span
                      className={`inline-block py-0.5 text-[11px] font-semibold ${
                        plan.featured ? '-mr-2 bg-accent px-2' : ''
                      }`}
                    >
                      {plan.name}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <CompareRow label="Build" values={PLANS.map((p) => p.setup)} strong />
              <CompareRow label="Monthly" values={PLANS.map((p) => p.price)} strong />
              {COMPARE.map((row) => (
                <CompareRow key={row.label} label={row.label} values={row.values} />
              ))}
            </tbody>
          </table>
        </Reveal>

        <Reveal
          as="p"
          variant="up"
          data-testid="content-edits-note"
          className="mt-8 max-w-2xl font-sans text-[13px] leading-relaxed text-ink-muted"
        >
          {CONTENT_EDITS_NOTE}
        </Reveal>
      </section>

      <section className="mt-24 border-t border-rule pt-14">
        <Reveal as="p" variant="up" duration={0.7} className="label mb-4">
          Optional extras
        </Reveal>
        <Textify
          as="h2"
          preset="riseLines"
          className="font-display leading-tight tracking-tight"
          style={{ fontSize: 'var(--text-section)' }}
        >
          Add-ons
        </Textify>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {ADDON_GROUPS.map((group) => (
            <Reveal key={group.label} variant="up">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.11em]">
                {group.label}
              </p>
              <p className="mt-1 font-sans text-[12px] text-ink-faint">{group.note}</p>
              <ul className="mt-5">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-start justify-between gap-6 border-t border-rule py-3"
                  >
                    <span className="font-sans text-[13px] text-ink-muted">
                      {item.name}
                      {item.note && (
                        <span className="block text-[11px] text-ink-faint">{item.note}</span>
                      )}
                    </span>
                    <span className="whitespace-nowrap font-sans text-[13px] font-semibold">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal variant="up" className="mt-10 border-t border-ink pt-4">
          <span className="mb-3 inline-block bg-accent px-2 py-0.5 font-sans text-[11px] font-semibold">
            {CARE_PLUS.name}
          </span>
          <p className="font-display leading-none" style={{ fontSize: 'var(--text-sub)' }}>
            {CARE_PLUS.price}
            <span className="ml-1 font-sans text-[12px] text-ink-muted">/mo</span>
          </p>
          <p className="mt-3 max-w-lg font-sans leading-relaxed text-ink-muted">
            {CARE_PLUS.body}
          </p>
        </Reveal>

        <Reveal
          as="p"
          variant="up"
          className="mt-16 max-w-2xl font-sans text-[13px] leading-relaxed text-ink-muted"
        >
          {PRICING_NOTE}
        </Reveal>
      </section>
    </div>
  )
}

/** One line of the comparison table: a label, then one cell per plan. */
function CompareRow({ label, values, strong = false }) {
  return (
    <tr className="border-t border-rule">
      <th scope="row" className="py-2.5 pr-4 text-left font-normal text-ink-muted">
        {label}
      </th>
      {values.map((value, i) => (
        <td
          key={PLANS[i].name}
          className={`py-2.5 pl-2 text-right align-top ${
            strong ? 'font-semibold' : 'text-ink-muted'
          }`}
        >
          <CompareValue value={value} />
        </td>
      ))}
    </tr>
  )
}

/** true is a tick, false a dash, anything else prints as written. */
function CompareValue({ value }) {
  if (value === true) {
    return (
      <>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          // Block-level by default, so text-right on the cell does not move
          // it; the auto margin does.
          className="mt-0.5 ml-auto h-3.5 w-3.5 text-ink"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M3 8.5l3 3 7-7" />
        </svg>
        <span className="sr-only">Included</span>
      </>
    )
  }
  if (value === false) {
    return (
      <>
        <span aria-hidden="true" className="text-ink-faint">
          —
        </span>
        <span className="sr-only">Not included</span>
      </>
    )
  }
  return value
}
