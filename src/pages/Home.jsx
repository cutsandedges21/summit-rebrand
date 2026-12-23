import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import TrustStrip from '../components/TrustStrip.jsx'
import WorkList from '../components/WorkList.jsx'
import ClinicWebsites from '../components/ClinicWebsites.jsx'
import BrandCreative from '../components/BrandCreative.jsx'
import PinnedProcess from '../components/PinnedProcess.jsx'
import PlanCards from '../components/PlanCards.jsx'
import AddOns from '../components/AddOns.jsx'
import ContactLinks from '../components/ContactLinks.jsx'
import Reveal from '../components/Reveal.jsx'
import { ArrowLink } from '../components/AccentButton.jsx'
import { useBackdrop } from '../components/Backdrop.jsx'
import Textify from '../lib/textify.jsx'
import { BUILDS, LIVE_SITES } from '../lib/builds.js'
import { COPY } from '../lib/copy.js'
import { rich } from '../lib/rich.js'
import { EXPERIENCE } from '../lib/stats.js'

// The first five of the portfolio, plus the live client sites wherever they
// fall in its order, so both are always on the homepage.
const SHOWN = BUILDS.filter((build, i) => i < 5 || LIVE_SITES.includes(build.slug))

/** The homepage, in English at / and in French at /fr. The words are in lib/copy.js. */
export default function Home({ lang = 'en' }) {
  // The page's one colour event. The backdrop is a fixed plate behind the
  // whole document (components/Backdrop.jsx), so the paper does not end at a
  // section edge — the entire page washes to pink as this section takes the
  // viewport, then washes back. Modelled on memoiredencrier.com.
  const pricing = useBackdrop('pink')
  const contact = useBackdrop('pink')
  const t = COPY[lang]

  return (
    <div data-testid="home-page">
      <Hero lang={lang} />
      <TrustStrip points={t.trust} />
      <WorkList id="work" builds={SHOWN} limit={SHOWN.length} lang={lang} />

      <div className="px-6 md:px-12">
        <Reveal variant="up" duration={0.7}>
          <Link
            to="/portfolio"
            className="label group inline-flex min-h-11 items-center gap-2 underline"
          >
            {t.work.all}
            <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(.87,0,.13,1)] group-hover:translate-x-1.5 motion-reduce:transition-none">
              →
            </span>
          </Link>
        </Reveal>
      </div>

      {/* The proof beat: work, then the receipt, then how the work happens. One
          line, because one fact in a grid of columns looks like the rest of the
          grid failed to load. No backdrop theme: PinnedProcess below washes to
          clay and owns the next colour event. */}
      <section className="px-6 py-20 md:px-12" data-testid="track-record">
        <Reveal as="p" variant="up" duration={0.7} className="label mb-6">
          {t.record}
        </Reveal>
        <Reveal
          as="p"
          variant="up"
          className="border-t border-ink pt-5 font-display leading-[1.05] tracking-tight"
          style={{ fontSize: 'var(--text-section)' }}
        >
          <em>{EXPERIENCE[lang].v}</em> {EXPERIENCE[lang].k}
        </Reveal>
      </section>

      <ClinicWebsites lang={lang} />
      <BrandCreative lang={lang} />

      <PinnedProcess lang={lang} />

      <section ref={pricing} id="pricing" className="scroll-mt-6 px-6 py-20 md:px-12">
        <Reveal as="p" variant="up" duration={0.7} className="label mb-4">
          {t.pricing.label}
        </Reveal>
        <Textify
          as="h2"
          preset="riseLines"
          className="font-display leading-tight tracking-tight"
          style={{ fontSize: 'var(--text-section)' }}
        >
          {t.pricing.heading}
        </Textify>
        <PlanCards lang={lang} contact="#contact" className="mt-12" />
        <AddOns lang={lang} />
      </section>

      {/* Themed pink like the pricing section above it rather than resolving
          back to paper, so the colour carries through to the footer and gets
          real dwell instead of reading as a flash on the way past. Both sections
          registering the same theme means no swap between them. */}
      <section
        ref={contact}
        id="contact"
        className="mx-6 scroll-mt-6 border-t border-ink py-24 md:mx-12"
      >
        <Reveal as="p" variant="up" duration={0.7} className="label mb-4">
          {t.contact.label}
        </Reveal>
        <Textify
          as="h2"
          preset="riseLines"
          className="max-w-4xl font-display leading-[1.04] tracking-tight"
          style={{ fontSize: 'var(--text-section)' }}
        >
          {rich(t.contact.heading)}
        </Textify>
        <Reveal
          as="p"
          variant="up"
          delay={0.2}
          className="mt-6 max-w-xl font-sans leading-relaxed text-ink-muted"
        >
          {t.contact.body}
        </Reveal>

        <Reveal variant="up" delay={0.3} className="mt-8">
          <ContactLinks lang={lang} />
          <ArrowLink to={t.contact.faq.to} className="label mt-8 min-h-11 underline">
            {t.contact.faq.label}
          </ArrowLink>
        </Reveal>
      </section>
    </div>
  )
}
