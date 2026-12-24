import Reveal from './Reveal.jsx'
import Textify from '../lib/textify.jsx'

/** Optional number, big heading and optional line: the opening the service sections share. */
export default function ServiceHeading({ number, heading, body }) {
  return (
    <div className="mb-10 md:mb-14">
      {number && (
        <Reveal as="p" variant="up" duration={0.7} className="label mb-4">
          {number}
        </Reveal>
      )}
      <Textify
        as="h2"
        preset="riseLines"
        className="font-display leading-[1.04] tracking-tight"
        style={{ fontSize: 'calc(var(--text-section) * 1.2)' }}
      >
        {heading}
      </Textify>
      {body && (
        <Reveal as="p" variant="up" delay={0.15} className="mt-4 max-w-xl font-sans text-ink-muted">
          {body}
        </Reveal>
      )}
    </div>
  )
}
