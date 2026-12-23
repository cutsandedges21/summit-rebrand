import BrandBoard from './BrandBoard.jsx'
import ServiceHeading from './ServiceHeading.jsx'
import { BRANDS } from '../data/brands.js'
import { SERVICE_SECTIONS } from '../data/service-sections.js'
import { useLang } from '../lib/lang.js'

/**
 * Section 02. One board per brand in data/brands.js, in that order. Reads its
 * language from the address (French on /fr); `lang` overrides that.
 */
export default function BrandCreative({ lang }) {
  const routeLang = useLang()
  const shown = lang ?? routeLang
  const { number, heading, body, board } = SERVICE_SECTIONS[shown].brand

  return (
    <section id="brand" data-testid="brand-creative" className="px-6 py-20 md:px-12">
      <ServiceHeading number={number} heading={heading} body={body} />
      <div className="flex flex-col gap-10">
        {BRANDS.map((brand) => (
          <BrandBoard key={brand.slug} brand={brand} words={board} lang={shown} />
        ))}
      </div>
    </section>
  )
}
