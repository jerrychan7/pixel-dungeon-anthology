// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify:
      "Vous vous êtes assez familiarisé avec votre {item} pour l'identifier. C'est {result}.",
    known: "C'est une {item}",
    tightens: 'Votre {item} se resserre douloureusement autour de votre doigt',
    unknownName: 'anneau de {gem}',
    unknownInfo:
      "Ce cercle de métal est orné d'une grosse gemme {gem} qui scintille dans les ténèbres. Qui sait quels effets cela peut avoir mis au doigt ?",
    onFinger: "{desc}\n\nL'{name} est sur votre doigt.",
    onFingerCursed:
      "{desc}\n\nL'{name} est sur votre doigt, et parce qu'il est maudit, vous n'arrivez pas à l'enlever.",
    lurking: "{desc}\n\nVous ressentez une magie maléfique cachée dans l'{name}.",
    gems: {
      diamond: 'diamant',
      opal: 'opale',
      garnet: 'grenat',
      ruby: 'rubis',
      amethyst: 'améthyste',
      topaz: 'topaze',
      onyx: 'onyx',
      tourmaline: 'tourmaline',
      emerald: 'émeraude',
      sapphire: 'saphir',
      quartz: 'quartz',
      agate: 'agate',
    },
  },
  RingOfAccuracy: {
    name: 'bague de précision',
    info: 'Cet anneau augmente vos chances de toucher les ennemis.',
  },
  RingOfDetection: {
    name: 'Anneau de détection',
    info: 'Cet anneau permet à son porteur de voir les pièges et les portes cachées sans prendre le temps de chercher. Les anneaux de détection dégradés engourdiront vos sens, rendant la détection des pièges et des portes cachées plus difficiles, même en les cherchant activement.',
  },
  RingOfElements: {
    name: 'bague des éléments',
    info: "Cet anneau octroie une résistance à différents éléments, tels que le feu, l'électricité, les gaz, etc. et réduit aussi la durée des effets négatifs.",
  },
  RingOfEvasion: {
    name: "bague d'évasion",
    info: "Cet anneau augmente vos chances d'esquiver les attaques ennemies.",
  },
  RingOfHaggler: {
    name: 'Anneau du marchandeur',
    info: "En fait, cet anneau n'a aucun effet magique, mais il montrera aux marchands que son propriétaire fait partie de la guilde des voleurs. Habituellement, ils se pressent de faire des réductions pour obtenir la garantie d'une immunité temporaire. Améliorer cet anneau ne donnera aucun bonus supplémentaire.",
  },
  RingOfHaste: {
    name: 'bague de célérité',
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
    info: "Vos baguettes deviendront plus puissantes dans le champ d'énergie qui émane de cet anneau. Les anneaux de pouvoir dégradés vont les affaiblir à la place.",
  },
  RingOfSatiety: {
    name: 'Anneau de satiété',
    info: "Porter cet anneau vous permettra de survivre plus longtemps à la famine. Les anneaux de satiété dégradés auront l'effet inverse.",
  },
  RingOfShadows: {
    name: 'Anneau des ombres',
    info: 'Les ennemis auront tendance à vous remarquer moins souvent si vous portez cet anneau. Les anneaux des ténèbres dégradés vous feront remarquer par des ennemis qui en temps normal ne vous auraient pas vus.',
  },
  RingOfThorns: {
    name: "Anneau d'épines",
    info: "Bien que cet anneau de donne pas de vraies épines, un ennemi qui vous attaque sera lui même blessé par une partie des dommages qu'il vous a infligés. Améliorer cet anneau ne donne aucun bonus supplémentaire.",
  },
} satisfies Translation<typeof en, 'fr'>;
