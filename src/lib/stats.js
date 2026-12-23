/**
 * The studio's track record, owner-supplied rather than derived from this repo.
 * It lives here because the homepage, the About page and the posters all quote
 * it. The figure and the words are split only so they can be set differently;
 * `experience(lang)` is the whole line.
 */
export const EXPERIENCE = {
  en: { v: '7 years', k: 'of web design experience' },
  fr: { v: '7 ans', k: "d'expérience en conception web" },
}

export const experience = (lang) => `${EXPERIENCE[lang].v} ${EXPERIENCE[lang].k}`
