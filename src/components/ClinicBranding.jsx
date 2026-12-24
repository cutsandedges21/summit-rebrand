import AccentButton, { ArrowLink } from './AccentButton.jsx'
import ImageSlot from './ImageSlot.jsx'
import ServiceBlock from './ServiceBlock.jsx'
import ServiceHeading from './ServiceHeading.jsx'
import { SERVICE_SECTIONS } from '../data/service-sections.js'

/**
 * Branding on the services page, laid out like the homepage's Websites block.
 * The picture is from the Verglas concept board, which is linked under it.
 */
export default function ClinicBranding({ lang = 'en' }) {
  const { heading, feature, services } = SERVICE_SECTIONS[lang].branding

  return (
    <section id="branding" data-testid="clinic-branding" className="mt-32 scroll-mt-28">
      <ServiceHeading heading={heading} />

      <ServiceBlock
        feature={feature}
        services={services}
        media={
          <ImageSlot
            src={feature.image}
            alt={feature.alt}
            ratio={16 / 9}
            className="w-full rounded-[20px] bg-paper"
          />
        }
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-5">
          <AccentButton to={feature.to}>{feature.cta}</AccentButton>
          <ArrowLink to={feature.board.to} className="min-h-11 font-sans text-[15px] underline">
            {feature.board.label}
          </ArrowLink>
        </div>
      </ServiceBlock>
    </section>
  )
}
