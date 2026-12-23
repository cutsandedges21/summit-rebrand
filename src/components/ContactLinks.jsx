import { EMAIL, INSTAGRAM_URL } from '../lib/brand.js'
import { COPY } from '../lib/copy.js'
import AccentButton from './AccentButton.jsx'

/**
 * The two ways to reach the studio: the address, set large because it is the
 * thing to act on, and an Instagram message. The Instagram button is only drawn
 * once there is an address for it in lib/brand.js.
 */
export default function ContactLinks({ lang = 'en', instagram = INSTAGRAM_URL }) {
  return (
    <div className="flex flex-col items-start gap-8">
      <a
        href={`mailto:${EMAIL}`}
        className="group relative inline-block py-2 font-display leading-none"
        style={{ fontSize: 'var(--text-sub)' }}
      >
        {EMAIL}
        {/* Underlined at rest so it reads as a link without a hover, which a
            phone never gets. The accent draws over the rule on the way in. */}
        <span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-full bg-ink" />
        <span
          aria-hidden="true"
          className="absolute -bottom-[3px] left-0 h-1 w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(.87,0,.13,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
        />
      </a>
      {instagram && (
        <AccentButton href={instagram} target="_blank" rel="noreferrer">
          {COPY[lang].contact.instagram}
        </AccentButton>
      )}
    </div>
  )
}
