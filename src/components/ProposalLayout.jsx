import { Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect } from 'react'
import Cursor from './Cursor.jsx'
import { Backdrop } from './Backdrop.jsx'
import { useReducedMotion } from '../lib/motion.js'
import { useSmoothScroll, scrollToTop } from '../lib/smooth-scroll.js'
import { EASE } from '../lib/textify.jsx'

const SUFFIX = 'mossimo Studios'

/**
 * Private, unlisted routes: a proposal written for one reader, reached only by
 * the direct link it was sent in.
 *
 * It is a sibling of Layout rather than a page inside it, because the site's
 * chrome is the wrong chrome here. Layout mounts Nav — five links straight back
 * out to the marketing site — and Footer, which is a sitemap. Both would turn a
 * presentation into another tab of the website. What a proposal keeps from the
 * shell is everything that makes it feel like this studio: the paper, the
 * grain, the scroll-driven backdrop, Lenis and the cursor.
 *
 * Nothing in the app links here. The route is not in Nav's LINKS, not in
 * Footer's COLUMNS, and there is no sitemap.xml in public/ for it to appear in,
 * so the URL is the only way in — which is the point.
 */
const TITLES = {
  '/inked-by-her': 'Inked by Her',
}

export default function ProposalLayout() {
  const { pathname } = useLocation()
  const reduced = useReducedMotion()

  useSmoothScroll()

  useEffect(() => {
    scrollToTop()
  }, [pathname])

  useEffect(() => {
    const page = TITLES[pathname]
    document.title = page ? `${page} — ${SUFFIX}` : SUFFIX
  }, [pathname])

  /**
   * Unlisted is not the same as private, and a link pasted into a DM can still
   * end up crawled. index.html carries no robots rule, so one is added here for
   * as long as a proposal is on screen and removed on the way out — the rest of
   * the site must stay indexable.
   *
   * Deliberately NOT a Disallow line in robots.txt: that file is public, so
   * naming the path there would publish the address it is meant to keep quiet.
   */
  useEffect(() => {
    const tag = document.createElement('meta')
    tag.name = 'robots'
    tag.content = 'noindex, nofollow'
    document.head.appendChild(tag)
    return () => tag.remove()
  }, [])

  return (
    <Backdrop>
      <Cursor />

      {/* The masthead is a letterhead, not a nav. The wordmark says who wrote
          this and the label says what it is; neither is a link, because every
          link out of a proposal is a way to stop reading it. */}
      <header className="flex items-center justify-between gap-4 px-6 pt-8 md:px-12 md:pt-10">
        <img
          src="/brand/logo-wordmark.png"
          alt="mossimo Studios"
          width={2069}
          height={760}
          className="h-6 w-auto md:h-7"
        />
        <p className="label">Private proposal</p>
      </header>

      <main>
        {/* Opacity only, matching Layout: a transformed ancestor becomes the
            containing block for its descendants and would break anything
            sticky or fixed underneath it. */}
        {reduced ? (
          <Outlet />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: EASE.expoInOut }}
          >
            <Outlet />
          </motion.div>
        )}
      </main>
    </Backdrop>
  )
}
