import { useEffect } from 'react'
import BrandIcon from './BrandIcon.jsx'
import ImageSlot from './ImageSlot.jsx'
import Reveal from './Reveal.jsx'

/** Brand text is { en, fr }, or a plain string when both languages match. */
const say = (value, lang) => (typeof value === 'string' ? value : (value[lang] ?? value.en))

/**
 * Loads the brand's own typefaces, once per stylesheet. They belong to whichever
 * brands are in data/brands.js, so they cannot live in index.html with the
 * site's fonts.
 */
function useStylesheet(url) {
  useEffect(() => {
    if (!url || [...document.styleSheets].some((s) => s.href === url)) return
    if ([...document.querySelectorAll('link[rel="stylesheet"]')].some((l) => l.href === url)) return
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = url
    document.head.append(link)
  }, [url])
}

/** One block of the board: a rounded card with its name in the top corner. */
function Block({ label, className = '', style, children }) {
  return (
    <Reveal
      variant="up"
      amount={0.1}
      className={`flex flex-col rounded-[20px] bg-[#fffefa] p-6 md:p-8 ${className}`}
      style={style}
    >
      <h4 className="label mb-6">{label}</h4>
      {children}
    </Reveal>
  )
}

/**
 * Stands in for artwork that does not exist yet: the brand's name on one of its
 * own colours. The ink is skipped, because this site has no dark panels.
 */
function Plate({ brand, index }) {
  const { ink } = brand.colors
  const fills = brand.palette.filter(({ hex }) => hex !== ink)
  const { hex } = fills[index % fills.length]
  return (
    <div
      className="absolute inset-0 flex items-center justify-center text-[22px]"
      style={{
        backgroundColor: hex,
        color: ink,
        fontFamily: brand.fonts.headline.family,
      }}
    >
      {brand.name}
    </div>
  )
}

function FontSample({ use, font, lang, className }) {
  return (
    <div>
      <p className="flex justify-between gap-4 font-sans text-[12px] text-ink-muted">
        <span>{use}</span>
        <span>{font.name}</span>
      </p>
      <p className={className} style={{ fontFamily: font.family }}>
        {say(font.sample, lang)}
      </p>
    </div>
  )
}

/** Applications go two to a row. */
const pairs = (items) =>
  items.flatMap((item, i) => (i % 2 === 0 ? [items.slice(i, i + 2)] : []))

/**
 * Renders any brand in data/brands.js. `words` is the board's own labels, from
 * data/service-sections.js.
 *
 * The badge shows unless isConcept is exactly false. A brand added without the
 * field is therefore marked as a concept, which is the safe way to be wrong.
 */
export default function BrandBoard({ brand, words, lang = 'en' }) {
  useStylesheet(brand.fonts.url)
  const { ground, ink } = brand.colors
  const isConcept = brand.isConcept !== false

  return (
    <article
      data-testid="brand-board"
      aria-label={isConcept ? `${brand.name} (${words.concept})` : brand.name}
      className="rounded-[28px] bg-paper-clay p-3 md:p-4"
    >
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 pt-3 pb-6 md:px-4">
        <h3 className="font-display leading-none" style={{ fontSize: 'var(--text-sub)' }}>
          {brand.name}
        </h3>
        {isConcept && (
          <span
            data-testid="concept-badge"
            className="rounded-full bg-accent px-3 py-1 font-sans text-[11px] font-semibold"
          >
            {words.concept}
          </span>
        )}
        <p className="font-sans text-[13px] text-ink-muted sm:ml-auto">{say(brand.kind, lang)}</p>
      </header>

      <div className="grid gap-3 md:gap-4 lg:grid-cols-12">
        <Block
          label={words.mark}
          className="min-h-[340px] lg:col-span-7"
          style={{ backgroundColor: ground, '--color-ink-muted': ink }}
        >
          <div
            className="flex flex-1 flex-col items-center justify-center gap-5 pb-6 text-center"
            style={{ color: ink }}
          >
            <ImageSlot
              src={brand.logo}
              alt={`${brand.name}, logo`}
              fit="contain"
              className="flex min-h-24 w-full max-w-[420px] flex-col items-center justify-center gap-3"
              fallback={
                // Room for descenders: the slot clips, and a tight line box
                // cuts the tail off a "g".
                <span
                  className="leading-[1.35]"
                  style={{
                    fontFamily: brand.fonts.headline.family,
                    fontSize: 'clamp(56px, 8vw, 116px)',
                  }}
                >
                  {brand.name}
                </span>
              }
            />
            <p className="text-[17px]" style={{ fontFamily: brand.fonts.body.family }}>
              {say(brand.tagline, lang)}
            </p>
          </div>
        </Block>

        <Block label={words.purpose} className="lg:col-span-5">
          <p className="my-auto font-display text-[24px] leading-[1.3] md:text-[28px]">
            {say(brand.purpose, lang)}
          </p>
        </Block>

        <Block label={words.palette} className="lg:col-span-7">
          <ul className="flex flex-1 flex-col gap-3 sm:flex-row">
            {brand.palette.map((color) => (
              <li
                key={color.hex}
                className="flex items-center gap-4 sm:flex-1 sm:flex-col sm:items-stretch sm:gap-3"
              >
                <div
                  role="img"
                  aria-label={say(color.name, lang)}
                  className="h-14 w-20 shrink-0 rounded-[12px] border border-ink/10 sm:h-auto sm:min-h-40 sm:w-full sm:flex-1"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="font-sans text-[13px] leading-snug sm:min-h-[56px]">
                  <p className="font-semibold">{say(color.name, lang)}</p>
                  <p className="text-ink-muted">{color.hex.toUpperCase()}</p>
                </div>
              </li>
            ))}
          </ul>
        </Block>

        <Block label={words.typography} className="lg:col-span-5">
          <div className="flex flex-1 flex-col justify-between gap-8">
            <FontSample
              use={words.headlineFont}
              font={brand.fonts.headline}
              lang={lang}
              className="mt-3 text-[40px] leading-[1.08] md:text-[48px]"
            />
            <FontSample
              use={words.bodyFont}
              font={brand.fonts.body}
              lang={lang}
              className="mt-3 text-[15px] leading-relaxed"
            />
          </div>
        </Block>

        <Block label={words.iconography} className="lg:col-span-5">
          <ul className="my-auto grid grid-cols-3 gap-x-2 gap-y-8 sm:grid-cols-5">
            {brand.icons.map((item) => (
              <li
                key={item.icon}
                className="flex flex-col items-center gap-3 text-center font-sans text-[12px]"
              >
                <BrandIcon icon={item.icon} color={ink} />
                {say(item.label, lang)}
              </li>
            ))}
          </ul>
        </Block>

        <Block label={words.elements} className="lg:col-span-7">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {brand.elements.map((element, i) => (
              <ImageSlot
                key={element.image}
                src={element.image}
                alt={say(element.alt, lang)}
                ratio={4 / 5}
                className="w-full rounded-[12px]"
                fallback={<Plate brand={brand} index={i + 2} />}
              />
            ))}
          </div>
        </Block>

        <Block label={words.applications} className="lg:col-span-12">
          <div className="flex flex-col gap-6">
            {pairs(brand.applications).map((pair) => (
              <div key={pair[0].image} className="flex flex-col gap-6 sm:flex-row sm:gap-4">
                {pair.map((item) => (
                  // Growing each tile by its own ratio is what gives a pair one
                  // shared height without cropping either image.
                  <figure
                    key={item.image}
                    className="min-w-0 sm:[flex:var(--ratio)_1_0%]"
                    style={{ '--ratio': item.ratio }}
                  >
                    <ImageSlot
                      src={item.image}
                      alt={`${brand.name}, ${say(item.label, lang)}`}
                      ratio={item.ratio}
                      className="w-full rounded-[12px]"
                      fallback={<Plate brand={brand} index={brand.applications.indexOf(item)} />}
                    />
                    <figcaption className="mt-3 font-sans text-[13px] text-ink-muted">
                      {say(item.label, lang)}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </Block>
      </div>
    </article>
  )
}
