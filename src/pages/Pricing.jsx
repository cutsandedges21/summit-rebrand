import PageHeader from '../components/PageHeader.jsx'
import PlanCards from '../components/PlanCards.jsx'
import PlanCompare from '../components/PlanCompare.jsx'
import AddOns from '../components/AddOns.jsx'
import { useBackdrop } from '../components/Backdrop.jsx'

/** The homepage's plans and add-ons, with the plans compared side by side between them. */
export default function Pricing() {
  // The plans are what the page is for, so they get the colour.
  const plans = useBackdrop('pink')

  return (
    <div data-testid="pricing-page" className="px-6 py-16 md:px-12">
      <PageHeader
        label="What it costs"
        heading="Simple, honest pricing"
        intro="Three plans, one flat monthly rate each. No hidden fees. If something falls outside your plan, we'll quote it before any work is done."
      />

      <div ref={plans}>
        <PlanCards contact="/contact" className="mt-16" />
      </div>

      <PlanCompare />
      <AddOns />
    </div>
  )
}
