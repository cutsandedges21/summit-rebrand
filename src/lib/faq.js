/**
 * The questions page, in both languages. What it says about payment, ownership,
 * leaving and timing is also said in lib/legal.js, lib/legal-fr.js and
 * lib/plans.js, so change them together. Branding is also in lib/branding.js.
 */
import { PACKAGES } from './branding.js'

const price = (lang, id) => PACKAGES[lang].find((p) => p.id === id).price

export const FAQS = {
  en: [
    {
      q: 'Who actually builds the site?',
      a: 'Whoever answers your email. Design, copy, development, launch and everything after it. You will never be handed to an account manager, because there is not one.',
    },
    {
      q: 'How long does it take?',
      a: 'Fourteen days, or seven on the Express plan, from the day we have your payment, logo, photos and hours. The slow part is almost always waiting on photos, so the sooner you send them the sooner you launch.',
    },
    {
      q: 'What do I pay before you start?',
      a: 'On Setup, Express and Growth, the setup fee. On No setup, a $99 deposit that comes off your first month, so that month is $20 instead of $119. We start building once that is paid and we have your logo, photos and hours.',
    },
    {
      q: 'What happens if I want changes after launch?',
      a: 'Send them over and we turn them around. If you need them done the same day, the Priority edits add-on covers up to an hour a month. New pages, new features and anything bigger get quoted first, so there is never a surprise invoice.',
    },
    {
      q: 'Do I own the site?',
      a: 'Your domain is always in your name, and your logo, text and photos are yours from day one, on every plan. When the site itself becomes yours depends on your plan. The Terms of Service say exactly when, under Ownership.',
    },
    {
      q: 'What if I want to leave?',
      a: 'Setup, Express and Growth are month to month: give us a month of notice and we will hand over the files and help you move. No setup comes with a 12-month commitment. If you leave sooner, the rest of the 12 months is still due. After that, it works the same way.',
    },
    {
      q: 'Do you do branding without a website?',
      a: `Yes. The Brand Refresh (${price('en', 'refresh')}) and the Full Rebrand (${price('en', 'full')}) are both sold on their own, with no website plan. Half is due before we start and half on delivery.`,
    },
    {
      q: 'How long does a rebrand take?',
      a: 'A Brand Refresh takes 2 weeks and a Full Rebrand takes 3 to 4, from the day we have your deposit. With Rebrand + Website, your site goes live 14 days after the brand is approved and we have your photos and hours. Quick feedback keeps it on schedule.',
    },
    {
      q: 'Is the work on the site real client work?',
      a: 'Some of it. Several of the builds shown were commissioned by working businesses and are running them now. The rest are concept builds — made to show what we can do rather than to pad out a list. Every case study says which it is, in a line at the top, so you never have to guess.',
    },
  ],
  fr: [
    {
      q: 'Qui bâtit le site, au juste?',
      a: "La personne qui répond à votre courriel. Le design, les textes, le développement, la mise en ligne et tout ce qui vient après. On ne vous passera jamais à un chargé de compte, parce qu'il n'y en a pas.",
    },
    {
      q: 'Combien de temps ça prend?',
      a: "Quatorze jours, ou sept avec le forfait Express, à partir du moment où on a votre paiement, votre logo, vos photos et vos heures d'ouverture. Ce qui prend du temps, c'est presque toujours d'attendre les photos\u00a0: plus vite vous les envoyez, plus vite vous êtes en ligne.",
    },
    {
      q: 'Combien faut-il payer avant de commencer?',
      a: 'Avec les forfaits Démarrage, Express et Croissance, les frais de démarrage. Avec le forfait Sans frais de démarrage, un dépôt de 99\u00a0$, déduit de votre premier mois, qui passe donc de 119\u00a0$ à 20\u00a0$. On commence la création dès que ce montant est payé et qu\'on a votre logo, vos photos et vos heures d\'ouverture.',
    },
    {
      q: 'Et si je veux des changements après la mise en ligne?',
      a: "Envoyez-les-nous et on s'en occupe. Si vous en avez besoin le jour même, l'option Modifications prioritaires couvre jusqu'à une heure par mois. Les nouvelles pages, les nouvelles fonctions et tout ce qui est plus gros sont chiffrés d'abord. Pas de facture surprise.",
    },
    {
      q: 'Est-ce que le site m\'appartient?',
      a: "Votre nom de domaine est toujours à votre nom, et votre logo, vos textes et vos photos sont à vous dès le premier jour, peu importe le forfait. Le moment où le site lui-même devient le vôtre dépend de votre forfait. Les conditions de service le précisent, à la section Propriété.",
    },
    {
      q: 'Et si je veux partir?',
      a: "Démarrage, Express et Croissance sont au mois\u00a0: donnez-nous un mois de préavis, on vous remet les fichiers et on vous aide à déménager. Sans frais de démarrage vient avec un engagement de 12 mois. Si vous partez avant, le reste des 12 mois est quand même dû. Ensuite, ça fonctionne de la même façon.",
    },
    {
      q: 'Offrez-vous une image de marque sans site web?',
      a: `Oui. La Refonte légère (${price('fr', 'refresh')}) et la Refonte complète (${price('fr', 'full')}) sont offertes seules, sans forfait web. La moitié est payable avant de commencer et l'autre à la livraison.`,
    },
    {
      q: 'Combien de temps prend une refonte de marque?',
      a: "Une Refonte légère prend 2 semaines et une Refonte complète en prend 3 à 4, à partir du jour où on a votre dépôt. Avec Refonte + site web, votre site est en ligne 14 jours après l'approbation de la marque, une fois qu'on a vos photos et vos heures d'ouverture. Des commentaires rapides aident à respecter l'échéancier.",
    },
    {
      q: 'Les réalisations affichées sont-elles de vrais mandats?',
      a: "Certaines, oui. Plusieurs des sites présentés ont été commandés par des entreprises en activité, qui s'en servent aujourd'hui. Les autres sont des concepts, faits pour montrer ce qu'on sait faire plutôt que pour allonger la liste. Chaque étude de cas l'indique en haut de la page (en anglais), pour que vous n'ayez jamais à deviner.",
    },
  ],
}

/** The page's own headings. */
export const FAQ_PAGE = {
  en: { label: 'Before you ask', heading: 'Questions.' },
  fr: { label: 'Avant de nous écrire', heading: 'Vos questions.' },
}
