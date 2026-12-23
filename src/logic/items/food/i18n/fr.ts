// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'viande grillée',
    info: 'Ça ressemble à un steak correct.',
  },
  Food: {
    eaten: 'Cette nourriture était excellente !',
    name: 'ration de nourriture',
    info: "Rien d'extraordinaire : de la viande séchée, quelques biscuits... ce genre de choses.",
  },
  FrozenCarpaccio: {
    name: 'carpaccio gelé',
    invisible: 'Vous voyez vos mains devenir invisibles !',
    harden: 'Vous sentez votre peau se durcir !',
    refresh: 'Rafraîchissant !',
    better: 'Vous vous sentez mieux !',
    info: "C'est un morceau de viande crue congelée. La seule façon de le manger est de le couper en fines tranches. Et de cette manière c'est étonnamment bon.",
  },
  MysteryMeat: {
    name: 'viande mystérieuse',
    eaten: 'Cette nourriture avait un goût... étrange.',
    hot: "Oh ! C'est chaud !",
    legs: 'Vous ne sentez plus vos jambes !',
    notWell: 'Vous ne vous sentez pas bien.',
    stuffed: "Vous n'avez plus faim.",
    info: 'Mangez à vos risques et périls !',
  },
  OverpricedRation: {
    name: 'ration hors de prix',
    eaten: 'Cette nourriture était mangeable.',
    info: 'Ça ressemble à une ration de nourriture ordinaire, mais en plus petit.',
  },
  Pasty: {
    name: 'tourte',
    info: 'Une authentique tourte des Cornouailles, avec sa garniture traditionnelle de bœuf et de pommes de terre.',
  },
} satisfies Translation<typeof en, 'fr'>;
