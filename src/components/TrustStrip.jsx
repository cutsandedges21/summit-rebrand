import Reveal, { RevealItem } from './Reveal.jsx'

/**
 * Three promises, directly under the hero. Short enough to read without
 * stopping, and ruled like the rest of the site rather than boxed or iconed.
 */
export default function TrustStrip({ points }) {
  return (
    <Reveal
      as="ul"
      variant="fade"
      stagger={0.1}
      amount={0.3}
      data-testid="trust-strip"
      className="mx-6 border-y border-ink md:mx-12 md:grid md:grid-cols-3"
    >
      {points.map((point) => (
        <RevealItem
          as="li"
          key={point}
          className="border-t border-rule py-3 text-center font-display text-[20px] leading-tight first:border-t-0 md:border-t-0 md:border-l md:px-4 md:py-5 md:first:border-l-0 lg:text-[24px]"
        >
          {point}
        </RevealItem>
      ))}
    </Reveal>
  )
}
