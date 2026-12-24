import { BRANDING, COMPARE_PACKAGES, PACKAGES } from '../lib/branding.js'
import { PRICING } from '../lib/plans.js'
import Textify from '../lib/textify.jsx'
import AccentButton from './AccentButton.jsx'
import CompareTable from './CompareTable.jsx'
import Reveal, { RevealItem } from './Reveal.jsx'

/**
 * The branding packages on the pricing page: three cards built like the plan
 * cards above them, the payment terms, then a small table. The packages get a
 * table of their own because nearly nothing in the website table applies to them.
 */
export default function BrandingPackages({ lang = 'en', contact }) {
  const t = BRANDING[lang]

  return (
    <section
      id="branding"
      data-testid="branding-packages"
      className="mt-28 scroll-mt-12 border-t border-ink pt-14"
    >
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

      <Reveal
        variant="fade"
        stagger={0.12}
        amount={0.2}
        className="mt-12 grid gap-14 md:grid-cols-3 md:gap-8 lg:gap-12"
      >
        {PACKAGES[lang].map((item) => (
          <RevealItem
            key={item.id}
            data-testid="package-block"
            className="flex flex-col items-start border-t border-ink pt-4"
          >
            {/* The name and the saving share a line where there is room. Between
                md and xl there is not, so all three cards hold two lines and the
                prices stay level. */}
            <div className="mb-4 flex flex-wrap content-start items-center gap-2 md:min-h-[58px] xl:min-h-0">
              <h3 className="py-0.5 pr-1 font-sans text-[12px] font-semibold">{item.name}</h3>
              {item.save && (
                <span className="bg-accent px-2 py-0.5 font-sans text-[12px] font-semibold">
                  {item.save}
                </span>
              )}
            </div>
            <p
              className="font-display leading-none whitespace-nowrap"
              style={{ fontSize: 'var(--text-section)' }}
            >
              {item.price}
              <span className="ml-1 font-sans text-[14px] text-ink-muted">{t.once}</span>
            </p>
            <div className="mt-4 font-sans text-[15px] leading-snug md:min-h-[6.875em] xl:min-h-[4.125em]">
              {item.monthly && <p className="font-semibold">{item.monthly}</p>}
              <p>{item.time}</p>
              {item.term && <p className="text-ink-muted">{item.term}</p>}
            </div>
            <ul className="mt-5 w-full">
              {item.features.map((feature) => (
                <li
                  key={feature}
                  className="border-t border-rule py-2 font-sans text-[14px] text-ink-muted"
                >
                  {feature}
                </li>
              ))}
            </ul>
            {/* Pushed to the bottom, so the three buttons share a line however long
                the lists are. */}
            <div className="mt-auto pt-6">
              <AccentButton to={contact} outline>
                {PRICING[lang].cta}
              </AccentButton>
            </div>
          </RevealItem>
        ))}
      </Reveal>

      <Reveal
        as="p"
        variant="up"
        data-testid="branding-note"
        className="mt-12 max-w-3xl font-sans text-[15px] leading-relaxed"
      >
        {t.note}
      </Reveal>

      <Reveal
        as="h3"
        variant="up"
        className="mt-20 font-display leading-tight tracking-tight"
        style={{ fontSize: 'var(--text-sub)' }}
      >
        {t.compare}
      </Reveal>
      <Reveal variant="up" amount={0.1} className="mt-6 overflow-x-auto">
        <CompareTable
          caption={t.caption}
          columns={PACKAGES[lang]}
          rows={COMPARE_PACKAGES[lang]}
          lang={lang}
        />
      </Reveal>
    </section>
  )
}
