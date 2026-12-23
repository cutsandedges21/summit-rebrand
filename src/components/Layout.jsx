import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import Cursor from './Cursor.jsx'
import { Backdrop } from './Backdrop.jsx'
import { BRAND } from '../lib/brand.js'
import { BUILDS } from '../lib/builds.js'
import { HEAD } from '../lib/head.js'
import { langOf } from '../lib/lang.js'
import { useReducedMotion } from '../lib/motion.js'
import { useSmoothScroll, scrollToElement, scrollToTop } from '../lib/smooth-scroll.js'
import { EASE } from '../lib/textify.jsx'

const TITLES = {
  // The home tab says the brand and nothing else. Every other route keeps
  // "<page> — Mossimo Studio"; titleFor skips the suffix when they match, so
  // this does not come out as "Mossimo Studio — Mossimo Studio".
  '/': BRAND,
  '/portfolio': 'Portfolio',
  '/services': 'Services',
  '/pricing': 'Pricing',
  '/about': 'About',
  '/faq': 'Questions',
  '/contact': 'Contact',
  '/privacy-policy': 'Privacy Policy',
  '/terms-of-service': 'Terms of Service',
}

/**
 * A single-page app keeps whatever <title> index.html shipped with unless
 * something changes it. Every route sharing one title is poor for search and
 * genuinely awkward on a site that sells local SEO as a service — it is also
 * invisible in a browser tab until you have several open.
 */
function titleFor(pathname) {
  if (langOf(pathname) === 'fr') return HEAD.fr.title

  const known = TITLES[pathname]
  if (known) return known === BRAND ? BRAND : `${known} — ${BRAND}`

  const build = BUILDS.find((b) => pathname === `/portfolio/${b.slug}`)
  if (build) return `${build.name} — ${BRAND}`

  // Nothing else falls through here: every real route is in TITLES, and an
  // unknown /portfolio/<slug> redirects rather than rendering. So the fallback
  // IS the 404, and naming it that beats leaving the bare brand on the one page
  // where the tab is the fastest way to see what happened.
  return `Page not found — ${BRAND}`
}

/**
 * Tells search engines the two homepages are the same page in two languages.
 * Added at runtime and only on those two: index.html is served for every other
 * route as well, and each of them would claim to be the homepage.
 */
function useLanguageLinks(pathname) {
  useEffect(() => {
    if (pathname !== '/' && langOf(pathname) !== 'fr') return undefined
    const links = Object.values(HEAD).map(({ htmlLang, url }) => {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = htmlLang
      link.href = url
      return link
    })
    document.head.append(...links)
    return () => links.forEach((link) => link.remove())
  }, [pathname])
}

export default function Layout() {
  const { pathname, hash, key } = useLocation()
  const navigation = useNavigationType()
  const lastPath = useRef(null)
  const reduced = useReducedMotion()
  const lang = langOf(pathname)

  // Lenis, in window mode. It smooths the real document scroll rather than
  // transforming a wrapper, which is what keeps position:sticky alive — see
  // lib/smooth-scroll.js.
  useSmoothScroll()

  // The key is in the list so a second click on the same section link scrolls
  // back to it, although the address has not changed.
  useEffect(() => {
    const arrived = lastPath.current !== pathname
    lastPath.current = pathname

    const target = hash && document.getElementById(hash.slice(1))
    if (target) {
      // Glide within a page, jump when the page itself is new.
      scrollToElement(target, { block: 'start', immediate: arrived })
      // Moves the reading position too, or the next Tab would start from the
      // link that was clicked rather than from the section it led to.
      target.tabIndex = -1
      target.focus({ preventScroll: true })
    } else if (arrived || navigation !== 'POP') {
      scrollToTop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash, key])

  useEffect(() => {
    document.title = titleFor(pathname)
    document.documentElement.lang = HEAD[lang].htmlLang
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', HEAD[lang].description)
  }, [pathname, lang])

  useLanguageLinks(pathname)

  return (
    <Backdrop>
      <Cursor />
      <Nav />
      <main>
        {/* Routes fade in on arrival. Changing the key remounts the wrapper, so
            `initial` applies again and the enter animation replays on every
            navigation.

            Deliberately NOT <AnimatePresence mode="wait">. Outlet is not a
            snapshot of a route — it reads the live router context — so the
            moment the location changes, the *exiting* element re-renders as the
            incoming page. Its exit then never resolves, AnimatePresence goes on
            waiting, and the new child is left at opacity 0: every link click
            produced a blank page that only a reload fixed.

            Opacity only, no transform: a transformed ancestor becomes the
            containing block for its descendants, and the pinned process column
            and the portfolio preview are both position:sticky. */}
        {reduced ? (
          <Outlet key={pathname} />
        ) : (
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: EASE.expoInOut }}
          >
            <Outlet />
          </motion.div>
        )}
      </main>
      <Footer />
    </Backdrop>
  )
}
