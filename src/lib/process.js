// Each step names a plate in components/Backdrop.jsx THEMES and drives the page
// colour while it owns the middle of the viewport. The number and the plate are
// the same in both languages; only the words change.
const PLATES = ['butter', 'sky', 'sage', 'blank']
const steps = (words) => words.map((step, i) => ({ num: `0${i + 1}`, theme: PLATES[i], ...step }))

export const STEPS = {
  en: steps([
    {
      title: 'Tell us about your clinic',
      body: "Send us a message, then we book a discovery call. On the call we go over your clinic, your clients and what you want the site to fix, so we know what to build. Nothing to prepare.",
    },
    {
      title: 'We design and build',
      body: "Design, copy, development — all of it. You review, you tell us what's wrong, we fix it. Two rounds of changes are included.",
    },
    {
      title: 'Launch and go live',
      body: 'Domain, hosting, performance, the lot. We handle the parts that break at 2am, so you hear about them from us and not from a customer.',
    },
    {
      title: 'We stay on after launch',
      body: 'Updates, fixes, upkeep. One flat rate, no surprise invoices, no disappearing act.',
    },
  ]),
  fr: steps([
    {
      title: 'Parlez-nous de votre clinique',
      body: "Écrivez-nous, puis on planifie un appel découverte. Pendant l'appel, on parle de votre clinique, de votre clientèle et de ce que le site doit régler, pour savoir quoi bâtir. Rien à préparer.",
    },
    {
      title: 'On conçoit et on bâtit',
      body: "Design, textes, développement\u00a0: on s'occupe de tout. Vous regardez, vous nous dites ce qui cloche, et on corrige. Deux rondes de modifications sont incluses.",
    },
    {
      title: 'Mise en ligne',
      body: "Domaine, hébergement, performance, tout le kit. On gère ce qui brise à 2\u00a0h du matin\u00a0: vous l'apprenez de nous, pas d'un client.",
    },
    {
      title: 'On reste là après le lancement',
      body: 'Mises à jour, corrections, entretien. Un tarif fixe, pas de facture surprise, et on ne disparaît pas dans la nature.',
    },
  ]),
}
