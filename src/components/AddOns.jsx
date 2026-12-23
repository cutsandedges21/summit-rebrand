import { ADD_ONS, PRICING } from '../lib/plans.js'
import Reveal, { RevealItem } from './Reveal.jsx'

/**
 * Extras, set as a plain price list. Deliberately quieter than the plans above
 * it: a smaller heading, no cards, no buttons and hairlines in the rule colour
 * rather than ink.
 */
export default function AddOns({ lang = 'en' }) {
  const t = PRICING[lang]

  return (
    <section id="add-ons" data-testid="add-ons" className="mt-24 max-w-2xl scroll-mt-28">
      <Reveal
        as="h2"
        variant="up"
        className="font-display leading-tight tracking-tight"
        style={{ fontSize: 'var(--text-sub)' }}
      >
        {t.addOns}
      </Reveal>

      <Reveal as="ul" variant="fade" stagger={0.06} amount={0.2} className="mt-5">
        {ADD_ONS[lang].map((item) => (
          <RevealItem
            as="li"
            key={item.name}
            className="flex items-baseline justify-between gap-6 border-t border-rule py-3 font-sans text-[14px]"
          >
            <span>
              {item.name}
              {item.note && (
                <span className="block text-[12px] text-ink-muted">{item.note}</span>
              )}
            </span>
            <span className="shrink-0 text-right whitespace-nowrap">
              <span className="font-semibold">{item.price}</span>
              <span className="text-ink-muted">{item.per}</span>
            </span>
          </RevealItem>
        ))}
      </Reveal>

      <Reveal variant="up" className="border-t border-rule pt-3">
        <p
          data-testid="pricing-fine-print"
          className="mt-3 font-sans text-[12px] leading-relaxed text-ink-muted"
        >
          {t.finePrint}
        </p>
      </Reveal>
    </section>
  )
}
