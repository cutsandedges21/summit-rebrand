import { COMPARE, PLANS } from '../lib/plans.js'
import Textify from '../lib/textify.jsx'
import Reveal from './Reveal.jsx'

const plans = PLANS.en

/**
 * The plans side by side. A real table, so a screen reader can say which plan a
 * tick belongs to. The fixed layout keeps the three plan columns equal whatever
 * their values say; the scroll wrapper is only a fallback for the narrowest
 * phones.
 */
export default function PlanCompare() {
  return (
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

      <Reveal variant="up" amount={0.1} className="mt-10 overflow-x-auto">
        <table className="w-full table-fixed border-collapse font-sans text-[12px] md:text-[13px]">
          <caption className="sr-only">What each plan includes</caption>
          <colgroup>
            <col className="w-[31%] md:w-[40%]" />
            {plans.map((plan) => (
              <col key={plan.id} />
            ))}
          </colgroup>
          <thead>
            <tr className="border-b border-ink">
              <th scope="col" className="py-3 text-left">
                <span className="sr-only">Feature</span>
              </th>
              {plans.map((plan) => (
                <th key={plan.id} scope="col" className="py-3 pl-2 text-right">
                  {/* Values sit flush right, so the plan name's text has to end
                      on the same edge. The chip's padding is pulled back out
                      with a negative margin; plain names carry none. */}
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
            {COMPARE.map((row) => (
              <CompareRow key={row.label} {...row} />
            ))}
          </tbody>
        </table>
      </Reveal>
    </section>
  )
}

/** One line of the table: a label, then one cell per plan. */
function CompareRow({ label, values, strong = false }) {
  return (
    <tr className="border-t border-rule">
      <th scope="row" className="py-2.5 pr-4 text-left font-normal text-ink-muted">
        {label}
      </th>
      {values.map((value, i) => (
        <td
          key={plans[i].id}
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
