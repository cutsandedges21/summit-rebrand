import WorkList from '../components/WorkList.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { BUILDS } from '../lib/builds.js'

export default function Portfolio() {
  return (
    <div data-testid="portfolio-page">
      <PageHeader
        className="px-6 pt-16 md:px-12"
        label="Portfolio"
        heading={
          <>
            Sites built to be <em>used</em>, <br />
            not admired
          </>
        }
        /* Sells at a glance; it does not disclaim. Provenance is stated on each
           case study instead — "Built here" or "Reference" — which is where a
           visitor who actually cares will look, and where being straight about
           it costs nothing. */
        intro="We build websites for clinics around a single job: getting someone to book. The sites below come from other industries, and every one is judged the same way, on whether its job gets done."
      />
      <WorkList builds={BUILDS} label={null} />
    </div>
  )
}
