import { useLocation } from 'react-router-dom'
import { PAGES } from './head.js'

const tidy = (pathname) => pathname.toLowerCase().replace(/(.)\/+$/, '$1')

/** The entry in PAGES for an address in either language, if it has one. */
export const pageAt = (pathname) => {
  const path = tidy(pathname)
  return PAGES.find(({ en, fr }) => en === path || fr === path)
}

/** English, except the pages that have an address of their own under /fr. */
export const langOf = (pathname) => (pageAt(pathname)?.fr === tidy(pathname) ? 'fr' : 'en')

export const useLang = () => langOf(useLocation().pathname)

// Three English pages have their French counterpart as a section of /fr, so
// "FR" lands on that section instead of making the visitor look for it.
const SECTION = { '/portfolio': '#work', '/pricing': '#pricing', '/contact': '#contact' }

/** Where the language toggle leads from the page you are on. */
export const pathIn = (lang, pathname) =>
  pageAt(pathname)?.[lang] ??
  (lang === 'fr' ? `/fr${SECTION[tidy(pathname)] ?? ''}` : '/')
