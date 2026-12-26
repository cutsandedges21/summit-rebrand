import { PLANS, PRICING } from '../lib/plans.js'
import AccentButton, { ArrowLink } from './AccentButton.jsx'
import Reveal, { RevealItem } from './Reveal.jsx'

/**
 * The plans, then the guarantee, then the way out for anyone whose job is bigger
 * than a plan. Shared by both homepages and the pricing page, so the pages
 * cannot drift apart. `contact` is where the buttons lead: a section on
 * the homepages, its own page from /pricing.
 */
export default function PlanCards({ lang = 'en', contact, className = '' }) {
  const t = PRICING[lang]
  const [promise, terms] = t.guarantee

  return (
    <div className={className}>
      <Reveal
        variant="fade"
        stagger={0.12}
        amount={0.2}
        className="grid gap-14 md:grid-cols-2 md:gap-x-8 lg:gap-x-12 xl:grid-cols-4 xl:gap-x-8"
      >
        {PLANS[lang].map((plan) => (
          <RevealItem
            key={plan.id}
            data-testid="plan-block"
            data-featured={String(plan.featured)}
            // The recommended plan gets the heavier hairline. Its padding gives
            // the extra pixel back so the prices in a row still sit on one line.
            className={`flex flex-col items-start ${
              plan.featured ? 'border-t-2 border-ink pt-[15px]' : 'border-t border-ink pt-4'
            }`}
          >
            {/* The accent is a fill, never a text colour: on paper it is close
                to invisible as a letter. Both branches carry the same box, so
                only the background differs and the prices line up. */}
            <h3
              className={`mb-4 px-2 py-0.5 font-sans text-[12px] font-semibold ${
                plan.featured ? 'bg-accent' : '-ml-2'
              }`}
            >
              {plan.featured ? `${plan.name} — ${t.recommended}` : plan.name}
            </h3>
            <p className="font-display leading-none" style={{ fontSize: 'var(--text-section)' }}>
              {plan.price}
              <span className="ml-1 font-sans text-[14px] text-ink-muted">{t.perMonth}</span>
            </p>
            {/* The other half of the price, so it is set to be read rather than
                discovered. The height is held for the plan with no term, which
                keeps the lists in a row starting on one line. What is paid before
                the build comes right under the fee it belongs to. */}
            <div className="mt-4 font-sans text-[15px] leading-snug md:min-h-[5.5em]">
              <p className="font-semibold">{plan.setup}</p>
              <p>{plan.paidFirst}</p>
              {plan.term && <p className="text-ink-muted">{plan.term}</p>}
            </div>
            <ul className="mt-5 w-full">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="border-t border-rule py-2 font-sans text-[14px] text-ink-muted"
                >
                  {feature}
                </li>
              ))}
            </ul>
            {/* Pushed to the bottom, so the buttons in a row share a line however
                long the lists are. */}
            <div className="mt-auto pt-6">
              <AccentButton to={contact} outline={!plan.featured}>
                {t.cta}
              </AccentButton>
            </div>
          </RevealItem>
        ))}
      </Reveal>

      <Reveal
        as="p"
        variant="up"
        data-testid="build-start"
        className="mt-12 max-w-3xl font-sans text-[15px] leading-relaxed"
      >
        {t.start}
      </Reveal>

      <Reveal
        variant="up"
        amount={0.3}
        data-testid="guarantee"
        className="mt-8 max-w-3xl border-t border-ink pt-5"
      >
        <p>
          <span
            className="block font-display leading-tight tracking-tight"
            style={{ fontSize: 'var(--text-sub)' }}
          >
            {promise}
          </span>{' '}
          <span className="mt-2 block font-sans text-[15px] leading-relaxed">{terms}</span>
        </p>
        <ArrowLink to={contact} className="mt-4 min-h-11 font-sans text-[15px] underline">
          {t.bigger}
        </ArrowLink>
      </Reveal>
    </div>
  )
}
