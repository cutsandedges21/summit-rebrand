import { Link, useLocation } from 'react-router-dom'
import { HEAD } from '../lib/head.js'
import { pathIn } from '../lib/lang.js'
import { LEGAL } from '../lib/legal.js'
import PageHeader from './PageHeader.jsx'
import Reveal, { RevealItem } from './Reveal.jsx'

/**
 * Shared shell for the Privacy Policy and Terms of Service, in both languages.
 * Each version links to the other at the top: a Québec client has to be offered
 * the French one, and the toggle in the nav is easy to miss when reading a contract.
 *
 * The effective date and the contact block are not decoration — the ported copy
 * refers to both. "Changes take effect once posted, and the date above reflects
 * the most recent revision" needs a date above it, and "contact us using the
 * details below" needs details below it. Only the SECTIONS arrays were ported
 * from the old site, so both references dangled until these were added back.
 */
const WORDS = {
  en: {
    label: 'Legal',
    effective: 'Effective',
    other: { lang: 'fr', text: 'Lire en français' },
    contact: 'Contact us',
    questions: 'Questions about this document, or a request about your information, go to',
  },
  fr: {
    label: 'Mentions légales',
    effective: 'En vigueur le',
    other: { lang: 'en', text: 'Read in English' },
    contact: 'Nous joindre',
    questions:
      'Pour toute question sur ce document, ou toute demande au sujet de vos renseignements, écrivez à',
  },
}

export default function LegalPage({ testId, doc, lang = 'en' }) {
  const { pathname } = useLocation()
  const { email, [lang]: page } = LEGAL[doc]
  const t = WORDS[lang]

  return (
    <div data-testid={testId} className="px-6 py-16 md:px-12">
      <PageHeader label={t.label} heading={page.title} />
      <Reveal
        as="p"
        variant="up"
        delay={0.16}
        data-testid="legal-effective-date"
        className="mt-5 font-sans text-[13px] text-ink-muted"
      >
        {t.effective} {page.effective}
      </Reveal>
      <Reveal variant="up" delay={0.2}>
        <Link
          to={pathIn(t.other.lang, pathname)}
          hrefLang={HEAD[t.other.lang].htmlLang}
          lang={HEAD[t.other.lang].htmlLang}
          className="inline-flex min-h-11 items-center font-sans text-[13px] underline underline-offset-4"
        >
          {t.other.text}
        </Link>
      </Reveal>

      <Reveal variant="fade" stagger={0.06} amount={0} className="mt-8 max-w-2xl">
        {page.sections.map((section) => (
          <RevealItem as="section" key={section.h} className="border-t border-rule py-7">
            <h2
              className="font-display leading-tight tracking-tight"
              style={{ fontSize: 'var(--text-sub)' }}
            >
              {section.h}
            </h2>
            {section.body?.map((p) => (
              <p key={p} className="mt-3 font-sans leading-relaxed text-ink-muted">
                {p}
              </p>
            ))}
            {section.list && (
              <ul className="mt-4">
                {section.list.map((item) => (
                  <li
                    key={item}
                    className="border-t border-rule py-2 font-sans text-[13px] text-ink-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </RevealItem>
        ))}

        <RevealItem as="section" data-testid="legal-contact" className="border-t border-rule py-7">
          <h2
            className="font-display leading-tight tracking-tight"
            style={{ fontSize: 'var(--text-sub)' }}
          >
            {t.contact}
          </h2>
          <p className="mt-3 font-sans leading-relaxed text-ink-muted">
            {t.questions}{' '}
            <a href={`mailto:${email}`} className="underline">
              {email}
            </a>
            .
          </p>
        </RevealItem>
      </Reveal>
    </div>
  )
}
