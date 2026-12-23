import { useLocation } from 'react-router-dom'

/** The site is in English, plus the full homepage in French at /fr. */
export const langOf = (pathname) => (/^\/fr\/?$/i.test(pathname) ? 'fr' : 'en')

export const useLang = () => langOf(useLocation().pathname)

// Three English pages have their French counterpart as a section of /fr, so
// "FR" lands on that section instead of making the visitor look for it.
const SECTION = { '/portfolio': '#work', '/pricing': '#pricing', '/contact': '#contact' }

/** Where the language toggle leads from the page you are on. */
export const pathIn = (lang, pathname) =>
  lang === 'fr' ? `/fr${SECTION[pathname] ?? ''}` : '/'
