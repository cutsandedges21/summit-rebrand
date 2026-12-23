import { motion } from 'framer-motion'
import { EASE } from '../lib/textify.jsx'
import { useIsMobile, useReducedMotion } from '../lib/motion.js'

/**
 * The workhorse scroll reveal. Everything that is not type uses this, so the
 * whole site enters on one curve and one duration instead of a dozen
 * near-misses that read as sloppiness rather than variety.
 */
const VARIANTS = {
  up: {
    hidden: { y: 34, opacity: 0 },
    shown: { y: 0, opacity: 1 },
  },
  // For images: uncover from the bottom edge while the picture settles back to
  // its own scale, so the frame and its contents move at different rates.
  curtain: {
    hidden: { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08 },
    shown: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
  },
  wipe: {
    hidden: { clipPath: 'inset(0% 100% 0% 0%)' },
    shown: { clipPath: 'inset(0% 0% 0% 0%)' },
  },
  fade: {
    hidden: { opacity: 0 },
    shown: { opacity: 1 },
  },
  rule: {
    hidden: { scaleX: 0 },
    shown: { scaleX: 1 },
  },
}

/**
 * Phones get the same reveal without the wait. The desktop curve holds a block
 * nearly invisible for the first half of 0.9s, on top of any delay, so text
 * arrived about a second after the scroll did. And `amount` is a share of the
 * block, not of the screen: a tenth of a long legal page is taller than a small
 * phone, so that page never appeared at all. On a phone a block starts as soon
 * as its first pixel is close.
 */
const QUICK = { duration: 0.35, ease: EASE.power2 }

/** Variants whose hidden state is a clip, and so cannot be measured by ratio. */
const CLIPPED = new Set(['curtain', 'wipe'])

/**
 * Anything rendered through <Reveal as="..."> must appear here. An unmapped tag
 * falls back to motion.div, which silently turns a <dl> into a <div> and takes
 * the list semantics with it.
 */
const MOTION = {
  div: motion.div,
  section: motion.section,
  span: motion.span,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  dl: motion.dl,
  dt: motion.dt,
  dd: motion.dd,
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  figure: motion.figure,
  figcaption: motion.figcaption,
  img: motion.img,
  a: motion.a,
  nav: motion.nav,
  header: motion.header,
}

export default function Reveal({
  children,
  variant = 'up',
  as = 'div',
  delay = 0,
  duration = 0.9,
  stagger = 0,
  amount = 0.35,
  once = true,
  className,
  style,
  ...rest
}) {
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  const Tag = MOTION[as] ?? motion.div

  if (reduced) {
    const Plain = as
    return (
      <Plain className={className} style={style} {...rest}>
        {children}
      </Plain>
    )
  }

  const preset = VARIANTS[variant] ?? VARIANTS.up

  // A clip-path hidden state clips the element to zero area, and
  // IntersectionObserver measures the intersection AFTER clipping — so
  // intersectionRatio for these is pinned at 0 no matter where they sit on
  // screen. Any `amount` above 0 is therefore a threshold they can never cross:
  // the element stays hidden, forever, which is what happened to every
  // case-study image. `amount: 0` fires on `isIntersecting` alone, which those
  // elements do still report.
  const inView = mobile || CLIPPED.has(variant) ? 0 : amount
  const transition = mobile
    ? { ...QUICK, staggerChildren: Math.min(stagger, 0.03) }
    : { duration, ease: EASE.expoInOut, delay, staggerChildren: stagger }

  return (
    <Tag
      className={className}
      style={{ ...style, ...(variant === 'rule' ? { transformOrigin: 'left' } : null) }}
      variants={{
        hidden: preset.hidden,
        shown: { ...preset.shown, transition },
      }}
      initial="hidden"
      whileInView="shown"
      viewport={{ once, amount: inView, ...(mobile && { margin: '0px 0px 12% 0px' }) }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** A child of a staggering <Reveal>: inherits the parent's timing. */
export function RevealItem({ children, variant = 'up', as = 'div', className, style, ...rest }) {
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  const Tag = MOTION[as] ?? motion.div
  const preset = VARIANTS[variant] ?? VARIANTS.up

  if (reduced) {
    const Plain = as
    return (
      <Plain className={className} style={style} {...rest}>
        {children}
      </Plain>
    )
  }

  return (
    <Tag
      className={className}
      style={style}
      variants={{
        hidden: preset.hidden,
        shown: {
          ...preset.shown,
          transition: mobile ? QUICK : { duration: 0.9, ease: EASE.expoInOut },
        },
      }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
