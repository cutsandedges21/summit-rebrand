import { ArrowLink } from './AccentButton.jsx'
import ImageSlot from './ImageSlot.jsx'
import ServiceBlock from './ServiceBlock.jsx'
import ServiceHeading from './ServiceHeading.jsx'
import { SERVICE_SECTIONS } from '../data/service-sections.js'
import { useLang } from '../lib/lang.js'

/**
 * Drawn in place of the featured screenshot until the file exists: a clinic
 * homepage as a paper wireframe, so the browser frame is never empty.
 */
function SiteSketch() {
  return (
    <svg
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      fill="none"
      stroke="var(--color-ink-faint)"
    >
      <path d="M40 34h70M390 34h40M450 34h40" />
      <rect x="520" y="22" width="80" height="24" rx="12" fill="var(--color-accent)" stroke="none" />
      <path d="M40 126h230M40 158h180" stroke="var(--color-ink)" strokeWidth="8" />
      <path d="M40 196h210M40 212h170" />
      <rect x="40" y="240" width="112" height="32" rx="16" fill="var(--color-accent)" stroke="none" />
      <rect x="330" y="76" width="270" height="212" rx="14" fill="var(--color-paper-clay)" />
      <path d="M330 288l96-104 66 62 40-34 68 76" />
      <circle cx="530" cy="130" r="20" />
      <path d="M40 330h170M235 330h170M430 330h170" />
      <path d="M40 350h110M235 350h110M430 350h110M40 366h80M235 366h80M430 366h80" />
    </svg>
  )
}

/**
 * Section 01. The featured site on the left, what comes with one on the right.
 * Reads its language from the address (French on /fr); `lang` overrides that.
 */
export default function ClinicWebsites({ lang }) {
  const routeLang = useLang()
  const { number, heading, feature, services } = SERVICE_SECTIONS[lang ?? routeLang].websites

  return (
    <section id="websites" data-testid="clinic-websites" className="px-6 py-20 md:px-12">
      <ServiceHeading number={number} heading={heading} />

      <ServiceBlock
        feature={feature}
        services={services}
        media={
          <div className="overflow-hidden rounded-[20px] border border-ink/15 bg-[#fffefa]">
            <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-ink/15 px-4 py-3">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="h-2.5 w-2.5 rounded-full border border-ink-faint" />
              ))}
              <span className="mx-auto h-5 w-1/2 rounded-full bg-paper-clay" />
            </div>
            <ImageSlot
              src={feature.image}
              alt={feature.alt}
              ratio={16 / 9}
              className="w-full object-top"
              fallback={<SiteSketch />}
            />
          </div>
        }
      >
        <ArrowLink
          to={feature.to}
          className="min-h-11 pt-5 font-sans text-[15px] font-semibold underline"
        >
          {feature.cta}
        </ArrowLink>
      </ServiceBlock>
    </section>
  )
}
