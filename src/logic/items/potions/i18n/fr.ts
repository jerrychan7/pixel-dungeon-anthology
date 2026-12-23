// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Potion nocive !',
    beneficialTitle: 'Potion bénéfique',
    yes: 'Oui, je sais ce que je fais',
    no: "Non, j'ai changé d'avis",
    sureDrink:
      'Voulez-vous vraiment la boire ? Vous devriez généralement lancer ce genre de potion sur vos ennemis.',
    sureThrow: 'Voulez-vous vraiment la lancer ? Il est généralement plus intéressant de la boire.',
    shatter: 'La fiole éclate et un liquide de couleur {color} éclabousse le sol, sans danger.',
    unknownName: 'potion {color}',
    unknownInfo:
      "Cette fiole contient un liquide de couleur {color}. Qui sait ce qu'il fera quand il sera bu ou lancé ?",
    colors: {
      turquoise: 'turquoise',
      crimson: 'cramoisie',
      azure: 'azur',
      jade: 'jade',
      golden: 'dorée',
      magenta: 'magenta',
      charcoal: 'charbonneuse',
      ivory: 'ivoire',
      amber: 'ambre',
      bistre: 'noir-brun',
      indigo: 'indigo',
      silver: 'argentée',
    },
  },
  PotionOfExperience: {
    name: "potion d'expérience",
    desc: "Concentré d'expériences de nombreuses batailles sous une forme liquide, ce breuvage augmentera instantanément votre niveau d'expérience.",
  },
  PotionOfFrost: {
    name: 'potion de froid',
    desc: "Exposé à l'air extérieur, ce produit chimique va s'évaporer en un nuage glaçant toutes les créatures qui le toucheront. Elles resteront alors gelées sur place, incapables de bouger et d'agir.",
  },
  PotionOfHealing: {
    name: 'potion de soins',
    desc: 'Un élixir qui vous redonnera instantanément toute votre santé et vous guérira du poison.',
    apply: 'Toutes vos blessures sont soignées.',
  },
  PotionOfInvisibility: {
    name: "potion d'invisibilité",
    desc: "Boire cette potion vous rendra temporairement invisible. Tant que vous serez invisible, les ennemis ne pourront pas vous voir. Attaquer un ennemi, ou utiliser une baguette ou un parchemin sous ses yeux, dissipera l'effet.",
    apply: 'Vous voyez vos mains devenir invisibles !',
  },
  PotionOfLevitation: {
    name: 'potion de lévitation',
    desc: 'Boire ce curieux liquide vous fera léviter dans les airs, capable de passer sans effort par-dessus les pièges. Malheureusement, vous ne pourrez passer outre les flammes et les gaz...',
    apply: 'Vous flottez dans les airs !',
  },
  PotionOfLiquidFlame: {
    name: 'potion de feu liquide',
    desc: "Cette flasque contient un agent très instable qui prend violemment feu au contact de l'air.",
  },
  PotionOfMight: {
    name: 'Potion de Vigueur',
    apply: 'Une force nouvelle envahit votre corps.',
    desc: "Ce puissant liquide parcourra vos muscles, augmentant votre force d'un point et votre santé de 5 points en permanence.",
    status: '+1 force, +5 jauge de santé',
  },
  PotionOfMindVision: {
    name: 'potion de vision spirituelle',
    desc: "Après l'avoir bue, votre esprit deviendra en phase avec l'empreinte psychique des créatures lointaines, vous permettant de ressentir leur présence à travers les murs. Cette potion vous permet aussi de voir derrière les murs ou les portes.",
    others: 'Vous arrivez à ressentir la présence des esprits des autres créatures !',
    alone:
      "Vous semblez capable de deviner qu'il n'y a personne d'autre à cet étage pour le moment.",
  },
  PotionOfParalyticGas: {
    name: 'potion de gaz paralysant',
    desc: "Exposé à l'air libre, ce liquide se vaporise en un nuage jaune étourdissant. Quiconque inhale ce nuage sera paralysé instantanément, incapable de bouger pour quelque temps. Cette potion peut être lancée sur des ennemis à distance pour les soumettre aux effets du gaz.",
  },
  PotionOfPurity: {
    name: 'Potion de Purification',
    desc: "Ce réactif neutralisera rapidement tous les gaz dangereux dans la zone d'effet. Le boire vous donnera une immunité temporaire à ce genre de gaz.",
    freshness: "Vous ressentez une fraîcheur inhabituelle dans l'air.",
    noSmell: 'Vous ne sentez plus rien !',
  },
  PotionOfStrength: {
    name: 'potion de force',
    desc: "La puissance de ce breuvage pénètre jusque dans vos muscles, augmentant de façon permanente votre force d'un point.",
    apply: 'Une force nouvelle envahit votre corps.',
    status: '+1 force',
  },
  PotionOfToxicGas: {
    name: 'potion de gaz toxique',
    desc: "Déboucher ou briser cette fiole de gaz sous pression la fera exploser dans un nuage vert de gaz toxique. Il est certainement plus judicieux d'envoyer cette potion sur des ennemis au loin plutôt que de l'ouvrir à la main.",
  },
} satisfies Translation<typeof en, 'fr'>;
