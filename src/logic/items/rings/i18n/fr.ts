// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify:
      "Vous connaissez maintenant assez bien cet anneau ({item}) pour l'identifier : {result}.",
    unequipTitle: 'Retirer un anneau',
    unequipMessage:
      "Vous ne pouvez porter que deux anneaux à la fois. Retirez l'un de vos anneaux équipés.",
    known: "C'est : {item}",
    tightens: '{item} se resserre douloureusement autour de votre doigt',
    broken: "{item} (hors d'usage)",
    unknownName: 'anneau {gem}',
    unknownInfo:
      "Ce cercle de métal est orné d'une grosse gemme {gem} qui scintille dans les ténèbres. Qui sait quels effets cela peut avoir mis au doigt ?",
    onFinger: '{desc}\n\nÀ votre doigt : {name}.',
    onFingerCursed:
      '{desc}\n\nÀ votre doigt : {name}. Cet anneau est maudit, vous ne pouvez pas le retirer.',
    lurking: '{desc}\n\nVous ressentez une magie maléfique cachée dans cet anneau : {name}.',
    gems: {
      diamond: 'de diamant',
      opal: "d'opale",
      garnet: 'de grenat',
      ruby: 'de rubis',
      amethyst: "d'améthyste",
      topaz: 'de topaze',
      onyx: "d'onyx",
      tourmaline: 'de tourmaline',
      emerald: "d'émeraude",
      sapphire: 'de saphir',
      quartz: 'de quartz',
      agate: "d'agate",
    },
  },
  RingOfAccuracy: {
    name: 'anneau de précision',
    info: 'Cet anneau augmente vos chances de toucher les ennemis.',
  },
  RingOfDetection: {
    name: 'Anneau de détection',
    info: 'Cet anneau permet à son porteur de voir les pièges et les portes cachées sans prendre le temps de chercher. Un anneau de détection dégradé engourdira vos sens, rendant la détection des pièges et des portes cachées plus difficile, même en les cherchant activement.',
  },
  RingOfElements: {
    name: 'anneau des éléments',
    info: "Cet anneau octroie une résistance à différents éléments, tels que le feu, l'électricité, les gaz, etc. et réduit aussi la durée des effets négatifs.",
  },
  RingOfEvasion: {
    name: "anneau d'évasion",
    info: "Cet anneau augmente vos chances d'esquiver les attaques ennemies.",
  },
  RingOfHaggler: {
    name: 'Anneau du marchandeur',
    info: "En fait, cet anneau n'a aucun effet magique, mais il montrera aux marchands que son propriétaire fait partie de la guilde des voleurs. Habituellement, ils se pressent de faire des réductions pour obtenir la garantie d'une immunité temporaire. Améliorer cet anneau ne donnera aucun bonus supplémentaire.",
  },
  RingOfHaste: {
    name: 'anneau de célérité',
    info: 'Cet anneau accélère le cours du temps de son porteur, lui permettant de tout faire un peu plus vite.',
  },
  RingOfHerbalism: {
    name: "Anneau d'herboriste",
    info: 'Cet anneau augmente vos chances de collecter la rosée et les graines des hautes herbes.',
  },
  RingOfMending: {
    name: 'Anneau de régénération',
    info: 'Cet anneau augmente les propriétés régénératrices du corps, permettant à son porteur de se refaire une santé plus rapidement. Les anneaux de régénération dégradés ralentiront voire arrêteront la régénération naturelle du corps.',
  },
  RingOfPower: {
    name: 'Anneau de pouvoir',
    info: "Vos baguettes deviendront plus puissantes dans le champ d'énergie qui émane de cet anneau. Un Anneau de pouvoir dégradé va les affaiblir à la place.",
  },
  RingOfSatiety: {
    name: 'Anneau de satiété',
    info: "Porter cet anneau vous permettra de survivre plus longtemps à la famine. Un Anneau de satiété dégradé aura l'effet inverse.",
  },
  RingOfShadows: {
    name: 'Anneau des ombres',
    info: 'Les ennemis auront tendance à vous remarquer moins souvent si vous portez cet anneau. Les anneaux des ombres dégradés vous feront remarquer par des ennemis qui, en temps normal, ne vous remarqueraient pas.',
  },
  RingOfThorns: {
    name: "Anneau d'épines",
    info: "Bien que cet anneau ne donne pas de vraies épines, un ennemi qui vous attaque sera lui-même blessé par une partie des dommages qu'il vous a infligés. Améliorer cet anneau ne donne aucun bonus supplémentaire.",
  },
} satisfies Translation<typeof en, 'fr'>;
