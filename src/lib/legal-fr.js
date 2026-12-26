// The French Terms and Privacy Policy. Same sections, in the same order, as
// lib/legal.js, whose header says what to keep in step. tests/unit/legal.test.jsx
// checks that the two have the same shape and quote the same figures.
import { FOUNDER } from './brand.js'
import { BRANDING_TERMS, PACKAGES } from './branding.js'
import { PLANS } from './plans.js'

// By id, not by position: the order of the plans is the pricing page's business.
const plan = (id) => PLANS.fr.find((p) => p.id === id)
const SETUP = plan('setup')
const EXPRESS = plan('express')
const NO_SETUP = plan('no-setup')
const GROWTH = plan('growth')
const [REFRESH, FULL, BUNDLE] = PACKAGES.fr
const BRANDING = BRANDING_TERMS.fr

export const PRIVACY_SECTIONS_FR = [
  {
    h: 'Responsable de la protection des renseignements personnels',
    body: [
      `${FOUNDER.name}, qui a fondé Mossimo Studio, est la personne responsable de la protection des renseignements personnels au sens de la Loi 25 du Québec. Pour toute question, demande ou plainte au sujet de vos renseignements personnels, écrivez à ${FOUNDER.email}.`,
    ],
  },
  {
    h: 'Renseignements que nous recueillons',
    body: [
      "Lorsque vous nous écrivez par courriel ou sur Instagram, nous recueillons les renseignements que vous choisissez de nous donner, généralement votre nom, vos coordonnées, le nom de votre entreprise et ce que vous nous dites de votre projet. Si vous devenez client, nous conservons aussi ce qu'il faut pour bâtir votre site et vous facturer.",
      "Lorsque vous visitez notre site, notre hébergeur reçoit des renseignements techniques de base, comme votre adresse IP, votre type de navigateur et la page demandée. Ils servent à afficher la page et à assurer la sécurité du site. Nous ne les utilisons pas pour vous identifier ni pour dresser votre profil.",
    ],
  },
  {
    h: 'Utilisation de vos renseignements',
    list: [
      'Répondre à vos demandes et vous fournir des soumissions',
      'Concevoir, bâtir, héberger et entretenir votre site web',
      'Communiquer avec vous au sujet de votre projet et de votre compte',
      'Améliorer notre site, nos services et notre marketing',
      'Respecter nos obligations légales, fiscales et comptables',
    ],
  },
  {
    h: "Témoins (cookies) et outils d'analyse",
    body: [
      "Ce site ne dépose aucun témoin et n'utilise aucun outil d'analyse, de publicité ou de suivi. C'est pourquoi vous n'y voyez pas de bandeau de témoins.",
      "Si nous ajoutons un jour un outil qui suit les visites, il sera désactivé par défaut et ne fonctionnera que si vous l'acceptez d'abord. Nous mettrons cette politique à jour avant de l'ajouter.",
      "Nos polices de caractères proviennent de Google Fonts. À l'ouverture d'une page, votre navigateur transmet à Google votre adresse IP et votre type de navigateur pour que les polices puissent être livrées.",
    ],
  },
  {
    h: 'Communication de vos renseignements',
    body: [
      "Nous ne vendons pas vos renseignements personnels. Nous les communiquons seulement aux fournisseurs qui nous aident à fonctionner, comme ceux qui assurent l'hébergement, les polices, les courriels et le traitement des paiements, et seulement dans la mesure nécessaire pour offrir nos services. Nous pouvons aussi les communiquer lorsque la loi l'exige.",
      "Certains de ces fournisseurs conservent ou traitent des renseignements à l'extérieur du Québec, notamment aux États-Unis.",
    ],
  },
  {
    h: 'Conservation des données',
    body: [
      "Nous conservons vos renseignements aussi longtemps qu'il le faut pour offrir nos services et respecter nos obligations légales. Lorsqu'ils ne sont plus nécessaires, nous les supprimons ou les anonymisons.",
    ],
  },
  {
    h: 'Sécurité des données',
    body: [
      "Nous prenons des mesures raisonnables pour protéger vos renseignements, mais aucune méthode de transmission ou de conservation n'est entièrement sûre. Nous ne pouvons pas garantir une sécurité absolue.",
    ],
  },
  {
    h: 'Vos droits',
    body: [
      "Vous pouvez demander à consulter les renseignements personnels que nous détenons à votre sujet, à en recevoir une copie, à les faire corriger ou supprimer, ou retirer votre consentement à leur utilisation. Vous pouvez refuser nos communications de marketing en tout temps.",
      "Pour faire une demande, écrivez à la personne nommée ci-dessus. Nous répondons par écrit dans un délai de 30 jours. Si notre réponse ne vous satisfait pas, vous pouvez porter plainte auprès de la Commission d'accès à l'information du Québec.",
    ],
  },
  {
    h: 'Liens vers des tiers',
    body: [
      "Notre site et les sites que nous bâtissons peuvent contenir des liens vers des services de tiers. Nous ne sommes pas responsables de leurs pratiques en matière de confidentialité et vous invitons à consulter leurs politiques.",
    ],
  },
  {
    h: 'Vie privée des enfants',
    body: [
      "Nos services ne s'adressent pas aux enfants de moins de 13 ans, et nous ne recueillons pas sciemment de renseignements à leur sujet.",
    ],
  },
  {
    h: 'Modifications de cette politique',
    body: [
      "Nous pouvons mettre à jour cette politique de confidentialité. Les modifications prennent effet dès leur publication, et la date ci-dessus est celle de la plus récente version.",
    ],
  },
]

export const TERMS_SECTIONS_FR = [
  {
    h: 'Acceptation des conditions',
    body: [
      "En consultant notre site ou en retenant les services de Mossimo Studio, vous acceptez les présentes conditions de service. Si vous ne les acceptez pas, veuillez ne pas utiliser notre site ni nos services.",
    ],
  },
  {
    h: 'Nos services',
    body: [
      "Mossimo Studio conçoit, bâtit, héberge et entretient des sites web pour les entreprises, et conçoit des identités de marque. La portée et les livrables de votre projet sont convenus avec vous avant le début des travaux.",
      "Les sites compris dans nos forfaits sont bâtis pour être en ligne dans les 14 jours suivant le jour où nous avons votre paiement, votre logo, vos photos et vos heures d'ouverture, ou dans les 7 jours avec le forfait Express. Tout retard dans le contenu, les commentaires ou les approbations repousse cette date. Les projets hors forfait ont leur propre échéancier, convenu dans la soumission.",
    ],
  },
  {
    h: 'Soumissions, frais et paiement',
    body: [
      "Chaque forfait comporte un tarif mensuel et, selon le forfait, des frais de démarrage uniques ou un engagement minimal. Le tout est confirmé avec vous avant le début des travaux. Les frais mensuels couvrent l'hébergement et l'entretien continus et s'appliquent jusqu'à la fin du forfait.",
      `Le paiement précède la création. Avec le forfait ${SETUP.name} (${SETUP.upfront}), le forfait ${EXPRESS.name} (${EXPRESS.upfront}) et le forfait ${GROWTH.name} (${GROWTH.upfront}), les frais de démarrage sont payés en entier avant le début de la création. Avec le forfait ${NO_SETUP.name}, un dépôt de ${NO_SETUP.upfront} est payé avant le début de la création.`,
      `Le dépôt est déduit de votre premier mois. Avec le forfait ${NO_SETUP.name}, les premiers frais mensuels sont donc de ${NO_SETUP.firstMonth}, et chacun des 11 mois restants de l'engagement est de ${NO_SETUP.price}.`,
      "Le dépôt couvre le temps que nous réservons à votre projet. Si vous annulez avant la mise en ligne de votre site, ou si vous cessez de répondre après un rappel écrit de notre part, nous pouvons mettre fin au projet et le dépôt n'est pas remboursé. La seule exception est la garantie de remboursement\u00a0: si vous n'approuvez pas votre site après deux rondes de modifications, nous vous remboursons le dépôt en entier.",
      "La création commence dès que nous avons votre paiement, votre logo, vos photos et vos heures d'ouverture.",
      "Les factures sont payables à la date qui y est indiquée. Un paiement en retard ou manquant peut entraîner la suspension des travaux ou la mise hors ligne du site jusqu'à ce que le compte soit à jour.",
    ],
  },
  {
    h: 'Tarifs de base et frais supplémentaires',
    body: [
      "Le tarif mensuel de votre forfait est un tarif de base, et non un plafond. Il couvre les services indiqués dans ce forfait et rien de plus. Tout ce qui n'est pas compris dans le forfait entraîne des frais supplémentaires, qui vous sont présentés avant d'être facturés.",
      "Les frais supplémentaires comprennent les options ajoutées à votre forfait, comme la configuration d'un profil d'entreprise Google, la réservation en ligne, la création d'un logo, les pages supplémentaires, les modifications prioritaires, le rapport statistique mensuel et le fil Instagram; le travail qui dépasse le temps compris dans votre forfait ou votre option; les nouvelles fonctions et les travaux hors du mandat convenu; et les frais de tiers.",
      "Les frais de tiers sont facturés par d'autres fournisseurs que nous. Ils comprennent l'enregistrement et le renouvellement du nom de domaine, l'hébergement de courriels d'entreprise, les licences d'extensions, de thèmes, de polices et de médias, les fournisseurs de réservation, de textos et de prise de rendez-vous, les frais de traitement des paiements et les dépenses publicitaires. Ces prix sont fixés par le fournisseur, sont soumis à ses propres conditions et peuvent changer sans que nous en soyons avisés.",
      "Nous pouvons, à notre discrétion, assumer des frais de tiers pour vous ou les inclure dans votre forfait. Nous n'y sommes pas tenus; une telle entente ne vise que les frais précis convenus et peut être retirée, moyennant un avis, pour les périodes de facturation suivantes. La décision d'acheter ou non un service de tiers, et à quel niveau, vous revient. Si vous refusez un service de tiers, nous ne sommes pas responsables de la perte de fonctions qui en découle.",
    ],
  },
  {
    h: 'Vos responsabilités',
    body: [
      "Vous vous engagez à fournir à temps le contenu, le matériel, les commentaires et les approbations dont nous avons besoin pour terminer votre projet, et à détenir les droits sur les textes, images, logos et autres éléments que vous fournissez. Vous êtes responsable de l'exactitude et de la légalité du contenu fourni.",
    ],
  },
  {
    h: 'Modifications avant la mise en ligne',
    body: [
      "Deux rondes de modifications sont incluses avant la mise en ligne de votre site. Une ronde correspond à un ensemble de commentaires de votre part, envoyés en une fois, suivi de nos modifications. Les rondes additionnelles et les changements au mandat convenu font l'objet d'une soumission distincte, que vous approuvez avant le début des travaux.",
    ],
  },
  {
    h: 'Garantie de remboursement',
    body: [
      "Si vous n'approuvez pas votre site après deux rondes de modifications, avisez-nous par écrit avant sa mise en ligne et nous vous rembourserons en entier ce que vous nous avez payé pour ce site, y compris les frais de démarrage ou le dépôt et les frais mensuels. Le projet et votre forfait prennent alors fin, et vous ne devez rien de plus, même avec un engagement de 12 mois.",
      "La garantie prend fin lorsque vous approuvez le site ou nous demandez de le mettre en ligne. Elle couvre les montants qui nous ont été payés, et non ceux que vous avez payés directement à un autre fournisseur, comme un registraire de domaines. Après un remboursement, le design et le code demeurent la propriété de Mossimo Studio, et votre nom de domaine et le contenu que vous avez fourni demeurent à vous.",
    ],
  },
  {
    h: 'Image de marque',
    body: [
      `Nos services d'image de marque sont des projets à prix fixe\u00a0: ${REFRESH.name} (${REFRESH.price}), ${FULL.name} (${FULL.price}) et ${BUNDLE.name} (${BUNDLE.price}, plus ${BRANDING.growthMonthly} par mois). Le contenu de chacun est indiqué sur notre page des forfaits et confirmé avec vous avant le début des travaux. Les échéanciers commencent le jour où nous avons votre dépôt. Tout retard dans le contenu, les commentaires ou les approbations les repousse.`,
      "Un dépôt de 50\u00a0% du prix du forfait est payé avant le début des travaux, et l'autre tranche de 50\u00a0% est payable à la livraison. Le dépôt est remboursable jusqu'à ce que nous livrions les premiers concepts. Une fois les premiers concepts livrés, il n'est plus remboursable.",
      `Deux rondes de modifications sont incluses. Chaque ronde additionnelle coûte ${BRANDING.extraRound} et est convenue avec vous avant de commencer.`,
      "La propriété des fichiers finaux vous est transférée une fois le forfait payé en entier. D'ici là, ils demeurent la propriété de Mossimo Studio. Nous pouvons présenter le travail dans notre portfolio, à moins que vous ne nous demandiez par écrit de ne pas le faire.",
      `${BUNDLE.name} réunit la ${FULL.name} et le forfait ${GROWTH.name} avec un engagement de 12 mois, aux mêmes conditions que l'engagement décrit à la section Engagement et résiliation. Le prix du forfait remplace les frais de démarrage du forfait ${GROWTH.name}, et les frais mensuels commencent le jour de la mise en ligne de votre site. Le site vous appartient une fois qu'il est en ligne et que le prix du forfait est payé en entier.`,
      `La garantie de remboursement couvre les sites web, et non le travail d'image de marque. Dans le forfait ${BUNDLE.name}, la part du prix qui paie le site web est de ${BRANDING.sitePart}. C'est cette part, avec les frais mensuels, que la garantie rembourse.`,
    ],
  },
  {
    h: 'Propriété et propriété intellectuelle',
    body: [
      "Votre nom de domaine est toujours enregistré à votre nom, avec tous les forfaits, peu importe qui le configure. Votre domaine, votre logo et les textes, photos et autres contenus que vous fournissez sont à vous dès le premier jour.",
      `Le site lui-même, c'est-à-dire son design, son code et le contenu que nous rédigeons pour lui, vous appartient une fois qu'il est payé. Avec les forfaits ${SETUP.name}, ${EXPRESS.name} et ${GROWTH.name}, c'est lorsque le site est en ligne et que les frais de démarrage sont payés en entier. Avec le forfait ${NO_SETUP.name}, c'est lorsque les frais mensuels de l'engagement de 12 mois sont payés en entier, que ce soit mois par mois ou plus tôt.`,
      "D'ici là, le site demeure la propriété de Mossimo Studio, et vous pouvez l'utiliser tant que votre forfait est actif et que votre compte est à jour.",
      "Nous pouvons présenter les aspects non confidentiels de nos travaux terminés dans notre portfolio et notre marketing, à moins que vous ne demandiez le contraire par écrit.",
    ],
  },
  {
    h: 'Hébergement et entretien',
    body: [
      "Lorsque votre forfait le prévoit, nous configurons et gérons l'hébergement pour vous. L'entretien couvre les mises à jour, les corrections et les modifications courantes de contenu tant que votre forfait est actif. Les changements demandés sans forfait actif font l'objet d'une soumission distincte.",
    ],
  },
  {
    h: 'Modifications de contenu',
    body: [
      "Lorsqu'un forfait ou une option comprend des modifications, il s'agit de modifications de contenu, c'est-à-dire de changements à ce qui se trouve déjà sur votre site, comme les textes, les images, les liens, les prix et les heures. Les nouvelles pages, les nouvelles fonctions, les intégrations et les refontes ne sont pas des modifications de contenu. Ce sont des travaux de projet, qui font l'objet d'une soumission distincte que vous approuvez avant le début des travaux.",
      "Les demandes sont traitées dans l'ordre où nous les recevons. Avec l'option Modifications prioritaires, les modifications de contenu sont faites le jour même, jusqu'à une heure de travail par mois. Le travail au-delà de cette heure est chiffré avant d'être fait.",
    ],
  },
  {
    h: 'Services de tiers',
    body: [
      "Nos services peuvent dépendre de fournisseurs tiers, comme des hébergeurs, des registraires de domaines, des outils d'analyse et des services de paiement. Votre utilisation de ces services est soumise à leurs propres conditions, et nous ne sommes pas responsables de leur rendement ni de leur disponibilité.",
    ],
  },
  {
    h: 'Exclusion de garanties',
    body: [
      "Nos services et notre site sont fournis «\u00a0tels quels\u00a0» et «\u00a0selon leur disponibilité\u00a0», sans garantie d'aucune sorte, expresse ou implicite. Nous ne garantissons pas de résultats précis, de classement dans les moteurs de recherche, de disponibilité ininterrompue ni l'absence d'erreurs sur le site.",
    ],
  },
  {
    h: 'Limitation de responsabilité',
    body: [
      "Dans toute la mesure permise par la loi, Mossimo Studio n'est pas responsable des dommages indirects, accessoires ou consécutifs découlant de votre utilisation de nos services. Notre responsabilité totale pour toute réclamation ne dépassera pas le montant que vous nous avez payé pour les services visés par la réclamation.",
    ],
  },
  {
    h: 'Engagement et résiliation',
    body: [
      "Les forfaits sont au mois, sauf si un engagement est indiqué. Chaque partie peut mettre fin à un forfait au mois moyennant un préavis écrit d'un mois.",
      `Le forfait ${NO_SETUP.name} comporte un engagement de 12 mois, qui commence le jour de la mise en ligne de votre site. Si vous y mettez fin plus tôt, les frais mensuels pour le reste des 12 mois demeurent dus. Après 12 mois, il se poursuit au mois. Si nous mettons fin au forfait plus tôt pour une raison autre qu'un défaut de paiement, rien n'est dû pour les mois restants.`,
      "Sauf dans le cadre de la garantie de remboursement et de ce que prévoit la section Image de marque, les frais de démarrage, les dépôts et le travail déjà effectué ne sont pas remboursables. À la fin d'un forfait, l'hébergement et l'entretien cessent au terme du préavis. Si le site vous appartient à ce moment, comme il est prévu à la section sur la propriété, nous vous remettons les fichiers du site et vous aidons à déménager. Votre domaine et le contenu que vous avez fourni demeurent à vous dans tous les cas.",
    ],
  },
  {
    h: 'Droit applicable',
    body: [
      "Les présentes conditions sont régies par les lois de la province de Québec, au Canada, sans égard à ses règles de conflit de lois.",
    ],
  },
  {
    h: 'Modifications des présentes conditions',
    body: [
      "Nous pouvons mettre à jour les présentes conditions, et la date ci-dessus est celle de la plus récente version.",
      "Si votre forfait comporte un engagement de 12 mois, nous vous avisons par écrit de toute modification, et elle s'applique à vous 30 jours après cet avis. Pour tous les autres, les modifications prennent effet dès leur publication, et le fait de continuer à utiliser nos services signifie que vous acceptez les conditions mises à jour.",
    ],
  },
]
