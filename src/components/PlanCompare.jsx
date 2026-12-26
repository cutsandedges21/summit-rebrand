import { COMPARE, PLANS, PRICING } from '../lib/plans.js'
import Textify from '../lib/textify.jsx'
import CompareTable from './CompareTable.jsx'
import Reveal from './Reveal.jsx'

/** The website plans side by side. */
export default function PlanCompare({ lang = 'en' }) {
  const t = PRICING[lang].compare

  return (
    <section data-testid="plan-compare" className="mt-24 border-t border-rule pt-14">
      <Reveal as="p" variant="up" duration={0.7} className="label mb-4">
        {t.label}
      </Reveal>
      <Textify
        as="h2"
        preset="riseLines"
        className="font-display leading-tight tracking-tight"
        style={{ fontSize: 'var(--text-section)' }}
      >
        {t.heading}
      </Textify>

      {/* Relative, so the hidden words in the cells scroll with the table instead
          of widening the page on a phone. */}
      <Reveal variant="up" amount={0.1} className="relative mt-10 overflow-x-auto">
        <CompareTable caption={t.caption} columns={PLANS[lang]} rows={COMPARE[lang]} lang={lang} />
      </Reveal>
    </section>
  )
}
