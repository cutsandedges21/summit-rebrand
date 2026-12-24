import { Link } from 'react-router-dom'
import ConceptBadge from './ConceptBadge.jsx'
import Reveal, { RevealItem } from './Reveal.jsx'

/**
 * One service: a feature card on the left, what comes with it in rows on the
 * right. `media` is the picture at the top of the card and `children` the links
 * at the bottom of it. The words are in data/service-sections.js.
 */
export default function ServiceBlock({ feature, services, media, children }) {
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Reveal
        variant="up"
        amount={0.15}
        className="flex flex-col rounded-[28px] bg-paper-clay p-3 md:p-4 lg:col-span-7"
      >
        {media}

        <div className="flex flex-1 flex-col items-start px-3 pt-7 pb-4 md:px-4">
          {feature.concept && (
            <div className="mb-4 flex">
              <ConceptBadge>{feature.concept}</ConceptBadge>
            </div>
          )}
          <h3
            className="max-w-xl font-display leading-[1.08] tracking-tight"
            style={{ fontSize: 'var(--text-sub)' }}
          >
            {feature.title}
          </h3>
          <p className="mt-3 max-w-md font-sans text-ink-muted">{feature.body}</p>
          <div className="mt-auto">{children}</div>
        </div>
      </Reveal>

      <Reveal
        as="ul"
        variant="fade"
        stagger={0.08}
        amount={0.1}
        className="flex flex-col gap-3 lg:col-span-5"
      >
        {services.map((service) => (
          <RevealItem as="li" key={service.title} className="flex flex-1">
            {/* The same accent sweep the portfolio rows use, clipped to the
                card's corners. */}
            <Link
              to={service.to}
              data-testid="service-row"
              className="group relative flex w-full items-center gap-6 overflow-hidden rounded-[20px] border border-rule bg-[#fffefa] px-6 py-5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(.87,0,.13,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
              />
              <span className="relative min-w-0 flex-1">
                <span className="block font-display text-[26px] leading-tight tracking-tight">
                  {service.title}
                </span>{' '}
                <span className="mt-1 block font-sans text-[14px] leading-snug text-ink-muted transition-colors duration-500 group-hover:text-ink group-focus-visible:text-ink">
                  {service.body}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="relative shrink-0 font-sans text-[20px] transition-transform duration-500 ease-[cubic-bezier(.87,0,.13,1)] group-hover:translate-x-1.5 motion-reduce:transition-none"
              >
                →
              </span>
            </Link>
          </RevealItem>
        ))}
      </Reveal>
    </div>
  )
}
