import PageHeader from '../components/PageHeader.jsx'
import PlanCards from '../components/PlanCards.jsx'
import PlanCompare from '../components/PlanCompare.jsx'
import AddOns from '../components/AddOns.jsx'
import BrandingPackages from '../components/BrandingPackages.jsx'
import Reveal from '../components/Reveal.jsx'
import { ArrowLink } from '../components/AccentButton.jsx'
import { useBackdrop } from '../components/Backdrop.jsx'
import { PRICING } from '../lib/plans.js'

/**
 * The homepage's plans and add-ons, with the plans compared side by side between
 * them, then the branding packages. At /pricing in English and /fr/forfaits in
 * French, where the contact section is on the homepage.
 */
export default function Pricing({ lang = 'en' }) {
  // The plans are what the page is for, so they get the colour.
  const plans = useBackdrop('pink')
  const { label, heading, intro, toBranding } = PRICING[lang].page
  const contact = lang === 'fr' ? '/fr#contact' : '/contact'

  return (
    <div data-testid="pricing-page" className="px-6 py-16 md:px-12">
      <PageHeader label={label} heading={heading} intro={intro}>
        {/* The packages are a long way down, under everything about websites. */}
        <Reveal variant="up" delay={0.25} className="mt-3">
          <ArrowLink to="#branding" className="min-h-11 font-sans text-[15px] underline">
            {toBranding}
          </ArrowLink>
        </Reveal>
      </PageHeader>

      <div ref={plans}>
        <PlanCards lang={lang} contact={contact} className="mt-16" />
      </div>

      <PlanCompare lang={lang} />
      <AddOns lang={lang} />
      <BrandingPackages lang={lang} contact={contact} />
    </div>
  )
}
